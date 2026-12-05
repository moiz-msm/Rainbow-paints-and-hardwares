import React from 'react';
import { getOptimizedImageUrl, generateSrcSet } from '../utils/imageUtils';

interface ResponsiveImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean; // If true, loads eagerly with high fetchPriority for LCP
  sizes?: string;
  width?: number;
  height?: number;
}

export default function ResponsiveImage({
  src,
  alt,
  className = '',
  priority = false,
  sizes = '(max-width: 640px) 180px, (max-width: 1024px) 240px, 300px',
  width = 300,
  height = 300,
  ...props
}: ResponsiveImageProps) {
  const optimizedSrc = getOptimizedImageUrl(src, priority ? Math.max(width, 640) : Math.min(width, 480));
  const srcSet = generateSrcSet(src);

  return (
    <img
      src={optimizedSrc}
      srcSet={srcSet || undefined}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      width={width}
      height={height}
      className={className}
      referrerPolicy="no-referrer"
      {...props}
    />
  );
}
