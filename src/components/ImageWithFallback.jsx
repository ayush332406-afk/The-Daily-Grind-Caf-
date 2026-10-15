import React, { useState } from 'react';
import { Coffee } from 'lucide-react';

export const ImageWithFallback = ({
  src,
  alt = 'The Daily Grind Café photo',
  fallbackTitle,
  className = '',
  category,
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 bg-[#F5EFEB] text-[#4E3A2F] border border-[#EADBCE] text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full bg-[#EADBCE] flex items-center justify-center mb-2 text-[#C26343]">
          <Coffee className="w-6 h-6 stroke-[1.5]" />
        </div>
        <p className="text-sm font-medium text-[#261C17] line-clamp-1">
          {fallbackTitle || alt}
        </p>
        <span className="text-xs text-[#8C7667] mt-0.5">The Daily Grind Artisanal</span>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden w-full h-full">
      {/* Background skeleton while loading */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-[#F5EFEB] animate-pulse flex items-center justify-center">
          <Coffee className="w-6 h-6 text-[#D8C3B0] opacity-60" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...props}
      />
    </div>
  );
};
