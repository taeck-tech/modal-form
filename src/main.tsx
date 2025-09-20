import 'modern-normalize';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ModalFormPage from './ModalFormPage';
import './main.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className='bg-gray-100 h-[2000px]'>
      <ModalFormPage />
    </div>
  </StrictMode>
);
