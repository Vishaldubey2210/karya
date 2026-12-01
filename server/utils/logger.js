const SENSITIVE_KEYS = new Set([
  'password',
  'passwordhash',
  'pass',
  'secret',
  'token',
  'authorization',
  'x-api-key',
  'apikey',
  'mongodburi',
  'uri',
  'otp',
  'smtp_pass',
]);

const redactMeta = (obj = {}) => {
  if (!obj || typeof obj !== 'object') return obj;
  const clean = {};
  for (const [key, val] of Object.entries(obj)) {
    if (SENSITIVE_KEYS.has(key.toLowerCase())) {
      clean[key] = '[REDACTED]';
    } else if (val && typeof val === 'object' && !Array.isArray(val)) {
      clean[key] = redactMeta(val);
    } else {
      clean[key] = val;
    }
  }
  return clean;
};

const emit = (level, event, meta = {}) => {
  if (process.env.NODE_ENV === 'test') return;
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    event,
    ...redactMeta(meta),
  };
  const line = JSON.stringify(entry);
  if (level === 'error') console.error(line);
  else if (level === 'warn') console.warn(line);
  else console.log(line);
};

export const logger = {
  info: (event, meta) => emit('info', event, meta),
  warn: (event, meta) => emit('warn', event, meta),
  error: (event, meta) => emit('error', event, meta),
};

