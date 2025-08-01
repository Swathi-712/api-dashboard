import React from 'react';

interface ImageBlockProps {
  src: string;
  alt: string;
  caption?: string;
}

const ImageBlock: React.FC<ImageBlockProps> = ({ src, alt, caption }) => {
  return (
    <div className="overflow-hidden rounded-lg">
      <img src={src} alt={alt} className="w-full h-auto max-h-64 object-contain" />
      {caption && <p className="text-sm text-gray-600 mt-2">{caption}</p>}
    </div>
  );
};

export default ImageBlock;