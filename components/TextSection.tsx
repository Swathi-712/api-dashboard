import React from 'react';

interface TextSectionProps {
  content: string;
  title?: string;
}

const TextSection: React.FC<TextSectionProps> = ({ content, title }) => {
  return (
    <div className="py-4">
      {title && <h2 className="text-xl font-bold text-gray-800">{title}</h2>}
      <p className="text-gray-600 mt-2">{content}</p>
    </div>
  );
};

export default TextSection;