import { useRef, useState } from "react";
import { RigidBody } from "@react-three/rapier";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function WorldObject({
  id,
  type,
  position,
  color,
  selected,
  onSelect,
  onDeselect,
  setIsDragging,
  rotation,
  scale,
}) {
  const objectRef = useRef();
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -3);
  const target = new THREE.Vector3();

  useFrame((state) => {
    if (!dragging || !objectRef.current) return;

    state.raycaster.ray.intersectPlane(plane, target);

    objectRef.current.setTranslation(
      {
        x: target.x,
        y: target.y,
        z: target.z,
      },
      true,
    );
  });

  function renderGeometry() {
    switch (type) {
      case "sphere":
        return <sphereGeometry args={[0.7, 32, 32]} />;

      case "cylinder":
        return <cylinderGeometry args={[0.7, 0.7, 1.5, 32]} />;

      case "cube":
      default:
        return <boxGeometry args={[1, 1, 1]} />;
    }
  }

  function getCollider() {
    switch (type) {
      case "sphere":
        return "ball";

      case "cylinder":
        return "cuboid";

      case "cube":
      default:
        return "cuboid";
    }
  }

  return (
    <RigidBody
      ref={objectRef}
      position={position}
      restitution={0.8}
      friction={0.2}
      colliders={getCollider()}
    >
      <mesh
        castShadow
        rotation={rotation}
        scale={scale}
        onClick={(e) => {
          e.stopPropagation();
          if (selected) {
            onDeselect();
          } else {
            onSelect(id);
          }
        }}
        onPointerEnter={() => {
          setHovered(true);
        }}
        onPointerLeave={() => {
          setHovered(false);
        }}
        onPointerDown={(e) => {
          e.stopPropagation();

          if (!selected) return;
          setDragging(true);
          setIsDragging(true);
        }}
        onPointerUp={() => {
          setDragging(false);

          setIsDragging(false);
        }}
      >
        {renderGeometry()}

        <meshStandardMaterial
          color={selected ? "yellow" : hovered ? "white" : color}
        />
      </mesh>
    </RigidBody>
  );
}
