import {list} from '@vercel/blob';

const BLOB_KEY = 'latest-records.json';

export default async function handler(req, res) {
  try {
    const blobs = await list({prefix: BLOB_KEY, limit: 1});
    const blob = blobs.blobs.find((item) => item.pathname === BLOB_KEY) || blobs.blobs[0];
    if (!blob) {
      res.status(404).json({ok: false, error: 'No collected data'});
      return;
    }
    const response = await fetch(blob.url, {cache: 'no-store'});
    if (!response.ok) throw new Error(`Blob read failed: ${response.status}`);
    const payload = await response.json();
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json(payload);
  } catch (error) {
    res.status(500).json({ok: false, error: error.message});
  }
}
