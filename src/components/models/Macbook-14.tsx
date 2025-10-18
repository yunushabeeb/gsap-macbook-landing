import {useEffect, type JSX} from 'react'
import {useGLTF, useTexture} from '@react-three/drei'
import useMacbookStore from "../../store";
import {noChangeParts} from "../../constants/index.js";
import {Color, Object3D, Mesh, SRGBColorSpace, type Object3DEventMap, Material} from 'three'

// React component that renders the 3D MacBook model.
// Props forwarded to the top-level <group> come from react-three-fiber's JSX.IntrinsicElements['group'].
export default function MacbookModel14(props: JSX.IntrinsicElements['group']) {
  // Pull the currently selected color from a Zustand-like store.
  const { color } = useMacbookStore();

  // Load the GLB model. We assert the returned structure to help TypeScript.
  const { nodes, materials, scene } = useGLTF('/models/macbook-14-transformed.glb') as unknown as {
  nodes: Record<string, Mesh>,
  materials: Record<string, Material>,
  scene: Object3D
  };

  // Load a texture for the screen and ensure it's interpreted in sRGB (correct color space for color maps).
  const texture = useTexture('/screen.png');
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;

  useEffect(() => {
  // Traverse the loaded scene and apply the selected color to all mesh materials
  // except those listed in noChangeParts.
  scene.traverse((child: Object3D<Object3DEventMap>) => {
    // ensure the object is a Mesh before accessing mesh-specific props
    if (child instanceof Mesh) {
      // skip parts that should not change color
      if (!noChangeParts.includes(child.name)) {
        // materials can be an array (multi-material) or a single material
        const materials = Array.isArray(child.material) ? child.material : [child.material];
        materials.forEach((mat) => {
          // check material exists and has a color property before assigning
          if (mat && 'color' in mat) {
            // set color when material supports it
            mat.color = new Color(color);
          }
        });
      }
    }
  });
  }, [color, scene]) // re-run when color or scene changes

  return (
  // dispose={null} prevents automatic disposal by drei's GLTF wrapper; keep control of resource lifecycle.
  <group {...props} dispose={null}>
    {/* Each mesh maps to geometry from the loaded GLTF. Rotation aligns model orientation. */}
    <mesh geometry={nodes.Object_10.geometry} material={materials.PaletteMaterial001} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_16.geometry} material={materials.zhGRTuGrQoJflBD} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_20.geometry} material={materials.PaletteMaterial002} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_22.geometry} material={materials.lmWQsEjxpsebDlK} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_30.geometry} material={materials.LtEafgAVRolQqRw} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_32.geometry} material={materials.iyDJFXmHelnMTbD} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_34.geometry} material={materials.eJObPwhgFzvfaoZ} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_38.geometry} material={materials.nDsMUuDKliqGFdU} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_42.geometry} material={materials.CRQixVLpahJzhJc} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_48.geometry} material={materials.YYwBgwvcyZVOOAA} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_54.geometry} material={materials.SLGkCohDDelqXBu} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_58.geometry} material={materials.WnHKXHhScfUbJQi} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_66.geometry} material={materials.fNHiBfcxHUJCahl} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_74.geometry} material={materials.LpqXZqhaGCeSzdu} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_82.geometry} material={materials.gMtYExgrEUqPfln} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_96.geometry} material={materials.PaletteMaterial003} rotation={[Math.PI / 2, 0, 0]} />
    <mesh geometry={nodes.Object_107.geometry} material={materials.JvMFZolVCdpPqjj} rotation={[Math.PI / 2, 0, 0]} />
    {/* Screen mesh: use a basic material with the loaded texture map */}
    <mesh geometry={nodes.Object_123.geometry} rotation={[Math.PI / 2, 0, 0]} >
      <meshBasicMaterial map={texture} />
    </mesh>
    <mesh geometry={nodes.Object_127.geometry} material={materials.ZCDwChwkbBfITSW} rotation={[Math.PI / 2, 0, 0]} />
  </group>
  )
}

// Preload the GLTF so it's ready before the component mounts (improves perceived loading).
useGLTF.preload('/models/macbook-14-transformed.glb')
