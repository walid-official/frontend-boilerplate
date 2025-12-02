import React from 'react';
import { Box } from 'lucide-react';

type Props = {
  message: string;
  description?: string;
  className?: string;
};

export const EmptyState: React.FC<Props> = ({
  message,
  description,
  className,
}) => {
  return (
    <div
      className={`${className} flex h-64 flex-col items-center justify-center`}
    >
      <Box
        size={48}
        className='text-paragraph dark:text-paragraph-dark mb-4 text-6xl'
      />
      <h3 className='text-heading dark:text-heading-dark mb-2 text-xl font-semibold'>
        {message}
      </h3>
      {description && (
        <p className='text-paragraph dark:text-paragraph-dark'>{description}</p>
      )}
    </div>
  );
};
