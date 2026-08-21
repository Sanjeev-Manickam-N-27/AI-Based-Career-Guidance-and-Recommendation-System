import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Ring, Sphere } from '@react-three/drei';

const OrbitScene = () => {
    const groupRef = useRef();

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
            groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
        }
    });

    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} color="#3B82F6" />
            
            <group ref={groupRef}>
                <Sphere args={[0.8, 32, 32]}>
                    <meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={0.6} wireframe />
                </Sphere>
                
                <Ring args={[1.5, 1.55, 64]} rotation={[-Math.PI/2, 0, 0]}>
                    <meshBasicMaterial color="#3B82F6" transparent opacity={0.5} />
                </Ring>

                <group position={[1.5, 0, 0]}>
                    <Sphere args={[0.15, 32, 32]}>
                        <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.8} />
                    </Sphere>
                </group>
            </group>

            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={2} />
        </>
    );
};

const CareerOrbit3D = ({ careerName }) => {
    return (
        <div style={{ width: '100%', height: '250px', position: 'relative', zIndex: 1 }}>
            <Canvas camera={{ position: [0, 2, 5], fov: 45 }}>
                <OrbitScene />
            </Canvas>
        </div>
    );
};

export default CareerOrbit3D;
