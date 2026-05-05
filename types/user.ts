export interface Address {
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface Company {
  name: string;
  department: string;
  title: string;
}

export interface Bank {
  cardExpire: string;
  cardNumber: string;
  cardType: string;
  currency: string;
  iban: string;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender: string;
  age: number;
  birthDate: string;
  image: string;
  username: string;
  address: Address;
  company: Company;
  bank: Bank;
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}
