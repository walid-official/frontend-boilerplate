import { UpdateSchoolForm } from '@/components/school-management';
import React from 'react';

interface SchoolUpdatePageProps {
  params: {
    id: string; // matches your [id] folder name in app directory
  };
}

const SchoolUpdatePage = ({ params }: SchoolUpdatePageProps) => {
  const { id } = params;

  return (
    <div>
      <UpdateSchoolForm schoolId={id} />
    </div>
  );
};

export default SchoolUpdatePage;
