import { useState } from 'react';
import { CENTER_CROP } from './photoCrop.js';

const STUDENT_KEY = 'ml-profile-photo';

function readStoredPhoto(storageKey) {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null; // storage blocked, e.g. some private browsing modes
  }
}

/* `storageKey` is where the photo is saved, so different accounts can keep their own. */
export default function useProfilePhoto(defaultPhoto, storageKey = STUDENT_KEY) {
  const [stored, setStored] = useState(() => readStoredPhoto(storageKey));

  // Saved photos are already cropped to a square, so they need no extra crop.
  const photo = stored ? { src: stored, crop: CENTER_CROP } : defaultPhoto;

  /* Throws if the browser can't store it (storage full or blocked). */
  function save(dataUrl) {
    localStorage.setItem(storageKey, dataUrl);
    setStored(dataUrl);
  }

  function reset() {
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Nothing stored to remove.
    }
    setStored(null);
  }

  return { photo, isCustom: Boolean(stored), save, reset };
}
