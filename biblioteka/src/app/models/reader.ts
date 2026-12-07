export interface Address {
  street: string;
  city: string;
  postalCode: string;
}
export interface Reader {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    birthDate: string;
    address: Address;
}
