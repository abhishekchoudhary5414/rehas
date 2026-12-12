import sitemap from './src/app/sitemap';
const list = sitemap();
console.log('Total URLs in sitemap:', list.length);
console.log('Sample:', list.slice(0, 10));
