// ProductViewer.tsx
// Renders an interactive 3D product viewer with UI controls for color and size.
// Uses react-three-fiber for the 3D canvas and a small store for shared state.

import clsx from "clsx"; // utility for conditional classNames
import { useMediaQuery } from "react-responsive"; // simple media query hook
import useMackbookStore from "../store"; // Zustand (or similar) store for product state
import { Canvas } from "@react-three/fiber"; // react-three-fiber canvas
import StudioLights from "./three/StudioLights"; // pre-configured scene lighting
import ModelSwitcher from "./three/ModelSwitcher"; // component that loads/switches 3D models

export default function ProductViewer() {
  // pull color and scale state and mutators from the store
  const { color, scale, setColor, setScale } = useMackbookStore()

  // detect mobile/smaller screens to tweak model scale/behavior
  const isMobile = useMediaQuery({
    query: '(max-width: 1024px)'
  })

  return (
    // main section wrapper — centers content and defines height/spacing
    <section className="container relative min-h-[93vh] mx-auto px-5 2xl:px-0 mt-40">
      <h2 className="text-white font-semibold text-3xl lg:text-6xl">Take a closer look.</h2>

      {/* Overlay controls (color + size) positioned above the canvas */}
      <div className="absolute z-50 bottom-40 lg:bottom-40 2xl:bottom-52 left-1/2 -translate-x-1/2">
        <div className="flex-center gap-5 mt-5">
          {/* Color picker buttons */}
          <div className="flex-between bg-neutral-800 rounded-full px-6 py-3 gap-4">
            {/* Each circle sets the product color in the store.
                Active color receives a ring indicator. */}
            <div
              onClick={() => setColor('#adb5bd')}
              className={clsx(
                'bg-neutral-300 size-7 rounded-full cursor-pointer',
                color === '#adb5bd' && 'ring-5 size-5 ring-light-100'
              )}
            />
            <div
              onClick={() => setColor('#2e2c2e')}
              className={clsx(
                'bg-neutral-900 size-7 rounded-full cursor-pointer',
                color === '#2e2c2e' && 'ring-5 size-5 ring-light-100'
              )}
            />
          </div>

          {/* Size switcher (scale) — toggles between two predefined scales */}
          <div className="small-medium flex-between bg-neutral-800 rounded-full px-6 py-2.5 gap-2">
            <div
              onClick={() => setScale(0.06)}
              className={clsx(
                'size-8 rounded-full cursor-pointer flex-center',
                scale === 0.06 ? 'bg-white text-black' : 'bg-transparent text-white'
              )}
            >
              <p>14"</p>
            </div>
            <div
              onClick={() => setScale(0.08)}
              className={clsx(
                'size-8 rounded-full cursor-pointer flex-center',
                scale === 0.08 ? 'bg-white text-black' : 'bg-transparent text-white'
              )}
            >
              <p>16"</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3D Canvas: camera configured and lights + model rendered inside */}
      <Canvas
        className="!w-full !h-[80vh] lg:!h-dvh relative z-40"
        camera={{ position: [0, 2, 5], fov: 50, near: 0.1, far: 100 }}
      >
        {/* StudioLights sets up ambient/spot lighting for the model */}
        <StudioLights />

        {/* ModelSwitcher renders the appropriate model and applies scale.
            On mobile, slightly reduce the scale to better fit the viewport. */}
        <ModelSwitcher scale={isMobile ? scale - 0.03 : scale} isMobile={isMobile} />
      </Canvas>
    </section>
  )
}
