export interface Employee {
  id: number;
  firstName: string;
  lastName:string;
  email: string;
  picture: File | null;
}

export interface Room {
  id: number;
  name: string;
  capacity: number;
  leftPlaces: number;
}

export interface Availability {
  id: number;
  employee: Employee;
  room: Room;
  status: boolean;
}
