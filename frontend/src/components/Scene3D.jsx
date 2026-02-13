
import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

const ParticleSystem = () => {
    const count = 2000;
    const mesh = useRef();

    const particles = useMemo(() => {
        const temp = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            // Spread particles
            const x = (Math.random() - 0.5) * 15;
            const y = (Math.random() - 0.5) * 15;
            const z = (Math.random() - 0.5) * 15;
            temp[i * 3] = x;
            temp[i * 3 + 1] = y;
            temp[i * 3 + 2] = z;
        }
        return temp;
    }, []);

    useFrame((state, delta) => {
        if (mesh.current) {
            mesh.current.rotation.y += delta * 0.03;
            mesh.current.rotation.x += delta * 0.01;
        }
    });

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particles.length / 3}
                    array={particles}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.03}
                color="#64748b"
                sizeAttenuation
                transparent
                opacity={0.4}
                depthWrite={false}
            />
        </points>
    );
};

const Scene3D = () => {
    return (
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-slate-50 to-slate-100">
            <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
                <ParticleSystem />
                <ambientLight intensity={0.8} />
            </Canvas>
        </div>
    );
};

export default Scene3D;
