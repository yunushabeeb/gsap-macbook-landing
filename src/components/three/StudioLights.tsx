import { Environment, Lightformer } from "@react-three/drei";

/**
 * StudioLights
 * Sets up an HDR-like environment and several spot lights for a studio lighting setup.
 */
const StudioLights = () => {
    return (
        <group name="lights">
            {/* Environment provides an offscreen light "map" for realistic ambient lighting.
                resolution controls the render target size for the environment (higher = sharper). */}
            <Environment resolution={256}>
                <group>
                    {/* Lightformer is a helper that contributes to the Environment as a light source.
                        - form: shape of the light ("rect" for rectangular soft light)
                        - intensity: brightness (arbitrary units for the environment)
                        - position: world position [x, y, z]
                        - scale: size multiplier of the form
                        - rotation-y: rotate the form around the Y axis */}
                    <Lightformer
                        form="rect"
                        intensity={10}
                        position={[-10, 5, -5]}
                        scale={10}
                        rotation-y={Math.PI / 2}
                    />
                    <Lightformer
                        form="rect"
                        intensity={10}
                        position={[10, 0, 1]}
                        scale={10}
                        rotation-y={Math.PI / 2}
                    />
                </group>
            </Environment>

            {/* Additional spot lights to shape shadows/highlights.
                - position: [x, y, z] in world units
                - angle: cone angle in radians (smaller = tighter beam)
                - decay: light attenuation over distance (0 = no decay, 2 = physically correct)
                - intensity: brightness (scaled here using Math.PI for convenient tuning) */}
            <spotLight
                position={[-2, 10, 5]}
                angle={0.15}
                decay={0}
                intensity={Math.PI * 0.2}
            />
            <spotLight
                position={[0, -25, 10]}
                angle={0.15}
                decay={0}
                intensity={Math.PI * 0.2}
            />
            <spotLight
                position={[0, 15, 5]}
                angle={0.15}
                decay={0.1}
                intensity={Math.PI * 1}
            />
        </group>
    );
};
export default StudioLights;
