// Where admin image uploads are stored:
//   1. Vercel Blob  - when a Blob store is connected (BLOB_STORE_ID or BLOB_READ_WRITE_TOKEN)
//   2. Local disk   - server/uploads (development only; Vercel's filesystem is read-only)
import { writeFile } from 'node:fs/promises';
import crypto from 'crypto';
import ApiError from '../utils/ApiError.js';
import logger from '../utils/logger.js';

export function storageProvider() {
  // A connected store gives the project BLOB_STORE_ID (Vercel signs requests itself) or a read-write token.
  const onVercel = Boolean(process.env.VERCEL);
  if (process.env.BLOB_READ_WRITE_TOKEN || (onVercel && process.env.BLOB_STORE_ID)) return 'blob';
  return onVercel ? 'none' : 'disk';
}

// The real format, read from the first bytes. The file name and type sent by the browser can be wrong or faked.
const imageType = (buf) => {
  if (buf.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return { ext: 'jpg', mime: 'image/jpeg' };
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { ext: 'png', mime: 'image/png' };
  if (buf.toString('latin1', 0, 4) === 'RIFF' && buf.toString('latin1', 8, 12) === 'WEBP') return { ext: 'webp', mime: 'image/webp' };
  return null;
};

// Returns the public URL of the stored image.
export async function saveImage(file) {
  const type = imageType(file.buffer);
  if (!type) throw ApiError.badRequest('This file is not a valid JPG, PNG or WebP image');
  const name = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}.${type.ext}`;
  const provider = storageProvider();

  if (provider === 'disk') {
    await writeFile(new URL(`../uploads/${name}`, import.meta.url), file.buffer);
    return `/uploads/${name}`;
  }
  if (provider === 'none') {
    const err = new ApiError(503, 'Image storage is not connected. Connect a public Vercel Blob store to this project, then redeploy.');
    err.expose = true;
    throw err;
  }
  try {
    const { put } = await import('@vercel/blob');
    // File names are unique and never reused, so browsers and the CDN may keep images for a year.
    const blob = await put(`uploads/${name}`, file.buffer, { access: 'public', contentType: type.mime, cacheControlMaxAge: 31536000 });
    return blob.url;
  } catch (err) {
    logger.error('Image upload to Vercel Blob failed:', err.message);
    const e = new ApiError(502, 'Image upload failed. Please try again. If it keeps failing, check that the Vercel Blob store is connected and set to public.');
    e.expose = true;
    throw e;
  }
}
