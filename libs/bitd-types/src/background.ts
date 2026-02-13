export type Background =
  | 'academic'
  | 'labor'
  | 'legal'
  | 'trade'
  | 'military'
  | 'noble'
  | 'underworld';

export interface BackgroundOption {
  id: Background;
  name: string;
  description: string;
}
