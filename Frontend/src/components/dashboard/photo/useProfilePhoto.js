import { useState } from 'react';
import { CENTER_CROP } from './photoCrop.js';

const STORAGE_KEY = 'ml-profile-photo';

function readStoredPhoto() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // storage blocked, e.g. some private browsing modes
  }
}

export default function useProfilePhoto(defaultPhoto) {
  const [stored, setStored] = useState(readStoredPhoto);

  // Saved photos are already cropped to a square, so they need no extra crop.
  const photo = stored ? { src: stored, crop: CENTER_CROP } : defaultPhoto;

  /* Throws if the browser can't store it (storage full or blocked). */
  function save(dataUrl) {
    localStorage.setItem(STORAGE_KEY, dataUrl);
    setStored(dataUrl);
  }

  function reset() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing stored to remove.
    }
    setStored(null);
  }

  return { photo, isCustom: Boolean(stored), save, reset };
}
