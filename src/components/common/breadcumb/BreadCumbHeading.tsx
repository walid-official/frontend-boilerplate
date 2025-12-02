import React from 'react';
interface IBreadCumbHeadingProps {
  title: string;
}
export const BreadCumbHeading: React.FC<IBreadCumbHeadingProps> = ({
  title,
}) => {
  return (
    <div className='dark:bg-primary-dark bg-primary py-6 md:py-12'>
      <h1 className='text-heading-dark mx-auto w-full max-w-7xl px-3 text-2xl font-bold md:text-4xl'>
        {title}
      </h1>
    </div>
  );
};
