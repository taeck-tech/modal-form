import { useRef, useState } from 'react';
import Modal from './Modal';
import ReactDOM from 'react-dom/client';

// Form modal 컴포넌트
const FormModal = ({
  triggerRef,
  children,
  title = '',
  customValidation = () => null,
}: {
  triggerRef?: React.RefObject<HTMLElement>;
  children: React.ReactNode;
  title?: string;
  customValidation?: (formData: FormData) => null | { [key: string]: string };
}) => {
  const modalContainerRef = useRef<HTMLDivElement | null>(null);
  const modalRootRef = useRef<any>(null);

  const closeFormModal = (e?: React.FormEvent<HTMLFormElement>) =>
    new Promise<FormData | null>(resolve => {
      const validationResult = customValidation(
        e?.target as unknown as FormData
      );

      if (validationResult) {
        alert('유효성 검사 실패');
        return;
      }

      if (modalRootRef.current && modalContainerRef.current) {
        modalRootRef.current.unmount();
        document.body.removeChild(modalContainerRef.current);
        modalRootRef.current = null;
        modalContainerRef.current = null;
      }

      setTimeout(() => {
        triggerRef?.current?.focus();
        resolve(e ? (e.target as unknown as FormData) : null);
      }, 100);
    });

  const openFormModal = () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    modalContainerRef.current = container;

    // React root 생성
    const root = ReactDOM.createRoot(container);
    modalRootRef.current = root;

    // 모달 렌더링
    root.render(
      <Modal isOpen={true} onClose={() => closeFormModal()} title={title}>
        <form
          onSubmit={closeFormModal}
          className='h-[3000px]'
          aria-label='form-modal'
          aria-describedby='form-modal'
        >
          <div className='py-3'>{children}</div>

          <div className='flex gap-2 justify-end'>
            <button
              type='button'
              className='btn bg-gray-200'
              onClick={() => closeFormModal()}
            >
              취소
            </button>
            <button className='btn bg-blue-500 text-white' type='submit'>
              제출
            </button>
          </div>
        </form>
      </Modal>
    );
  };

  return {
    openFormModal,
    closeFormModal,
  };
};

export default FormModal;
