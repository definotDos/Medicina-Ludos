import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { CircleAlert, ImageUp, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { EASE_OUT } from '../motion.js';
import { CENTER_CROP, MAX_ZOOM, MIN_ZOOM, clampCrop, cropStyle, renderCrop } from './photoCrop.js';

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
const ZOOM_STEP = 0.25;
const NUDGE = 0.02; // arrow keys move the photo by 2% of the frame

// Arrow key -> direction the photo moves (the frame center moves the other way)
const ARROW_MOVES = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };

const FOCUSABLE = 'button:not([disabled]), input:not([type="file"]):not([disabled]), [tabindex="0"]';

export default function PhotoEditor({ host, photo, isCustom, onSave, onReset, onClose }) {
  const [source, setSource] = useState({ src: photo.src, isObjectUrl: false });
  const [natural, setNatural] = useState(null); // { w, h } once the image has loaded
  const [crop, setCrop] = useState(photo.crop);
  const [error, setError] = useState('');

  const dialogRef = useRef(null);
  const fileRef = useRef(null);
  const imageRef = useRef(null);
  const dragRef = useRef(null);
  const titleId = useId();
  const hintId = useId();

  const ready = Boolean(natural);
  const view = ready ? clampCrop(crop, natural) : crop;

  // Load the image to learn its size; Save draws from this element.
  useEffect(() => {
    let cancelled = false;
    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      imageRef.current = image;
      setNatural({ w: image.naturalWidth, h: image.naturalHeight });
    };
    image.onerror = () => {
      if (!cancelled) setError("We couldn't read that image. Please try another file.");
    };
    image.src = source.src;
    return () => { cancelled = true; };
  }, [source.src]);

  // Free the previous uploaded file's memory when it is replaced or the dialog closes.
  useEffect(() => () => {
    if (source.isObjectUrl) URL.revokeObjectURL(source.src);
  }, [source]);

  // Stop the page scrolling behind the dialog, and focus the first action.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector('[data-autofocus]')?.focus();
    return () => { document.body.style.overflow = previousOverflow; };
  }, []);

  /* ---------- Choosing a file ---------- */
  function handleFileChange(event) {
    const file = event.target.files?.[0];
    event.target.value = ''; // lets the same file be chosen again
    if (!file) return;
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError('Please choose a PNG, JPG, WEBP or GIF image.');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError('That image is over 5 MB. Please choose a smaller one.');
      return;
    }
    setError('');
    setNatural(null);
    setCrop(CENTER_CROP);
    setSource({ src: URL.createObjectURL(file), isObjectUrl: true });
  }

  /* ---------- Moving and zooming ---------- */
  function updateCrop(next) {
    setCrop(ready ? clampCrop(next, natural) : next);
  }

  function setZoom(zoom) {
    updateCrop({ ...view, zoom });
  }

  function handlePointerDown(event) {
    if (!ready || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      crop: view,
      frameSize: event.currentTarget.getBoundingClientRect().width,
    };
  }

  function handlePointerMove(event) {
    const drag = dragRef.current;
    if (!drag) return;
    const { w, h } = natural;
    // Image pixels per screen pixel at the current zoom
    const scale = Math.min(w, h) / drag.crop.zoom / drag.frameSize;
    updateCrop({
      ...drag.crop,
      x: drag.crop.x - ((event.clientX - drag.startX) * scale) / w,
      y: drag.crop.y - ((event.clientY - drag.startY) * scale) / h,
    });
  }

  function endDrag() {
    dragRef.current = null;
  }

  function handleFrameKeyDown(event) {
    const move = ARROW_MOVES[event.key];
    if (!ready || !move) return;
    event.preventDefault();
    const step = (Math.min(natural.w, natural.h) / view.zoom) * NUDGE;
    updateCrop({
      ...view,
      x: view.x + (move[0] * step) / natural.w,
      y: view.y + (move[1] * step) / natural.h,
    });
  }

  /* ---------- Saving ---------- */
  function handleSave() {
    if (!ready || !imageRef.current) return;
    try {
      onSave(renderCrop(imageRef.current, view));
    } catch {
      setError("Couldn't save the photo on this device. Try a smaller image.");
    }
  }

  /* ---------- Dialog keyboard ---------- */
  function handleDialogKeyDown(event) {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = [...dialogRef.current.querySelectorAll(FOCUSABLE)];
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return createPortal(
    <motion.div
      className="sd-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onPointerDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <motion.div
        ref={dialogRef}
        className="sd-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={hintId}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.28, ease: EASE_OUT } }}
        exit={{ opacity: 0, y: 16, scale: 0.97, transition: { duration: 0.15 } }}
        onKeyDown={handleDialogKeyDown}
      >
        <header className="sd-modal-header">
          <div>
            <h2 id={titleId}>Edit profile photo</h2>
            <p id={hintId}>Drag the photo to move it, and use the slider to zoom.</p>
          </div>
          <button type="button" className="sd-modal-close" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </header>

        {/* Crop frame */}
        <div
          className="sd-crop"
          tabIndex={0}
          aria-label="Photo position. Use the arrow keys to move the photo."
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={handleFrameKeyDown}
        >
          {ready && <img src={source.src} alt="" draggable={false} style={cropStyle(view, natural)} />}
          {!ready && !error && <span className="sd-crop-status">Loading…</span>}
          <span className="sd-crop-grid" aria-hidden="true" />
        </div>

        {/* Zoom */}
        <div className="sd-zoom">
          <button
            type="button"
            className="sd-zoom-step"
            onClick={() => setZoom(view.zoom - ZOOM_STEP)}
            disabled={!ready || view.zoom <= MIN_ZOOM}
            aria-label="Zoom out"
          >
            <ZoomOut size={18} />
          </button>
          <input
            type="range"
            min={MIN_ZOOM}
            max={MAX_ZOOM}
            step={0.01}
            value={view.zoom}
            onChange={(event) => setZoom(Number(event.target.value))}
            disabled={!ready}
            aria-label="Zoom"
          />
          <button
            type="button"
            className="sd-zoom-step"
            onClick={() => setZoom(view.zoom + ZOOM_STEP)}
            disabled={!ready || view.zoom >= MAX_ZOOM}
            aria-label="Zoom in"
          >
            <ZoomIn size={18} />
          </button>
        </div>

        {error
          ? <p className="sd-photo-error" role="alert"><CircleAlert size={16} aria-hidden="true" /> {error}</p>
          : <p className="sd-photo-hint">PNG, JPG, WEBP or GIF, up to 5 MB.</p>}

        <div className="sd-modal-actions">
          <button type="button" className="sd-btn sd-btn-outline" data-autofocus onClick={() => fileRef.current?.click()}>
            <ImageUp size={18} aria-hidden="true" /> Choose photo
          </button>
          <input ref={fileRef} type="file" accept={ACCEPTED_TYPES.join(',')} hidden onChange={handleFileChange} />
          {isCustom && (
            <button type="button" className="sd-btn sd-btn-text" onClick={onReset}>
              <RotateCcw size={16} aria-hidden="true" /> Reset to default
            </button>
          )}
          <span className="sd-modal-spacer" />
          <button type="button" className="sd-btn sd-btn-text" onClick={onClose}>Cancel</button>
          <button type="button" className="sd-btn sd-btn-primary" onClick={handleSave} disabled={!ready}>
            Save photo
          </button>
        </div>
      </motion.div>
    </motion.div>,
    host,
  );
}
