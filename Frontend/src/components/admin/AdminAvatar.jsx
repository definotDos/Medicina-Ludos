import { cropStyle } from '../dashboard/photo/photoCrop.js';

/* Round profile photo. `photo` is { src, crop }, see dashboard/photo/photoCrop.js. */
export default function AdminAvatar({ photo, className = '' }) {
  return (
    <span className={`ad-avatar ${className}`.trim()}>
      <img src={photo.src} alt="" draggable={false} style={cropStyle(photo.crop)} />
    </span>
  );
}
