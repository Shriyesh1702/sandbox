import { RigidBody } from "@react-three/rapier";

export default function Ground({ onDeselect }) {
  return (
    <RigidBody type="fixed">
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        onClick={(e) => {
          onDeselect();

          onGroundClick(e.point);
        }}
      >
        <planeGeometry args={[20, 20]} />

        <meshStandardMaterial color="green" />
      </mesh>
    </RigidBody>
  );
}
