import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
  loading?: 'eager' | 'lazy';
}

export const ArchitecturalImage: React.FC<ArchitecturalImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  caption,
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#105C61] via-[#147F80] to-[#29343A] text-white"
      >
        <Compass className="w-9 h-9 text-[#F1D329] mb-3" strokeWidth={1.75} />
        <p className="font-display font-bold text-lg tracking-tight text-white max-w-xs">
          {caption || 'Kiany Construction Architectural Showcase'}
        </p>
        <p className="text-xs text-[#E8D9C3] mt-1">Orange County, California</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
