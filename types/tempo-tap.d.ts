/** Type-only declarations for the existing IIFE; no runtime exports.
 * Listen on the control root or light-DOM ancestor before executing the script.
 * Documentation and fixtures do not produce or play audio or export musical material.
 */
/** Tap intervals are measured milliseconds. Initial render does not dispatch. */
export interface TempoChangeDetail { bpm: number; running: boolean; beat: number; intervals: number[]; }
export type TempoChangeEvent = CustomEvent<TempoChangeDetail>;
declare global {
  interface DocumentEventMap { 'hibiki-tempo-change': TempoChangeEvent; }
  interface HTMLElementEventMap { 'hibiki-tempo-change': TempoChangeEvent; }
}
