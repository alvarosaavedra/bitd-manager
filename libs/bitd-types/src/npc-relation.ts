export type RelationType = 'friend' | 'rival';

export interface NPCRelation {
  id: string;
  contactId: string;
  name: string;
  description: string;
  type: RelationType;
}
