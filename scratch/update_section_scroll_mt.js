const fs = require('fs');

// 1. FAQSection.tsx
let faq = fs.readFileSync('components/FAQSection.tsx', 'utf8');
faq = faq.replace(/className=(["'])py-20 md:py-28 bg-white border-b border-slate-200\1/, 'className=$1scroll-mt-44 md:scroll-mt-52 py-20 md:py-28 bg-white border-b border-slate-200$1');
fs.writeFileSync('components/FAQSection.tsx', faq, 'utf8');
console.log('Updated FAQSection');

// 2. ServicesBentoGrid.tsx
if (fs.existsSync('components/ServicesBentoGrid.tsx')) {
  let sbg = fs.readFileSync('components/ServicesBentoGrid.tsx', 'utf8');
  sbg = sbg.replace(/id=(["'])services\1/g, 'id=$1services$1 className=$1scroll-mt-44 md:scroll-mt-52 py-20 md:py-28 bg-slate-50 border-b border-slate-200/80 relative overflow-hidden$1');
  // or if className already exists
  sbg = sbg.replace(/className=(["'])py-20 md:py-28 bg-slate-50 border-b border-slate-200\/80/g, 'className=$1scroll-mt-44 md:scroll-mt-52 py-20 md:py-28 bg-slate-50 border-b border-slate-200/80');
  fs.writeFileSync('components/ServicesBentoGrid.tsx', sbg, 'utf8');
  console.log('Updated ServicesBentoGrid');
}

// 3. HowItWorksWorkflow.tsx
if (fs.existsSync('components/HowItWorksWorkflow.tsx')) {
  let hiw = fs.readFileSync('components/HowItWorksWorkflow.tsx', 'utf8');
  hiw = hiw.replace(/className=(["'])py-20 md:py-28 bg-slate-50/g, 'className=$1scroll-mt-44 md:scroll-mt-52 py-20 md:py-28 bg-slate-50');
  fs.writeFileSync('components/HowItWorksWorkflow.tsx', hiw, 'utf8');
  console.log('Updated HowItWorksWorkflow');
}

// 4. PortfolioCaseStudies.tsx
if (fs.existsSync('components/PortfolioCaseStudies.tsx')) {
  let pcs = fs.readFileSync('components/PortfolioCaseStudies.tsx', 'utf8');
  pcs = pcs.replace(/className=(["'])py-20 md:py-28 bg-slate-50/g, 'className=$1scroll-mt-44 md:scroll-mt-52 py-20 md:py-28 bg-slate-50');
  fs.writeFileSync('components/PortfolioCaseStudies.tsx', pcs, 'utf8');
  console.log('Updated PortfolioCaseStudies');
}

// 5. podcasts client - ensure pt-44 sm:pt-48 md:pt-52 lg:pt-56
if (fs.existsSync('components/PodcastsClient.tsx')) {
  let pod = fs.readFileSync('components/PodcastsClient.tsx', 'utf8');
  pod = pod.replace(/pt-40 sm:pt-44 md:pt-48 lg:pt-52/g, 'pt-44 sm:pt-48 md:pt-52 lg:pt-56');
  pod = pod.replace(/pt-28 pb-16 lg:pt-32 lg:pb-20/g, 'pt-44 sm:pt-48 md:pt-52 lg:pt-56 pb-16 lg:pb-20');
  fs.writeFileSync('components/PodcastsClient.tsx', pod, 'utf8');
  console.log('Updated PodcastsClient');
}

// 6. about page - increase pt
if (fs.existsSync('app/about/page.tsx')) {
  let abt = fs.readFileSync('app/about/page.tsx', 'utf8');
  abt = abt.replace(/main className=(["'])pt-\d+[^"']*["']/, 'main className=$1pt-44 sm:pt-48 md:pt-52 lg:pt-56 pb-20$1');
  fs.writeFileSync('app/about/page.tsx', abt, 'utf8');
  console.log('Updated about page');
}

// 7. blogs page - ensure pt-44 sm:pt-48 md:pt-52 lg:pt-56
if (fs.existsSync('app/blogs/page.tsx')) {
  let blg = fs.readFileSync('app/blogs/page.tsx', 'utf8');
  blg = blg.replace(/pt-40 sm:pt-44 md:pt-48 lg:pt-52/g, 'pt-44 sm:pt-48 md:pt-52 lg:pt-56');
  blg = blg.replace(/pt-28 md:pt-36/g, 'pt-44 sm:pt-48 md:pt-52 lg:pt-56');
  fs.writeFileSync('app/blogs/page.tsx', blg, 'utf8');
  console.log('Updated blogs page');
}

// 8. contact page - ensure pt-44 sm:pt-48 md:pt-52 lg:pt-56
if (fs.existsSync('app/contact/page.tsx')) {
  let cnt = fs.readFileSync('app/contact/page.tsx', 'utf8');
  cnt = cnt.replace(/pt-40 sm:pt-44 md:pt-48 lg:pt-52/g, 'pt-44 sm:pt-48 md:pt-52 lg:pt-56');
  cnt = cnt.replace(/pt-28 md:pt-36/g, 'pt-44 sm:pt-48 md:pt-52 lg:pt-56');
  fs.writeFileSync('app/contact/page.tsx', cnt, 'utf8');
  console.log('Updated contact page');
}

// 9. services page - ensure pt-44 sm:pt-48 md:pt-52 lg:pt-56
if (fs.existsSync('app/services/page.tsx')) {
  let svc = fs.readFileSync('app/services/page.tsx', 'utf8');
  svc = svc.replace(/pt-40 sm:pt-44 md:pt-48 lg:pt-52/g, 'pt-44 sm:pt-48 md:pt-52 lg:pt-56');
  svc = svc.replace(/pt-28 md:pt-36/g, 'pt-44 sm:pt-48 md:pt-52 lg:pt-56');
  fs.writeFileSync('app/services/page.tsx', svc, 'utf8');
  console.log('Updated services page');
}
