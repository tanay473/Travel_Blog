// travel-blog-backend/src/services/exifService.js

const exifr = require('exifr');

function formatCoordinates(lat, lng) {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lng).toFixed(4)}° ${lngDir}`;
}

function isSafePublicHttpUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }

    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host.endsWith('.local') ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^169\.254\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

function formatDateTaken(value) {
  if (!value) return '';
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().split('T')[0];
}

function buildExifResult(metadata, destination) {
  if (!metadata || typeof metadata !== 'object') {
    return {
      verified: false,
      gpsLocation: 'No EXIF GPS metadata embedded in image',
      lat: 0,
      lng: 0,
      dateTaken: '',
      cameraModel: '',
      trustScore: 0,
      statusMessage:
        'No embedded EXIF metadata found. CDN/stock image URLs (such as Unsplash) strip EXIF data — upload an original phone/camera photo to extract real GPS.',
    };
  }

  const rawLat = metadata.latitude ?? metadata.lat;
  const rawLng = metadata.longitude ?? metadata.lng;
  const hasGps = typeof rawLat === 'number' && typeof rawLng === 'number' && !Number.isNaN(rawLat) && !Number.isNaN(rawLng);

  const make = typeof metadata.Make === 'string' ? metadata.Make.trim() : '';
  const model = typeof metadata.Model === 'string' ? metadata.Model.trim() : '';
  const combinedModel = model && make && !model.toLowerCase().startsWith(make.toLowerCase())
    ? `${make} ${model}`
    : (model || make || metadata.cameraModel || '');

  const dateTaken = formatDateTaken(metadata.DateTimeOriginal || metadata.CreateDate || metadata.dateTaken);

  if (hasGps) {
    const coordsLabel = formatCoordinates(rawLat, rawLng);
    return {
      verified: true,
      gpsLocation: destination ? `${coordsLabel} (${destination})` : coordsLabel,
      lat: Number(rawLat.toFixed(6)),
      lng: Number(rawLng.toFixed(6)),
      dateTaken,
      cameraModel: combinedModel || 'Camera EXIF Detected',
      trustScore: 99,
      statusMessage: '📸 EXIF GPS Metadata Verified! Real capture coordinates extracted from photo.',
    };
  }

  if (combinedModel || dateTaken) {
    return {
      verified: false,
      gpsLocation: destination
        ? `No GPS coordinates in EXIF (${destination})`
        : 'No GPS coordinates found in EXIF',
      lat: 0,
      lng: 0,
      dateTaken,
      cameraModel: combinedModel || 'Unknown Camera',
      trustScore: 45,
      statusMessage:
        'Camera EXIF tags were found, but GPS coordinates were stripped or disabled on the device.',
    };
  }

  return buildExifResult(null, destination);
}

async function parseExifFromUrl(imageUrl) {
  if (!isSafePublicHttpUrl(imageUrl)) {
    throw new Error('Please provide a valid public http(s) image URL.');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(imageUrl, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Could not fetch image URL (status ${response.status}).`);
    }

    const arrayBuffer = await response.arrayBuffer();
    const maxBytes = 5 * 1024 * 1024;
    const buffer = Buffer.from(arrayBuffer.slice(0, maxBytes));
    return await exifr.parse(buffer, { gps: true });
  } finally {
    clearTimeout(timeout);
  }
}

async function verifyExif({ destination = '', imageUrl = '', extractedExif = null } = {}) {
  if (extractedExif && typeof extractedExif === 'object') {
    return buildExifResult(extractedExif, destination);
  }

  if (imageUrl && imageUrl.trim()) {
    const parsed = await parseExifFromUrl(imageUrl.trim());
    return buildExifResult(parsed, destination);
  }

  throw new Error('Provide an image URL or upload a photo file to extract EXIF metadata.');
}

module.exports = {
  verifyExif,
  buildExifResult,
  formatCoordinates,
};
