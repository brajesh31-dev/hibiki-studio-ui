/** Type-only declarations for the existing IIFE; no runtime exports.
 * Listen on the control root or light-DOM ancestor before executing the script.
 * Documentation and fixtures do not produce or play audio or export musical material.
 */
export interface MixerChannel { name: string; note: string; frequency: number; type: OscillatorType; gain: number; pan: number; mute: boolean; effectiveGain: number; }
/** Gain is 0–100 and pan is -100–100. Fixtures never create an audio context. */
export interface MixerChangeDetail { playing: boolean; channels: MixerChannel[]; }
export type MixerChangeEvent = CustomEvent<MixerChangeDetail>;
declare global {
  interface DocumentEventMap { 'hibiki-mixer-change': MixerChangeEvent; }
  interface HTMLElementEventMap { 'hibiki-mixer-change': MixerChangeEvent; }
}
