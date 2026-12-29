/*
 * Profile chip in the dashboard header. Clicking it opens a menu with the
 * student's summary and quick links, including "Edit profile photo".
 *
 * Keyboard: Enter / Space / Arrow Down opens it, Arrow Up / Down / Home / End
 * move between items, Escape closes it and returns focus to the chip.
 * A click outside the menu or on an item also closes it.
 */
import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Camera, ChevronDown, House, LayoutGrid, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profileMenu } from '../../data/dashboard.js';
import useLogout from '../../hooks/useLogout.js';
import Avatar from './Avatar.jsx';
import { EASE_OUT, fadeDown } from './motion.js';
import PhotoEditor from './photo/PhotoEditor.jsx';
import useProfilePhoto from './photo/useProfilePhoto.js';

const PROFILE_ICONS = { photo: Camera, catalog: LayoutGrid, badges: Award, home: House, logout: LogOut };

const menuMotion = {
  hidden: { opacity: 0, y: -8, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.2, ease: EASE_OUT, staggerChildren: 0.03 } },
  exit: { opacity: 0, y: -6, scale: 0.97, transition: { duration: 0.12 } },
};
const itemMotion = {
  hidden: { opacity: 0, x: -6 },
  show: { opacity: 1, x: 0 },
};

function MenuSummary({ student, photo, onEditPhoto }) {
  const level = String(student.level).padStart(2, '0');
  const nextLevel = String(student.level + 1).padStart(2, '0');
  const percent = Math.round(student.levelProgress * 100);

  return (
    <div className="sd-menu-summary">
      {/* Mouse shortcut to the editor; keyboard users have the menu item. */}
      <button type="button" className="sd-avatar-edit" onClick={onEditPhoto} tabIndex={-1} aria-label="Change profile photo">
        <Avatar photo={photo} className="is-large" />
        <span className="sd-avatar-edit-badge" aria-hidden="true"><Camera size={14} /></span>
      </button>
      <div className="sd-menu-identity">
        <p className="sd-menu-name">{student.name}</p>
        <p className="sd-menu-rank">Rank {level}</p>
        <p className="sd-menu-points">{student.points.toLocaleString('en-US')} PTS</p>
      </div>
      <div className="sd-menu-progress">
        <div className="sd-bar is-small" aria-hidden="true">
          <span className="sd-bar-fill" style={{ width: `${percent}%` }} />
        </div>
        <p>{percent}% to Rank {nextLevel}</p>
      </div>
    </div>
  );
}

function MenuItem({ item, onSelect }) {
  const Icon = PROFILE_ICONS[item.icon];
  const props = {
    role: 'menuitem',
    className: `sd-menu-item${item.danger ? ' is-danger' : ''}`,
    onClick: () => onSelect(item),
  };
  const content = (
    <>
      {Icon && <Icon size={18} aria-hidden="true" />}
      <span>{item.label}</span>
    </>
  );

  let control;
  if (item.action) control = <button type="button" {...props}>{content}</button>;
  else if (item.to) control = <Link to={item.to} {...props}>{content}</Link>;
  else control = <a href={item.href} {...props}>{content}</a>;

  return <motion.li role="none" variants={itemMotion}>{control}</motion.li>;
}

export default function ProfileMenu({ student }) {
  const [open, setOpen] = useState(false);
  // Element the photo editor renders into; null while the editor is closed.
  const [editorHost, setEditorHost] = useState(null);
  const { photo, isCustom, save, reset } = useProfilePhoto(student.avatar);

  const logout = useLogout();

  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);
  const menuId = useId();

  const mainItems = profileMenu.filter((item) => !item.danger);
  const dangerItems = profileMenu.filter((item) => item.danger);

  // The menu items, in order, read from the DOM when needed.
  const getItems = () => [...(menuRef.current?.querySelectorAll('[role="menuitem"]') ?? [])];

  // Close on a click outside the chip and menu.
  useEffect(() => {
    if (!open) return undefined;
    function handlePointerDown(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open]);

  // Move focus into the menu when it opens.
  useEffect(() => {
    if (open) getItems()[0]?.focus();
  }, [open]);

  function close({ returnFocus = false } = {}) {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }

  /* ---------- Photo editor ---------- */
  function openEditor() {
    setOpen(false);
    // Render inside the page root so the dialog keeps the dashboard theme colors.
    setEditorHost(rootRef.current?.closest('.sd-page') ?? document.body);
  }

  function closeEditor() {
    setEditorHost(null);
    buttonRef.current?.focus();
  }

  function savePhoto(dataUrl) {
    save(dataUrl); // throws if the browser can't store it; the editor shows the error
    closeEditor();
  }

  function resetPhoto() {
    reset();
    closeEditor();
  }

  // Handlers for menu items that have an `action` (data/dashboard.js).
  const menuActions = {
    editPhoto: openEditor,
    logout: () => { close({ returnFocus: true }); logout(); },
  };

  function handleSelect(item) {
    if (item.action) menuActions[item.action]?.();
    else close();
  }

  /* ---------- Keyboard ---------- */
  function handleButtonKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
    }
  }

  function handleMenuKeyDown(event) {
    const items = getItems();
    const current = items.indexOf(document.activeElement);
    const focusAt = (i) => items[(i + items.length) % items.length]?.focus();

    switch (event.key) {
      case 'ArrowDown': event.preventDefault(); focusAt(current + 1); break;
      case 'ArrowUp': event.preventDefault(); focusAt(current - 1); break;
      case 'Home': event.preventDefault(); focusAt(0); break;
      case 'End': event.preventDefault(); focusAt(items.length - 1); break;
      case 'Escape': event.preventDefault(); close({ returnFocus: true }); break;
      case 'Tab': close(); break;
      default: break;
    }
  }

  return (
    <motion.div ref={rootRef} className="sd-profile" variants={fadeDown}>
      {/* Hover lift is in CSS (whole-pixel steps), so the pixel text stays sharp. */}
      <button
        ref={buttonRef}
        type="button"
        className={`sd-user${open ? ' is-open' : ''}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={`${student.name}. Open profile menu`}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={handleButtonKeyDown}
      >
        <Avatar photo={photo} />
        <span className="sd-user-text">
          <span className="sd-user-name">{student.name}</span>
        </span>
        <ChevronDown className="sd-user-chevron" size={18} aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id={menuId}
            className="sd-menu"
            variants={menuMotion}
            initial="hidden"
            animate="show"
            exit="exit"
            onKeyDown={handleMenuKeyDown}
          >
            <MenuSummary student={student} photo={photo} onEditPhoto={openEditor} />

            <ul className="sd-menu-list" role="menu" aria-label="Profile">
              {mainItems.map((item) => (
                <MenuItem key={item.id} item={item} onSelect={handleSelect} />
              ))}
              {dangerItems.length > 0 && <li role="separator" className="sd-menu-divider" />}
              {dangerItems.map((item) => (
                <MenuItem key={item.id} item={item} onSelect={handleSelect} />
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {editorHost && (
          <PhotoEditor
            key="photo-editor"
            host={editorHost}
            photo={photo}
            isCustom={isCustom}
            onSave={savePhoto}
            onReset={resetPhoto}
            onClose={closeEditor}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
