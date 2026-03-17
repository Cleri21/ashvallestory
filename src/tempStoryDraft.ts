// Scratchpad for Ashvale horror story branching nodes and ambient audio triggers
export type StoryEnding = 'escape' | 'trapped' | 'awakening';
export interface SceneChoice { id: string; label: string; nextSceneId: string; sanityDelta: number; }
export function clampSanity(value: number): number { return Math.max(0, Math.min(100, value)); }
export const AMBIENT_CUES = ['wind_howl', 'floorboard_creak', 'distant_whisper', 'heartbeat_pulse'] as const;
export function hasVisitedScene(history: string[], sceneId: string): boolean { return history.includes(sceneId); }
export const TYPEWRITER_SPEED_MS = 28;
export function formatChapterTitle(num: number, title: string): string { return Chapter : ; }
// Verify localStorage save slot serialization before chapter transition
