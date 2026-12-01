import React from 'react';
import { Image, ImageSourcePropType, Platform, StyleProp, ImageStyle } from 'react-native';

interface SmartImageProps {
  source: ImageSourcePropType;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  style?: StyleProp<ImageStyle>;
  aspectRatio?: number;
}

function resolveWebUri(source: ImageSourcePropType): string {
  if (typeof source === 'string') return source;
  if (typeof source === 'object' && source !== null && 'uri' in source && typeof source.uri === 'string') {
    return source.uri;
  }
  const resolved = Image.resolveAssetSource(source);
  return resolved?.uri || '';
}

export function SmartImage({
  source,
  alt,
  width,
  height,
  priority = false,
  style,
  aspectRatio,
}: SmartImageProps) {
  if (Platform.OS === 'web') {
    const uri = resolveWebUri(source);
    return React.createElement('img', {
      src: uri,
      alt,
      width,
      height,
      loading: priority ? 'eager' : 'lazy',
      fetchPriority: priority ? 'high' : 'auto',
      decoding: 'async',
      style: {
        width: '100%',
        height: '100%',
        display: 'block',
        objectFit: 'cover',
        ...(aspectRatio ? { aspectRatio: String(aspectRatio) } : {}),
      },
    });
  }

  return (
    <Image
      source={source}
      accessibilityLabel={alt}
      resizeMode="cover"
      style={[{ width: '100%', height: '100%' }, aspectRatio ? { aspectRatio } : null, style]}
    />
  );
}
