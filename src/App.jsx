import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Physics } from "@react-three/rapier";
import WorldObject from "./components/WorldObject";
import Ground from "./components/Ground";
import { createObject } from "./systems/objectFactory";

export default function App() {
  const [objects, setObjects] = useState([]);
  const [selectedObject, setSelectedObject] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  function spawnCube() {
    const x = (Math.random() - 0.5) * 8;
    const z = (Math.random() - 0.5) * 8;
    const cube = createObject("cube", [x, 10, z]);

    setObjects((prev) => [...prev, cube]);
  }

  function spawnSphere() {
    const x = (Math.random() - 0.5) * 8;
    const z = (Math.random() - 0.5) * 8;
    const sphere = createObject("sphere", [x, 10, z]);

    setObjects((prev) => [...prev, sphere]);
  }

  function spawnCylinder() {
    const x = (Math.random() - 0.5) * 8;
    const z = (Math.random() - 0.5) * 8;
    const cylinder = createObject("cylinder", [x, 10, z]);

    setObjects((prev) => [...prev, cylinder]);
  }

  function buildTower() {
    const x = (Math.random() - 0.5) * 8;
    const z = (Math.random() - 0.5) * 8;

    let tower = [];

    for (let i = 0; i < 10; i++) {
      tower.push(createObject("cube", [x, i + 1, z]));
    }

    setObjects((prev) => [...prev, ...tower]);
  }

  const selectedObjectData = objects.find(
    (object) => object.id === selectedObject,
  );

  function updateObject(id, updates) {
    setObjects((prev) =>
      prev.map((object) => {
        if (object.id !== id) return object;

        return {
          ...object,
          ...updates,
        };
      }),
    );
  }

  function deleteSelectedObject(id) {
    if (!selectedObject) return;

    setObjects((prev) => prev.filter((object) => object.id !== selectedObject));

    setSelectedObject(null);
  }

  return (
    <>
      <button
        onClick={spawnCube}
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          zIndex: 100,
          padding: "10px 20px",
        }}
      >
        Spawn Cube
      </button>

      <button
        onClick={spawnSphere}
        style={{
          position: "absolute",
          top: 80,
          left: 20,
          zIndex: 100,
          padding: "10px 20px",
        }}
      >
        Spawn Sphere
      </button>

      <button
        onClick={spawnCylinder}
        style={{
          position: "absolute",
          top: 140,
          left: 20,
          zIndex: 100,
          padding: "10px 20px",
        }}
      >
        Spawn Cylinder
      </button>

      <button
        onClick={buildTower}
        style={{
          position: "absolute",
          top: 200,
          left: 20,
          zIndex: 100,
          padding: "10px 20px",
        }}
      >
        Build Tower
      </button>

      {selectedObjectData && (
        <div
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            width: 150,
            background: "white",
            padding: 5,
            borderRadius: 10,
            zIndex: 100,
            boxShadow: "0px 0px 10px rgba(0,0,0,0.2)",
            display: "flex",
            flexDirection: "column",
            gap: 8,
            fontSize: 12,
          }}
        >
          <h2>Inspector</h2>

          <div>
            <strong>Type:</strong> {selectedObjectData.type}
          </div>

          <div>
            <strong>ID:</strong> {selectedObjectData.id}
          </div>

          <div>
            <p>Scale X</p>

            <input
              type="range"
              min="0.5"
              max="5"
              step="0.1"
              value={selectedObjectData.scale[0]}
              onChange={(e) => {
                updateObject(selectedObjectData.id, {
                  scale: [
                    Number(e.target.value),

                    selectedObjectData.scale[1],

                    selectedObjectData.scale[2],
                  ],
                });
              }}
            />
          </div>
          <div>
            <p>Scale Y</p>

            <input
              type="range"
              min="0.5"
              max="5"
              step="0.1"
              value={selectedObjectData.scale[1]}
              onChange={(e) => {
                updateObject(selectedObjectData.id, {
                  scale: [
                    selectedObjectData.scale[0],

                    Number(e.target.value),

                    selectedObjectData.scale[2],
                  ],
                });
              }}
            />
          </div>
          <div>
            <p>Scale Z</p>

            <input
              type="range"
              min="0.5"
              max="5"
              step="0.1"
              value={selectedObjectData.scale[2]}
              onChange={(e) => {
                updateObject(selectedObjectData.id, {
                  scale: [
                    selectedObjectData.scale[0],

                    selectedObjectData.scale[1],

                    Number(e.target.value),
                  ],
                });
              }}
            />
          </div>

          <div>
            <p>Rotation X</p>

            <input
              type="range"
              min="0"
              max={Math.PI * 2}
              step="0.1"
              value={selectedObjectData.rotation[0]}
              onChange={(e) => {
                updateObject(selectedObjectData.id, {
                  rotation: [
                    Number(e.target.value),
                    selectedObjectData.rotation[1],
                    selectedObjectData.rotation[2],
                  ],
                });
              }}
            />
          </div>
          <div>
            <p>Rotation Y</p>

            <input
              type="range"
              min="0"
              max={Math.PI * 2}
              step="0.1"
              value={selectedObjectData.rotation[1]}
              onChange={(e) => {
                updateObject(selectedObjectData.id, {
                  rotation: [
                    selectedObjectData.rotation[0],

                    Number(e.target.value),

                    selectedObjectData.rotation[2],
                  ],
                });
              }}
            />
          </div>
          <div>
            <p>Rotation Z</p>

            <input
              type="range"
              min="0"
              max={Math.PI * 2}
              step="0.1"
              value={selectedObjectData.rotation[2]}
              onChange={(e) => {
                updateObject(selectedObjectData.id, {
                  rotation: [
                    selectedObjectData.rotation[0],
                    selectedObjectData.rotation[1],
                    Number(e.target.value),
                  ],
                });
              }}
            />
          </div>

          <div>
            <p>Color</p>

            <input
              type="color"
              value={selectedObjectData.color}
              onChange={(e) => {
                updateObject(selectedObjectData.id, {
                  color: e.target.value,
                });
              }}
            />
          </div>
          <button
            onClick={deleteSelectedObject}
            style={{
              marginTop: 10,
              padding: "8px",
              cursor: "pointer",
            }}
          >
            Delete Object
          </button>
        </div>
      )}

      <Canvas
        shadows
        camera={{
          position: [8, 8, 8],
          fov: 90,
        }}
      >
        <ambientLight intensity={0.5} />

        <directionalLight position={[5, 5, 5]} intensity={2} castShadow />

        <Physics>
          {objects.map((object) => (
            <WorldObject
              key={object.id}
              id={object.id}
              type={object.type}
              position={object.position}
              color={object.color}
              selected={selectedObject === object.id}
              onSelect={setSelectedObject}
              onDeselect={() => setSelectedObject(null)}
              setIsDragging={setIsDragging}
              rotation={object.rotation}
              scale={object.scale}
            />
          ))}

          <Ground onDeselect={() => setSelectedObject(null)} />
        </Physics>

        <OrbitControls enabled={!isDragging} />
      </Canvas>
    </>
  );
}
