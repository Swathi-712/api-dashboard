import { promises as fs } from 'fs';
import { join } from 'path';
import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { slug, components } = req.body;
  if (!slug || !components || !Array.isArray(components)) {
    return res.status(400).json({ message: 'Invalid input' });
  }

  const pagePath = join(process.cwd(), 'app', slug);
  const pageContent = `"use client";\n` +
    `import React from 'react';\n` +
    `import Card from '../../components/Card';\n` +
    `import ImageBlock from '../../components/ImageBlock';\n` +
    `import TextSection from '../../components/TextSection';\n` +
    `import StatsBox from '../../components/StatsBox';\n` +
    `import CTA from '../../components/CTA';\n` + // Removed ChatComponent import
    `\n` +
    `export default function ${slug.charAt(0).toUpperCase() + slug.slice(1)}() {\n` +
    `  return (\n` +
    `    <div className="p-4 flex justify-center items-start min-h-screen bg-white">\n` +
    `      <Card title="${slug.charAt(0).toUpperCase() + slug.slice(1)}">\n` +
    `        <div className="flex flex-col items-center">\n` +
    `          ${components.map(c => {
      switch (c.type) {
        case 'ImageBlock':
          return `<ImageBlock src="${c.props?.src || 'https://picsum.photos/800/600'}" alt="${c.props?.alt || 'Sample Image'}" caption="${c.props?.caption || ''}" />`;
        case 'TextSection':
          return `<TextSection content="${c.props?.content || 'Sample content'}" title="${c.props?.title || ''}" />`;
        case 'StatsBox':
          return `<StatsBox value="${c.props?.value || '0'}" label="${c.props?.label || 'Stat'}" />`;
        case 'CTA':
          return `<CTA text="${c.props?.text || 'Click Me'}" onClick={() => alert('Clicked!')} />`;
        default:
          return '';
      }
    }).join('\n          ')}\n` +
    `        </div>\n` +
    `      </Card>\n` +
    `    </div>\n` +
    `  );\n` +
    `}`;

  try {
    await fs.mkdir(pagePath, { recursive: true });
    await fs.writeFile(join(pagePath, 'page.tsx'), pageContent, 'utf8');
    res.status(201).json({
      message: `Page created successfully at /${slug}`,
      url: `/${slug}`,
      timestamp: new Date().toISOString(),
      componentsUsed: components.map(c => c.type),
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create page', error: error.message });
  }
}