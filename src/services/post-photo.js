export const MAX_POST_PHOTO_BYTES = 1024 * 1024;

export function validatePostPhoto(blob) {
  if (!blob || !Number.isInteger(blob.size) || blob.size <= 0) {
    throw new Error('Choose a non-empty photo before posting.');
  }
  if (blob.type !== 'image/jpeg') {
    throw new Error('Post photos must be JPEG images.');
  }
  if (blob.size >= MAX_POST_PHOTO_BYTES) {
    throw new Error('Post photos must be smaller than 1 MB. Choose a smaller image.');
  }
}
