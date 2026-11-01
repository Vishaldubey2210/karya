const fs = require('fs');

const publicPages = [
  'app/page.tsx',
  'app/services/page.tsx',
  'app/services/[slug]/page.tsx',
  'app/about/page.tsx',
  'app/contact/page.tsx',
  'app/blogs/page.tsx',
  'app/blogs/[slug]/page.tsx',
  'app/podcasts/page.tsx',
  'app/events/page.tsx',
  'app/saarthi-xpress/page.tsx',
  'app/privacy/page.tsx',
  'app/terms/page.tsx',
  'app/disclaimer/page.tsx',
  'components/HeroSection.tsx'
];

publicPages.forEach(p => {
  if (fs.existsSync(p)) {
    const c = fs.readFileSync(p, 'utf8');
    // find first div or section with pt-
    const match = c.match(/(?:className=["'][^"']*pt-[^"']*["'])/);
    console.log(p, '-->', match ? match[0] : 'no pt- found');
  }
});
