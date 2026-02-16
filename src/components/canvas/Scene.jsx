import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Preload, Float, Stars } from '@react-three/drei';
import * as random from 'maath/random';

const ParticleField = (props) => {
    const ref = useRef();

    // Create 2000 random points in a sphere
    const sphere = useMemo(() => random.inSphere(new Float32Array(2000 * 3), { radius: 1.5 }), []);

    useFrame((state, delta) => {
        // Rotate the particle field
        ref.current.rotation.x -= delta / 10;
        ref.current.rotation.y -= delta / 15;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#915eff" // Neon Violet
                    size={0.005} // Smaller, finer particles
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
};

// A central "core" object that glows
const CoreObject = () => {
    const meshRef = useRef();

    useFrame((state, delta) => {
        meshRef.current.rotation.y += delta * 0.5;
        meshRef.current.rotation.x += delta * 0.2;
    })

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <mesh ref={meshRef}>
                <dodecahedronGeometry args={[0.5, 0]} />
                <meshStandardMaterial
                    color="#00cea8"
                    emissive="#00cea8"
                    emissiveIntensity={2}
                    wireframe
                    wireframeLinewidth={2}
                />
            </mesh>
        </Float>
    )
}

const Scene = () => {
    return (
        <div className='w-full h-auto absolute inset-0 z-[-1]'>
            <Canvas camera={{ position: [0, 0, 1] }}>
                <fog attach="fog" args={['#050816', 0, 4]} /> {/* Deep space fog */}

                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={2} color="#915eff" />

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <ParticleField />
                <CoreObject />

                <Preload all />
            </Canvas>
        </div>
    );
};

export default Scene;
