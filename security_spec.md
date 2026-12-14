# Security Specification — shinnylines

## 1. Data Invariants
- **Gallery Items (`/gallery_items/{itemId}`)**: Every gallery item must originate from an authenticated, email-verified Admin (`isAdmin()`), possess a valid alphanumeric/hyphenated document ID (`^[a-zA-Z0-9_\\-]+$`, <= 128 chars), strictly match allowed schema keys (`hasAll` + `hasOnly`), enforce bounded strings on `name`, `caption`, `story`, and `imageUrl`, and enforce server-authoritative `createdAt == request.time` and `updatedAt == request.time`.
- **Collector Comments (`/collector_comments/{commentId}`)**: No PII (`email`, `phone`, `address`) is stored in comments. Creation requires a verified signed-in user (`isSignedIn() && isEmailVerified()`) whose `authorUid == request.auth.uid`, valid rating (`1..5`), bounded string sizes, and `createdAt == request.time`. Updates/deletes are restricted to the original `authorUid` or an Admin.
- **Admins (`/admins/{adminId}`)**: Only existing verified Admins can read, list, create, or delete admin records, preventing self-escalation.

## 2. Dirty Dozen Adversarial Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated `create` on `/gallery_items/item-1`.
2. Non-admin verified user `create` on `/gallery_items/item-1`.
3. Unverified-email admin spoof (`email: dreamy852@gmail.com`, `email_verified: false`) attempting `create` on `/gallery_items/item-1`.
4. Admin `create` on `/gallery_items/item-1` with a Ghost Field (`{ ..., isFeaturedOverride: true }`).
5. Admin `create` on `/gallery_items/bad$id!` with invalid path ID characters.
6. Admin `create` on `/gallery_items/item-2` with oversized `caption` (> 300 chars) or `story` (> 1200 chars).
7. Admin `create` on `/gallery_items/item-3` with spoofed `createdAt` not equal to `request.time`.
8. Admin `update` on `/gallery_items/item-1` attempting to mutate immutable `createdAt` or `authorUid`.
9. Signed-in user `create` on `/collector_comments/c-1` spoofing another user's `authorUid`.
10. Signed-in user `create` on `/collector_comments/c-2` with `rating: 99` or `verified: true` (non-admin trying to self-verify).
11. Signed-in user `create` on `/admins/my-uid` attempting self-privilege escalation.
12. Unauthenticated `get` on `/admins/some-uid` attempting admin enumeration.
