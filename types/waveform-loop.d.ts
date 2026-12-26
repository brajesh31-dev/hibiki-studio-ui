/** Type-only declarations for the existing IIFE; no runtime exports.
 * Listen on the control root or light-DOM ancestor before executing the script.
 * Documentation and fixtures do not produce or play audio or export musical material.
 */
/** Selection boundaries and duration are milliseconds; sampleRate is Hz. */
export interface LoopChangeDetail { startMs: number; endMs: number; durationMs: number; playing: boolean; sampleRate: number; }
export type LoopChangeEvent = CustomEvent<LoopChangeDetail>;
declare global {
  interface DocumentEventMap { 'hibiki-loop-change': LoopChangeEvent; }
  interface HTMLElementEventMap { 'hibiki-loop-change': LoopChangeEvent; }
}
