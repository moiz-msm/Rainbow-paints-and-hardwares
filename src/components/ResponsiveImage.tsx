import React from 'react';
import { getOptimizedImageUrl, generateSrcSet } from '../utils/imageUtils';

interface ResponsiveImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean; // If true, loads eagerly with high fetchPriority for LCP
  width?: number;
  height?: number;
}

export default function ResponsiveImage({
  src,
  alt,
  className = '',
  priority = false,
  width,
  height,
  ...props
}: ResponsiveImageProps) {
  const optimizedSrc = getOptimizedImageUrl(src, width);
  const srcSet = generateSrcSet(src);

  return (
    <img
      src={optimizedSrc}
      srcSet={srcSet || undefined}
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
