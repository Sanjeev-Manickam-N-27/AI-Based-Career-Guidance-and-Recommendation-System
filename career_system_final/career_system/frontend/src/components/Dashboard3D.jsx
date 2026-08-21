import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';

const FloatingRings = () => {
    const groupRef = useRef();
    useFrame((state) => {
        groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
        groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.5;
    });

    return (
        <group ref={groupRef}>
            <mesh position={[-4, 2, -5]}>
                <torusGeometry args={[3, 0.05, 16, 100]} />
                <meshBasicMaterial color="#8B5CF6" transparent opacity={0.3} />
            </mesh>
            <mesh position={[4, -2, -8]}>
                <torusGeometry args={[4, 0.05, 16, 100]} />
                <meshBasicMaterial color="#3B82F6" transparent opacity={0.2} />
            </mesh>
        </group>
    );
};

const Dashboard3D = () => {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}>
            <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
                <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
                <FloatingRings />
            </Canvas>
        </div>
    );
};
export default Dashboard3D;
