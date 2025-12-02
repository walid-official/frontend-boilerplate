'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Bell } from 'lucide-react';

type Props = {
  count?: number;
  disabled?: boolean;
  onClick?: () => void;
};

export const NotificationButton: React.FC<Props> = ({
  disabled,
  count,
  onClick,
}) => {
  return (
    <motion.div
      whileHover={!disabled ? { scale: 1.1 } : {}}
      whileTap={!disabled ? { scale: 0.9 } : {}}
      onClick={!disabled ? onClick : undefined}
      className={`relative flex h-[32px] w-[32px] items-center justify-center rounded-full transition-all duration-200 ease-in-out md:h-[36px] md:w-[36px] lg:h-[40px] lg:w-[40px] ${
        disabled
          ? 'cursor-not-allowed bg-gray-400'
          : 'bg-primary-500 hover:bg-primary-600 cursor-pointer'
      }`}
    >
      {/* Notification Count Badge */}
      {count !== undefined && count > 0 && (
        <span className='absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-md'>
          {count > 99 ? '99+' : count}
        </span>
      )}

      {/* Bell Icon */}
      <Bell className='h-5 w-5 text-white' />
    </motion.div>
  );
};
