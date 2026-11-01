const fs = require('fs');

['components/PodcastsClient.tsx', 'components/EventsClient.tsx'].forEach(p => {
  const c = fs.readFileSync(p, 'utf8');
  console.log('=== ' + p + ' ===');
  const m = c.match(/<main[^>]*>/);
  if (m) console.log(m[0]);
  else {
    const f = c.match(/<div[^>]*className=["'][^"']*["']/);
    console.log(f ? f[0] : 'no div');
  }
});
