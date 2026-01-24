export interface UserEntity {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

export type CreateUserDto = {
  name: string;
  email: string;
  password: string;
};

export type UpdateUserDto = CreateUserDto;

export const defaultUser: UserEntity = {
  id: 0,
  name: '',
  email: '',
  createdAt: '',
};
