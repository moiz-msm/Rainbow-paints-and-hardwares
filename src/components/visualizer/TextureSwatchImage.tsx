import React, { useMemo, useState } from 'react';
import {
  renderTexturePreviewDataUrl,
  type FinishMaterial,
} from '../../lib/visualizer/pbrTextures';

interface TextureSwatchImageProps {
  finish: FinishMaterial;
  hex?: string;
  width?: number;
  height?: number;
  className?: string;
}

export default function TextureSwatchImage({
  finish,
  hex = '#D8CFC2',
  width = 240,
  height = 144,
  className = 'w-full h-full object-cover',
}: TextureSwatchImageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const fallbackUrl = useMemo(
    () =>
      finish.previewImage && !imgFailed
        ? ''
        : renderTexturePreviewDataUrl(finish, hex, width, height),
    [finish.id, finish.patternSeed, finish.previewImage, imgFailed, hex, width, height]
  );

  const src = finish.previewImage && !imgFailed ? finish.previewImage : fallbackUrl;

  if (!src) {
    return (
      <div
        className={className}
        style={{ backgroundColor: hex, backgroundImage: finish.swatchGradient }}
      />
    );
  }

  return (
    <img
      src={src}
      alt={`${finish.name} texture preview`}
      onError={() => {
        if (!imgFailed) setImgFailed(true);
      }}
      className={className}
      loading="lazy"
      decoding="async"
    />
  );
}
