export interface User {
  id: number;
  createdAt: string;
  updatedAt: string;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  avatar: string | null;
  phoneNumber: string;
  password: string;
  oldPassword: string;
  isBanned: boolean;
  v1Uid: number;
}
