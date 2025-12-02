export interface School {
  _id: string;
  name: string;
  address: {
    addressLine1: string;
    addressLine2: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  phoneNumber: string;
  email: string;
  status: string;
};

export interface Props {
  school: School;
  onUpdate: (id: string) => void;
  onDelete: (id: string) => void;
  onAssign: (id: string) => void;
}