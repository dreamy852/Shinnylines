import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#ECEEEB] via-[#E2E7E3] to-[#D4DDD7] text-[#115E46] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="w-10 h-10 mb-3 opacity-75"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="20" cy="20" r="6" stroke="currentColor" strokeWidth="1.25" />
          <path d="M20 4V10M20 30V36M4 20H10M30 20H36" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span className="text-xs font-medium text-[#3A4740] tracking-wide">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
