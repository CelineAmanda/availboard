export interface Employee {
  id: number;
  firstName: string;
  lastName:string;
  email: string;
  phone: string;
  status: string;
  room: string;
}
export interface SigningData {
  email: string;
  firstName: string;
  lastName:string;
  password: string;
}


export interface User {
  email: string;
  firstName: string;
  lastName:string;
  token: string;
  roles: string[];
}

export interface LoginData{
  email:string;
  password:string;
}
