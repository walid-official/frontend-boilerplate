export interface IUser {
  imageUrl: any;
  id: string; // or number, depending on your DB
  name: string;
  email: string;
  username?: string; // optional
  avatarUrl?: string; // optional profile image
  role: 'user' | 'admin' | 'moderator'; // can extend roles
  createdAt: Date;
  updatedAt: Date;
  schoolId?: string;
}
