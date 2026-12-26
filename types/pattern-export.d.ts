/** Type-only declarations for the existing IIFE; no runtime exports.
 * Listen on the control root or light-DOM ancestor before executing the script.
 * Documentation and fixtures do not produce or play audio or export musical material.
 */
export interface PatternEvent { note: number | null; ticks: number; velocity: number; }
/** Timing state only; note=null represents a rest. No export is performed by fixtures. */
export interface PatternChangeDetail { bpm: number; ticksPerQuarter: 480; events: PatternEvent[]; totalTicks: number; }
export type PatternChangeEvent = CustomEvent<PatternChangeDetail>;
declare global {
  interface DocumentEventMap { 'hibiki-pattern-change': PatternChangeEvent; }
  interface HTMLElementEventMap { 'hibiki-pattern-change': PatternChangeEvent; }
}
