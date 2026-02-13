export type Heritage =
  | 'akoros'
  | 'dagger-isles'
  | 'iruvia'
  | 'severos'
  | 'skovlan'
  | 'tycheros';

export interface HeritageOption {
  id: Heritage;
  name: string;
  description: string;
}
