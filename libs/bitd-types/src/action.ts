export type Attribute = 'insight' | 'prowess' | 'resolve';

export type InsightAction = 'hunt' | 'study' | 'survey' | 'tinker';
export type ProwessAction = 'finesse' | 'prowl' | 'skirmish' | 'wreck';
export type ResolveAction = 'attune' | 'command' | 'consort' | 'sway';

export type Action = InsightAction | ProwessAction | ResolveAction;

export type ActionRating = 0 | 1 | 2 | 3 | 4;

export interface ActionOption {
  id: Action;
  name: string;
  description: string;
  attribute: Attribute;
}

export interface ActionRatingMap {
  hunt: ActionRating;
  study: ActionRating;
  survey: ActionRating;
  tinker: ActionRating;
  finesse: ActionRating;
  prowl: ActionRating;
  skirmish: ActionRating;
  wreck: ActionRating;
  attune: ActionRating;
  command: ActionRating;
  consort: ActionRating;
  sway: ActionRating;
}

export const DEFAULT_ACTION_RATINGS: ActionRatingMap = {
  hunt: 0,
  study: 0,
  survey: 0,
  tinker: 0,
  finesse: 0,
  prowl: 0,
  skirmish: 0,
  wreck: 0,
  attune: 0,
  command: 0,
  consort: 0,
  sway: 0,
};

export const ACTIONS_BY_ATTRIBUTE: Record<Attribute, Action[]> = {
  insight: ['hunt', 'study', 'survey', 'tinker'],
  prowess: ['finesse', 'prowl', 'skirmish', 'wreck'],
  resolve: ['attune', 'command', 'consort', 'sway'],
};
