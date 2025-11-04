export type UUID = string;

export interface Participant {
  id: UUID;
  name: string;
  email: string;
  birthDate: string; 
  score?: number; 
}
