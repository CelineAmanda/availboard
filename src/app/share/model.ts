export interface Employee {
  id: number;
  firstName: string;
  lastName:string;
  email: string;
  phone: string;
  status: string;
  room: string;
  jobPosition: string;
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

export interface PageData{
  size: number;
  totalElements: number;
  totalPages: number;
  number: number;
}

export interface EmployeeList {
  content: Employee[];
  page: PageData;
}
