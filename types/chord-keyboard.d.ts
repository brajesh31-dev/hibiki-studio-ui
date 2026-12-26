/** Type-only declarations for the existing IIFE; no runtime exports.
 * Listen on the control root or light-DOM ancestor before executing the script.
 * Documentation and fixtures do not produce or play audio or export musical material.
 */
export type ChordQuality = 'major' | 'minor' | 'diminished' | 'augmented';
/** Note numbers, names and frequencies are parallel arrays. This is a state notification. */
export interface ChordChangeDetail { root: number; quality: ChordQuality; inversion: number; notes: number[]; names: string[]; frequencies: number[]; playing: boolean; }
export type ChordChangeEvent = CustomEvent<ChordChangeDetail>;
declare global {
  interface DocumentEventMap { 'hibiki-chord-change': ChordChangeEvent; }
  interface HTMLElementEventMap { 'hibiki-chord-change': ChordChangeEvent; }
}
