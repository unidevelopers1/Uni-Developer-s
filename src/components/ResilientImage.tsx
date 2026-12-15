import { useState } from 'react';
import { HeartHandshake } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Care Like Family',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F1F8F2] via-[#E8F5E9] to-[#E3EEF7] text-[#1B2A4A] p-8 text-center ${className}`}
      >
        <div className="w-14 h-14 rounded-full bg-white/90 border border-[#2E7D32]/30 flex items-center justify-center mb-4">
          <HeartHandshake className="w-7 h-7 text-[#2E7D32]" aria-hidden="true" />
        </div>
        <p className="font-serif text-xl font-semibold text-[#1B2A4A]">{fallbackTitle}</p>
        <p className="text-sm text-[#1B2A4A]/75 mt-1 max-w-xs">
          Compassionate Care. Right at Home.
        </p>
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
}
