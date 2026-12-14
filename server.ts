import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import { createRemoteJWKSet, jwtVerify } from 'jose';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const firebaseConfigPath = path.resolve(__dirname, 'firebase-applet-config.json');
const firebaseConfig = JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf-8')) as {
  projectId: string;
};

const PROJECT_ID = firebaseConfig.projectId;
const JWKS = createRemoteJWKSet(
  new URL(
    'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'
  )
);

const INITIAL_ADMIN_EMAIL = 'dreamy852@gmail.com';
const EXTRA_ADMINS = (process.env.ADMIN_EMAILS || '')
  .split(',')
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);
const ALLOWED_ADMIN_EMAILS = new Set([INITIAL_ADMIN_EMAIL, ...EXTRA_ADMINS]);

const uploadsDir = path.resolve(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  // Serve uploaded gallery images with nosniff security header
  app.use(
    '/uploads',
    (_req, res, next) => {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      next();
    },
    express.static(uploadsDir, { fallthrough: false })
  );

  // Admin-only image upload endpoint (verified via Firebase ID token)
  app.post('/api/upload', express.json({ limit: '7mb' }), async (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({ error: '未授權：請先登入管理員帳號' });
        return;
      }

      const idToken = authHeader.slice('Bearer '.length).trim();
      const { payload } = await jwtVerify(idToken, JWKS, {
        issuer: `https://securetoken.google.com/${PROJECT_ID}`,
        audience: PROJECT_ID,
      });

      const email = typeof payload.email === 'string' ? payload.email.toLowerCase() : '';
      const emailVerified = payload.email_verified === true;

      if (!emailVerified || !ALLOWED_ADMIN_EMAILS.has(email)) {
        res.status(403).json({ error: '權限不足：僅授權管理員可上傳圖片' });
        return;
      }

      const dataUrl = typeof req.body?.dataUrl === 'string' ? req.body.dataUrl : '';
      const match = dataUrl.match(
        /^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=]+)$/
      );
      if (!match) {
        res.status(400).json({ error: '圖片格式無效，僅支援 JPG、PNG 或 WebP' });
        return;
      }

      const mimeType = match[1];
      const base64Body = match[2];
      const ext = MIME_TO_EXT[mimeType];
      if (!ext) {
        res.status(400).json({ error: '不支援的圖片類型' });
        return;
      }

      const buffer = Buffer.from(base64Body, 'base64');
      if (buffer.length === 0 || buffer.length > MAX_IMAGE_BYTES) {
        res.status(400).json({ error: '圖片大小不可超過 5MB' });
        return;
      }

      const safeFilename = `${crypto.randomUUID()}.${ext}`;
      const targetPath = path.resolve(uploadsDir, safeFilename);
      if (!targetPath.startsWith(uploadsDir + path.sep)) {
        res.status(400).json({ error: '無效的儲存路徑' });
        return;
      }

      fs.writeFileSync(targetPath, buffer);
      res.status(201).json({ imageUrl: `/uploads/${safeFilename}` });
    } catch (err) {
      console.error('Upload error:', err);
      res.status(401).json({ error: '驗證失敗或圖片處理錯誤，請重新登入後再試' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`shinnylines server listening on port ${port}`);
  });
}

void startServer();
