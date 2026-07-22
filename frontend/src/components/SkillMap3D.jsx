import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Line, Text } from '@react-three/drei';
import * as THREE from 'three';

const SkillNode = ({ position, label, strength, color }) => {
    const meshRef = useRef();
    const [hovered, setHovered] = useState(false);
    const size = Math.max(0.3, strength * 0.008); // size based on strength

    useFrame((state) => {
        meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.1;
    });

    return (
        <group position={position} ref={meshRef}>
            <Sphere 
                args={[size, 32, 32]} 
                onPointerOver={() => setHovered(true)} 
                onPointerOut={() => setHovered(false)}
            >
                <meshStandardMaterial 
                    color={color} 
                    emissive={color} 
                    emissiveIntensity={hovered ? 0.8 : 0.4} 
                    roughness={0.2} 
                />
            </Sphere>
            {hovered && (
                <Text position={[0, size + 0.3, 0]} fontSize={0.25} color="white" anchorX="center" anchorY="middle">
                    {`${label} (${strength}%)`}
                </Text>
            )}
        </group>
    );
};

const SkillMap3D = ({ skillsData }) => {
    const nodes = useMemo(() => {
        return skillsData.map((skill, index) => {
            const angle = (index / skillsData.length) * Math.PI * 2;
            const radius = 2.5;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            const color = new THREE.Color().setHSL(index / skillsData.length, 0.8, 0.6).getStyle();
            return { ...skill, position: [x, 0, z], color };
        });
    }, [skillsData]);

    return (
        <div style={{ width: '100%', height: '400px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', marginTop: '2rem' }}>
            <Canvas camera={{ position: [0, 4, 6], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                
                <group position={[0, -0.5, 0]}>
                    <Sphere args={[0.5, 32, 32]}>
                        <meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={0.5} />
                    </Sphere>
                    <Text position={[0, 0.8, 0]} fontSize={0.3} color="white" anchorX="center" anchorY="middle">
                        Core Profile
                    </Text>

                    {nodes.map((node, i) => (
                        <React.Fragment key={i}>
                            <Line 
                                points={[[0, 0, 0], node.position]} 
                                color={node.color} 
                                lineWidth={2} 
                                transparent 
                                opacity={0.3} 
                            />
                            <SkillNode {...node} />
                        </React.Fragment>
                    ))}
                </group>

                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
            </Canvas>
        </div>
    );
};

export default SkillMap3D;
