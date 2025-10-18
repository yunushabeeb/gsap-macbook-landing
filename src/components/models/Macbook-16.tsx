import { useEffect, type JSX } from 'react'
import { useGLTF, useTexture } from '@react-three/drei'
import useMacbookStore from "../../store/index.js";
import { noChangeParts } from "../../constants/index.js";
import { Color, Material, Mesh, Object3D, SRGBColorSpace, type Object3DEventMap } from 'three';

/**
 * MacbookModel16
 * React Three Fiber component that loads a GLTF macbook model and applies
 * a user-selected color to most mesh materials while leaving some parts unchanged.
 *
 * props: forwarded to the root <group> (position/rotation/scale/etc.)
 */
export default function MacbookModel16(props: JSX.IntrinsicElements['group']) {
  // color from global store (e.g. zustand)
  const { color } = useMacbookStore();

  // load gltf model; cast to a known shape for easier typing
  const { nodes, materials, scene } = useGLTF('/models/macbook-16-transformed.glb') as unknown as {
    nodes: Record<string, Mesh>,
    materials: Record<string, Material>,
    scene: Object3D
  };

  // load a simple texture for the laptop screen
  const texture = useTexture('/screen.png');
  // ensure texture is treated as sRGB so colors look correct in PBR materials
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;

  useEffect(() => {
    // Traverse the loaded scene and apply the selected color to all mesh materials
    // except the ones listed in noChangeParts (these should keep their original material).
    // We handle the case where a mesh may have an array of materials.
    scene.traverse((child: Object3D<Object3DEventMap>) => {
      if (child instanceof Mesh) {
        if (!noChangeParts.includes(child.name)) {
          // normalize to an array so we can update multi-material meshes too
          const materials = Array.isArray(child.material) ? child.material : [child.material];
          materials.forEach((mat) => {
            // some material types may not have a color property (e.g. MeshBasicMaterial without color),
            // so guard before assigning. We create a new Color from the store string/number.
            if (mat && 'color' in mat) {
              mat.color = new Color(color);
            }
          });
        }
      }
    });

    // Re-run when color or scene changes.
  }, [color, scene]);

  return (
    // root group for the model; dispose={null} prevents drei from auto-disposing the GLTF scene
    <group {...props} dispose={null}>
      {/* The mesh list below maps geometry nodes to named materials extracted from the GLTF.
          Each mesh is rotated to match the desired orientation (Math.PI / 2 on X). */}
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
      {/* screen mesh: we override the material to use the loaded texture */}
      <mesh geometry={nodes.Object_123.geometry} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial map={texture} />
      </mesh>
      <mesh geometry={nodes.Object_127.geometry} material={materials.ZCDwChwkbBfITSW} rotation={[Math.PI / 2, 0, 0]} />
    </group>
  )
}

// Preload the GLTF so Drei can start fetching it earlier (improves UX)
useGLTF.preload('/models/macbook-16-transformed.glb')
