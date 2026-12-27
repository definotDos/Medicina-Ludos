import { cropStyle } from './photo/photoCrop.js';

/* Square profile photo in a teal pixel frame.
   `photo` is { src, crop }, see photo/photoCrop.js. */
export default function Avatar({ photo, className = '' }) {
  return (
    <span className={`sd-avatar ${className}`.trim()}>
      <span className="sd-avatar-photo">
        <img src={photo.src} alt="" draggable={false} style={cropStyle(photo.crop)} />
      </span>
    </span>
  );
}
