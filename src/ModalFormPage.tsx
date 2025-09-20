import { useRef } from 'react';
import FormModal from './FormModal';

const FormModalContent = () => {
  return (
    <div className='grid grid-cols-[auto_1fr] gap-2'>
      <label htmlFor='name'>Name</label>
      <input type='text' id='name' />
      <label htmlFor='email'>Email</label>
      <input type='email' id='email' />
      <label htmlFor='message'>Message</label>
      <textarea id='message' />
    </div>
  );
};

const ModalFormPage = () => {
  const triggerButtonRef = useRef<HTMLButtonElement>(null);
  const { openFormModal } = FormModal({
    triggerRef: triggerButtonRef as React.RefObject<HTMLElement>,
    children: <FormModalContent />,
    title: '문의하기',
  });

  return (
    <div className='max-w-4xl mx-auto p-8'>
      <button
        ref={triggerButtonRef}
        className='btn bg-blue-500 text-white'
        onClick={openFormModal}
      >
        폼 모달
      </button>
    </div>
  );
};

export default ModalFormPage;
