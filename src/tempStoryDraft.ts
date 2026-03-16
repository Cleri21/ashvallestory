// Scratchpad for Ashvale horror story branching nodes and ambient audio triggers
export type StoryEnding = 'escape' | 'trapped' | 'awakening';
export interface SceneChoice { id: string; label: string; nextSceneId: string; sanityDelta: number; }
export function clampSanity(value: number): number { return Math.max(0, Math.min(100, value)); }
