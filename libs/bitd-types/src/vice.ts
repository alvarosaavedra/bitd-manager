export type Vice =
  | 'faith'
  | 'gambling'
  | 'luxury'
  | 'obligation'
  | 'pleasure'
  | 'stupor'
  | 'weird';

export interface ViceOption {
  id: Vice;
  name: string;
  description: string;
}
