/** Type-only declarations for the existing IIFE; no runtime exports.
 * Listen on the control root or light-DOM ancestor before executing the script.
 * Documentation and fixtures do not produce or play audio or export musical material.
 */
/** The parallel arrays contain source MIDI values and shifted values. */
export interface TransposeChangeDetail { source: number[]; semitones: number; transposed: number[]; playing: 'source' | 'shifted' | null; step: number; }
export type TransposeChangeEvent = CustomEvent<TransposeChangeDetail>;
declare global {
  interface DocumentEventMap { 'hibiki-transpose-change': TransposeChangeEvent; }
  interface HTMLElementEventMap { 'hibiki-transpose-change': TransposeChangeEvent; }
}
