import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center px-4 py-24 text-center lg:flex-row lg:text-left'>
      <div className='mt-8 w-full lg:mt-0 lg:w-1/2'>
        <h1 className='text-heading dark:text-heading-dark text-3xl font-bold'>
          {`Oops! This page doesn't exist.`}
        </h1>
        <p className='text-heading dark:text-heading-dark mt-4 text-lg'>
          {process.env.NEXT_PUBLIC_ENVIRONMENT_CONFIG === 'dev'
            ? `Check permission in backend`
            : `The page you are looking for might have been removed or is
          temporarily unavailable.`}
        </p>
        <Link href='/'>
          <button className='mt-6 rounded bg-background px-8 py-4 text-center focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50'>
            {`Go Home`}
          </button>
        </Link>
      </div>
    </div>
  );
}
