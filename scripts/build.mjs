import { build, createServer } from 'vite';
import { readFile, writeFile } from 'node:fs/promises';
import React from 'react';
import { renderToString } from 'react-dom/server';

const previousOrigin = 'https://thejas-an-portfolio.elegantknack4.chatgpt.site';
const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = (process.env.PAGES_BASE_URL ?? (productionDomain ? new URL(`https://${productionDomain}`).origin : previousOrigin)).replace(/\/$/, '');

await build();
const server=await createServer({server:{middlewareMode:true},appType:'custom'});
try {
 const {App}=await server.ssrLoadModule('/src/main.jsx');
 const markup=renderToString(React.createElement(App));
 const html=await readFile('dist/index.html','utf8');
 await writeFile('dist/index.html',html.replaceAll(previousOrigin, siteUrl).replace('<div id="root"></div>',`<div id="root">${markup}</div>`));
 for (const filename of ['robots.txt', 'sitemap.xml']) {
  const outputPath = `dist/${filename}`;
  const content = await readFile(outputPath, 'utf8');
  await writeFile(outputPath, content.replaceAll(previousOrigin, siteUrl));
 }
 if (process.env.PAGES_BASE_URL) {
  const notFound = await readFile('dist/404.html', 'utf8');
  await writeFile('dist/404.html', notFound.replace('href="/"', `href="${siteUrl}/"`));
 }
 console.log('Prerendered portfolio content for search and immediate reading.');
} finally {await server.close();}
