import { waitUntil } from '@vercel/functions';
import logger from './logger.js';

// Runs work after the response is sent (e.g. email alerts). Vercel freezes a function once it has
// replied, so the work must be registered with waitUntil or it may never finish.
export default function background(promise) {
  const safe = Promise.resolve(promise).catch((err) => logger.error('Background task failed:', err.message));
  if (process.env.VERCEL) waitUntil(safe);
}
