import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import NoteForm from '../NoteForm/NoteForm';
import type { CreateNoteInput } from '../../services/noteService';
import css from './Modal.module.css';

interface ModalProps {
  onClose: () => void;
  onCreate: (values: CreateNoteInput) => void;
  isCreating: boolean;
}

export default function Modal({ onClose, onCreate, isCreating }: ModalProps) {
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return createPortal(
    <div className={css.backdrop} onClick={handleBackdropClick} role="dialog" aria-modal="true">
      <div className={css.modal}>
        <button className={css.closeButton} onClick={onClose} aria-label="Close modal">
          &times;
        </button>
        <NoteForm onClose={onClose} onCreate={onCreate} isCreating={isCreating} />
      </div>
    </div>,
    document.body
  );
}
