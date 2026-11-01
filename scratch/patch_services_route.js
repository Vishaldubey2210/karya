const fs = require('fs');
let code = fs.readFileSync('./app/api/services/route.ts', 'utf8');

const normalized = code.replace(/\r\n/g, '\n');

const oldTarget = `  const supabase = await createClient()
  let query = supabase
    .from('services')`;

const newTarget = `  try {
    const supabase = await createClient()
    if (!supabase || typeof supabase.from !== 'function') {
      return NextResponse.json({ services: [], total: 0, page, limit })
    }
    let query = supabase
      .from('services')`;

const oldEnd = `  return NextResponse.json({ services: sanitized, total: count || 0, page, limit })
}`;

const newEnd = `  return NextResponse.json({ services: sanitized, total: count || 0, page, limit })
  } catch (err) {
    return NextResponse.json({ services: [], total: 0, page, limit })
  }
}`;

if (normalized.includes(oldTarget) && normalized.includes(oldEnd)) {
  const updated = normalized.replace(oldTarget, newTarget).replace(oldEnd, newEnd);
  fs.writeFileSync('./app/api/services/route.ts', updated, 'utf8');
  console.log('Successfully patched app/api/services/route.ts');
} else {
  console.error('Target not found in normalized content');
}
