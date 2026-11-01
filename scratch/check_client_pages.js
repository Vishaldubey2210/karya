const fs = require('fs');

const files = [
  'components/PodcastsClient.tsx',
  'components/EventsClient.tsx',
  'app/saarthi-xpress/page.tsx',
  'components/HeroSection.tsx'
];

files.forEach(p => {
  if (fs.existsSync(p)) {
    const c = fs.readFileSync(p, 'utf8');
    const returnIdx = c.lastIndexOf('return (');
    if (returnIdx !== -1) {
      console.log('=== ' + p + ' ===');
      console.log(c.slice(returnIdx, returnIdx + 300));
    }
  }
});
