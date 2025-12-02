import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface TableTopButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  icon?: React.ReactNode;
  href?: string;
}

export const TableTopButton: React.FC<TableTopButtonProps> = ({
  text,
  icon,
  href,
  className,
  ...props
}) => {
  if (href) {
    return (
      <Button asChild className={`flex items-center gap-1 ${className ?? ''}`}>
        <Link href={href}>
          {icon && <span className='flex items-center'>{icon}</span>}
          <span>{text}</span>
        </Link>
      </Button>
    );
  }

  return (
    <Button className={`flex items-center gap-1 ${className ?? ''}`} {...props}>
      {icon && <span className='flex items-center'>{icon}</span>}
      <span>{text}</span>
    </Button>
  );
};
