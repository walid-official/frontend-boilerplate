import React from 'react';
import { Toaster } from '@/components/ui/sonner';

export const AppToastContainer: React.FC = () => {
  return (
    <Toaster richColors position='bottom-right' />
    // <ToastContainer
    //   position='top-center'
    //   autoClose={1000}
    //   hideProgressBar
    //   newestOnTop
    //   closeOnClick
    //   rtl={false}
    //   pauseOnFocusLoss={false}
    //   draggable
    //   pauseOnHover
    //   theme='colored'
    //   transition={Slide}
    // />
  );
};
