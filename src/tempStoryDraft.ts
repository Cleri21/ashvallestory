// Scratchpad for Ashvale horror story branching nodes and ambient audio triggers
export type StoryEnding = 'escape' | 'trapped' | 'awakening';
export interface SceneChoice { id: string; label: string; nextSceneId: string; sanityDelta: number; }
