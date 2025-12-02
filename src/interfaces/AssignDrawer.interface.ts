export interface AssignDrawerProps {
  open: boolean;
  onClose: () => void;
  schoolId: string | null;
  onSubmit: (values: { name: string; email: string; password: string }) => void;
  refetch: () => void; 
}