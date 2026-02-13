export type Trauma =
  | 'cold'
  | 'haunted'
  | 'obsessed'
  | 'paranoid'
  | 'reckless'
  | 'soft'
  | 'unstable'
  | 'vicious';

export interface TraumaOption {
  id: Trauma;
  name: string;
  description: string;
}
