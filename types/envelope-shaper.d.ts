/** Type-only declarations for the existing IIFE; no runtime exports.
 * Listen on the control root or light-DOM ancestor before executing the script.
 * Documentation and fixtures do not produce or play audio or export musical material.
 */
/** Attack, decay, release, hold and total are milliseconds; sustain is percent. */
export interface EnvelopeChangeDetail { attack: number; decay: number; sustain: number; release: number; hold: number; total: number; playing: boolean; }
export type EnvelopeChangeEvent = CustomEvent<EnvelopeChangeDetail>;
declare global {
  interface DocumentEventMap { 'hibiki-envelope-change': EnvelopeChangeEvent; }
  interface HTMLElementEventMap { 'hibiki-envelope-change': EnvelopeChangeEvent; }
}
