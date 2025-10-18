import {create} from 'zustand';
import type { MackbookStoreType } from '../types';

/**
 * Zustand store for the MacBook landing page.
 * Holds simple UI/model state (color, scale, texture) and updater actions.
 */

const useMackbookStore = create<MackbookStoreType>((set) => ({
  // Current color used on the model (hex string)
  color: '#2e2c2e',
  // Action to update the color
  setColor: (color) => set({color}),

  // Scale of the model (number)
  scale: 0.08,
  // Action to update the scale
  setScale: (scale) => set({scale}),

  // Path to the current texture/video being used on the model
  texture: '/videos/feature-1.mp4',
  // Action to update the texture path
  setTexture: (texture) => set({texture}),

  // Reset all values to their defaults
  // NOTE: `scale` is initialized as a number above, but here it's reset to a string.
  // If this is unintended, change '0.08' to the number 0.08 to keep types consistent.
  reset: () => set({
    color: '#2e2c2e',
    scale: 0.08,
    texture: '/videos/feature-1.mp4'
  })
}))


export default useMackbookStore;