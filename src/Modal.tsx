import { useState, useRef, useEffect, useCallback } from 'react';

// 모달 컴포넌트
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children?: React.ReactElement;
}

const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  const titleRef = useRef<HTMLInputElement>(null);

  // ESC 키 처리
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    },
    [onClose]
  );

  // 오버레이 클릭 처리
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // 모달이 열릴 때 포커스 관리
  useEffect(() => {
    if (isOpen) {
      // 배경 스크롤 방지
      document.body.style.overflow = 'hidden';

      // ESC 키 리스너 추가
      document.addEventListener('keydown', handleKeyDown);

      // 제목에 포커스
      setTimeout(() => {
        titleRef.current?.focus();
      }, 100);
    } else {
      // 배경 스크롤 복원
      document.body.style.overflow = 'unset';

      // ESC 키 리스너 제거
      document.removeEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div
      className='fixed top-0 left-0 w-screen h-screen bg-black/20 flex items-center justify-center z-50 p-4 animate-fade-in'
      onClick={handleOverlayClick}
      role='dialog'
      aria-modal='true'
      aria-labelledby='modal-title'
      aria-describedby='modal-description'
      aria-hidden={isOpen ? 'false' : 'true'}
    >
      <div className='bg-white rounded-lg shadow-2xl w-fit max-w-full h-auto max-h-full overflow-y-hidden grid grid-rows-[auto_1fr]'>
        <div className='px-6 pt-6 text-2xl flex justify-between items-center'>
          <input
            id='modal-title'
            ref={titleRef as React.RefObject<HTMLInputElement>}
            tabIndex={-1}
            className='outline-none bg-transparent !border-0 text-xl font-semibold text-gray-800'
            disabled={true}
            value={title}
          />
          <button className='p-0' onClick={onClose}>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='24px'
              height='24px'
              viewBox='0 0 24 24'
              fill='none'
            >
              <path
                fill-rule='evenodd'
                clip-rule='evenodd'
                d='M5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289Z'
                fill='#0F1729'
              />
            </svg>
          </button>
        </div>

        <div className='p-6 mt-2 overflow-y-auto max-h-full'>{children}</div>
      </div>
    </div>
  );
};

export default Modal;
