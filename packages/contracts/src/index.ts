export type LearningLevel = 'beginner' | 'intermediate' | 'advanced';
export type ProgressStatus = 'locked' | 'available' | 'in_progress' | 'completed';

export interface HealthResponse {
  status: 'ok';
  service: string;
  timestamp: string;
}

export interface LearningPathSummary {
  id: string;
  slug: string;
  title: string;
  description: string;
  phaseCount: number;
  estimatedDays?: number;
}

export interface ChallengeDetail {
  id: string;
  slug: string;
  title: string;
  description: string;
  status: 'draft' | 'published' | 'archived';
  phase: { number: number; title: string };
  resources: ChallengeResource[];
}

export type ChallengeResourceType = 'requirements' | 'theory' | 'hint' | 'acceptance_criteria';
export interface ChallengeResource {
  type: ChallengeResourceType;
  title: string;
  content: string;
  position: number;
}
