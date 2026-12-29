"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { Group } from "three";
function Sculpture({ variant }: { variant: number }) {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y =
        Math.sin(clock.elapsedTime * 0.16) * 0.12 - 0.4 + (variant % 4) * 0.06;
      group.current.position.y = Math.sin(clock.elapsedTime * 0.5) * 0.035;
    }
  });
  const gold = "#b6a078";
  const theme = variant <= 11 ? variant : ((variant - 12) % 10) + 1;
  if (theme > 0)
    return (
      <group ref={group} rotation={[0.08, -0.4, 0]}>
        <mesh position={[0, -1.45, 0]}>
          <cylinderGeometry args={[1.65, 1.8, 0.18, 48]} />
          <meshStandardMaterial
            color="#8e826b"
            metalness={0.3}
            roughness={0.6}
          />
        </mesh>
        {theme === 1 && (
          <group>
            {[-1, 1].map((x) => (
              <mesh key={x} position={[x, -0.3, 0]}>
                <boxGeometry args={[0.4, 2.1, 0.65]} />
                <meshStandardMaterial color="#cfc4ae" roughness={0.6} />
              </mesh>
            ))}
            <mesh position={[0, 0.75, 0]}>
              <torusGeometry args={[1, 0.2, 4, 40, Math.PI]} />
              <meshStandardMaterial
                color={gold}
                metalness={0.35}
                roughness={0.45}
              />
            </mesh>
          </group>
        )}
        {theme === 2 && (
          <group>
            {[-0.95, 0, 0.95].map((x, i) => (
              <mesh key={x} position={[x, -0.2 + i * 0.22, 0]}>
                <boxGeometry args={[0.56, 2.3 + i * 0.44, 0.7]} />
                <meshStandardMaterial
                  color={i === 1 ? gold : "#cfc4ae"}
                  metalness={0.3}
                  roughness={0.45}
                />
              </mesh>
            ))}
          </group>
        )}
        {theme === 3 && (
          <group>
            <mesh position={[0, -0.05, 0]}>
              <cylinderGeometry args={[0.08, 0.13, 2.7, 20]} />
              <meshStandardMaterial
                color={gold}
                metalness={0.65}
                roughness={0.3}
              />
            </mesh>
            <mesh position={[0, 1, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.055, 0.055, 2.65, 16]} />
              <meshStandardMaterial
                color={gold}
                metalness={0.65}
                roughness={0.3}
              />
            </mesh>
            {[-1.05, 1.05].map((x) => (
              <group key={x} position={[x, 0.65, 0]}>
                <mesh>
                  <cylinderGeometry args={[0.015, 0.015, 0.7, 8]} />
                  <meshStandardMaterial color={gold} />
                </mesh>
                <mesh position={[0, -0.36, 0]}>
                  <sphereGeometry
                    args={[
                      0.55,
                      24,
                      12,
                      0,
                      Math.PI * 2,
                      Math.PI / 2,
                      Math.PI / 2,
                    ]}
                  />
                  <meshStandardMaterial
                    color="#c8b590"
                    metalness={0.7}
                    roughness={0.3}
                    side={2}
                  />
                </mesh>
              </group>
            ))}
          </group>
        )}
        {theme === 4 && (
          <group>
            {[-0.8, 0, 0.8].map((x, i) => (
              <mesh
                key={x}
                position={[x, 0, 0]}
                rotation={[0.1, 0.25, (i - 1) * 0.12]}
              >
                <boxGeometry args={[0.55, 2.5, 1.25]} />
                <meshStandardMaterial
                  color={i === 1 ? gold : "#cdc3b0"}
                  metalness={0.2}
                  roughness={0.55}
                />
              </mesh>
            ))}
          </group>
        )}
        {theme === 5 && (
          <group position={[0, 0.1, 0]}>
            {[0, 1, 2].map((i) => (
              <mesh
                key={i}
                rotation={[Math.PI / 2 + i * 0.6, i * 0.65, i * 0.25]}
              >
                <torusGeometry args={[1.15, 0.055 + i * 0.02, 10, 64]} />
                <meshStandardMaterial
                  color={i === 1 ? "#d3c6ae" : gold}
                  metalness={0.6}
                  roughness={0.35}
                />
              </mesh>
            ))}
            <mesh>
              <icosahedronGeometry args={[0.5, 0]} />
              <meshStandardMaterial
                color="#d3c6ae"
                metalness={0.35}
                roughness={0.4}
              />
            </mesh>
          </group>
        )}
        {theme === 6 && (
          <group>
            {[0, 1, 2, 3, 4].map((i) => (
              <mesh key={i} position={[0, -1.15 + i * 0.43, -0.75 + i * 0.37]}>
                <boxGeometry args={[2.4, 0.4, 1.7 - i * 0.22]} />
                <meshStandardMaterial
                  color={i === 4 ? gold : "#cfc4ae"}
                  metalness={0.25}
                  roughness={0.5}
                />
              </mesh>
            ))}
          </group>
        )}
        {theme === 7 && (
          <group rotation={[0.55, 0.1, 0]}>
            <mesh>
              <torusGeometry args={[1.2, 0.09, 12, 64]} />
              <meshStandardMaterial
                color={gold}
                metalness={0.6}
                roughness={0.3}
              />
            </mesh>
            {[0, 1, 2, 3].map((i) => (
              <mesh
                key={i}
                rotation={[0, 0, (i * Math.PI) / 2]}
                position={[
                  Math.sin((i * Math.PI) / 2) * 0.8,
                  Math.cos((i * Math.PI) / 2) * 0.8,
                  0,
                ]}
              >
                <coneGeometry args={[0.13, 0.45, 4]} />
                <meshStandardMaterial
                  color="#d8ccb8"
                  metalness={0.3}
                  roughness={0.5}
                />
              </mesh>
            ))}
            <mesh rotation={[0, 0, -0.4]}>
              <octahedronGeometry args={[0.7, 0]} />
              <meshStandardMaterial
                color="#c8b590"
                metalness={0.45}
                roughness={0.35}
              />
            </mesh>
          </group>
        )}
        {theme === 8 && (
          <group rotation={[0.1, -0.15, -0.12]}>
            {[0, 1, 2].map((i) => (
              <mesh key={i} position={[i * 0.18, i * 0.1, i * 0.17]}>
                <boxGeometry args={[1.7, 2.3, 0.1]} />
                <meshStandardMaterial
                  color={i === 2 ? "#d8ccb8" : gold}
                  roughness={0.55}
                  metalness={0.15}
                />
              </mesh>
            ))}
          </group>
        )}
        {theme === 9 && (
          <group>
            <mesh position={[0, 0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[1.2, 1.2, 2.5, 3]} />
              <meshStandardMaterial
                color="#d1c5ae"
                metalness={0.2}
                roughness={0.55}
              />
            </mesh>
            <mesh position={[0, -0.5, 0]}>
              <boxGeometry args={[1.6, 1.65, 1.2]} />
              <meshStandardMaterial
                color={gold}
                metalness={0.25}
                roughness={0.5}
              />
            </mesh>
          </group>
        )}
        {theme === 10 && (
          <group>
            <mesh rotation={[0, 0, Math.PI]} scale={[1, 1.3, 0.25]}>
              <dodecahedronGeometry args={[1.1, 0]} />
              <meshStandardMaterial
                color={gold}
                metalness={0.6}
                roughness={0.35}
              />
            </mesh>
            <mesh position={[0, 0, 0.45]}>
              <torusGeometry args={[0.4, 0.06, 10, 40]} />
              <meshStandardMaterial
                color="#e1d6c1"
                metalness={0.4}
                roughness={0.45}
              />
            </mesh>
          </group>
        )}
        {theme === 11 && (
          <group>
            {[0, 1, 2].map((i) => (
              <mesh
                key={i}
                rotation={[0, i * 0.45, i * 0.1]}
                scale={[1 - i * 0.2, 1 - i * 0.2, 1 - i * 0.2]}
              >
                <boxGeometry args={[2.3, 2.3, 0.3]} />
                <meshStandardMaterial
                  color={i === 1 ? "#d8ccb8" : gold}
                  wireframe
                  metalness={0.3}
                />
              </mesh>
            ))}
          </group>
        )}
      </group>
    );
  return (
    <group ref={group} rotation={[0.08, -0.4, 0]}>
      <mesh position={[0, -1.5, 0]}>
        <boxGeometry args={[3.4, 0.18, 1.9]} />
        <meshStandardMaterial color="#a29b8a" roughness={0.75} />
      </mesh>
      <mesh position={[0, -1.35, 0]}>
        <boxGeometry args={[3.05, 0.15, 1.65]} />
        <meshStandardMaterial color="#d2c8b4" roughness={0.6} />
      </mesh>
      {[-1.12, 0, 1.12].map((x, i) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, -1.15, 0]}>
            <boxGeometry args={[0.65, 0.22, 0.72]} />
            <meshStandardMaterial color="#d7cbb5" />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.22, 0.29, 2.2, 24]} />
            <meshStandardMaterial
              color={i === variant % 3 ? gold : "#cfc4ae"}
              metalness={0.25}
              roughness={0.5}
            />
          </mesh>
          {Array.from({ length: 10 }, (_, j) => (
            <mesh
              key={j}
              position={[
                Math.cos((j * Math.PI) / 5) * 0.241,
                0,
                Math.sin((j * Math.PI) / 5) * 0.241,
              ]}
            >
              <cylinderGeometry args={[0.022, 0.022, 2.1, 5]} />
              <meshStandardMaterial color="#b4a78c" />
            </mesh>
          ))}
          <mesh position={[0, 1.12, 0]}>
            <boxGeometry args={[0.67, 0.21, 0.72]} />
            <meshStandardMaterial color="#d7cbb5" />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 1.4, 0]}>
        <boxGeometry args={[3.35, 0.35, 0.9]} />
        <meshStandardMaterial color="#c9bba2" roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.76, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.48, 0.48, 3.5, 3]} />
        <meshStandardMaterial color="#d8ccb8" roughness={0.6} />
      </mesh>
      {variant > 0 && (
        <mesh position={[0, 0, -0.5]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[1.6, 0.018, 6, 72]} />
          <meshStandardMaterial color={gold} metalness={0.6} roughness={0.3} />
        </mesh>
      )}
    </group>
  );
}
function Ready({ onReady }: { onReady: (ready: boolean) => void }) {
  useEffect(() => {
    onReady(true);
    return () => onReady(false);
  }, [onReady]);
  return null;
}
export default function Scene({
  variant = 0,
  onReady,
}: {
  variant?: number;
  onReady: (ready: boolean) => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [5, 3, 7.5], fov: 37 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <Ready onReady={onReady} />
      <ambientLight intensity={1.6} />
      <directionalLight position={[3, 6, 5]} intensity={3} color="#fff0cf" />
      <directionalLight position={[-4, 0, -2]} intensity={1} color="#b9c5dc" />
      <Sculpture variant={variant} />
    </Canvas>
  );
}
