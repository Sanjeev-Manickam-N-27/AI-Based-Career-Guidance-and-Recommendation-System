import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Stars, MeshDistortMaterial } from '@react-three/drei';

const AbstractBrain = () => {
    const meshRef = useRef();
    
    useFrame((state) => {
        meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
        meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
        meshRef.current.position.y = Math.sin(state.clock.getElapsedTime()) * 0.2;
    });

    return (
        <Sphere ref={meshRef} args={[1.5, 64, 64]} scale={1.2}>
            <MeshDistortMaterial
                color="#8B5CF6"
                attach="material"
                distort={0.4}
                speed={2}
                roughness={0.2}
                metalness={0.8}
                emissive="#3B82F6"
                emissiveIntensity={0.5}
                wireframe={true}
            />
        </Sphere>
    );
};

const OrbitingSphere = ({ radius, speed, color, size }) => {
    const groupRef = useRef();
    
    useFrame((state) => {
        const time = state.clock.getElapsedTime() * speed;
        groupRef.current.position.x = Math.cos(time) * radius;
        groupRef.current.position.z = Math.sin(time) * radius;
        groupRef.current.position.y = Math.sin(time * 2) * (radius * 0.2);
    });

    return (
        <group ref={groupRef}>
            <Sphere args={[size, 32, 32]}>
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} roughness={0.1} />
            </Sphere>
        </group>
    );
};

const Login3DHero = () => {
    return (
        <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, zIndex: 0, pointerEvents: 'none' }}>
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -10, -10]} color="#8B5CF6" intensity={1} />
                
                <AbstractBrain />
                <OrbitingSphere radius={2.5} speed={0.5} color="#3B82F6" size={0.15} />
                <OrbitingSphere radius={3.5} speed={-0.3} color="#8B5CF6" size={0.2} />
                <OrbitingSphere radius={2} speed={0.8} color="#e879f9" size={0.1} />
                
                <Stars radius={50} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
        </div>
    );
};

export default Login3DHero;
