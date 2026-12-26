/** Type-only declarations for the existing IIFE; no runtime exports.
 * Listen on the control root or light-DOM ancestor before executing the script.
 * Documentation and fixtures do not produce or play audio or export musical material.
 */
/** Initial render is silent and does not dispatch; events follow user input. */
export interface BeatChangeDetail { bpm: number; playing: boolean; step: number; patterns: number[][]; activeTracks: string[]; }
export type BeatChangeEvent = CustomEvent<BeatChangeDetail>;
declare global {
  interface DocumentEventMap { 'hibiki-beat-change': BeatChangeEvent; }
  interface HTMLElementEventMap { 'hibiki-beat-change': BeatChangeEvent; }
}
