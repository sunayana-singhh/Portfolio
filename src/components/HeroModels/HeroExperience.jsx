import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useMediaQuery } from 'react-responsive'
import { Room } from "./Room";
import { Suspense } from 'react';


const HeroExperience = () => {
    const isTablet = useMediaQuery({ query: '(max-width: 1024px)' })
    const isMobile = useMediaQuery({ query: '(max-width: 768px)' })

    return (
        <div className="w-full h-full xl:min-h-[60vh] min-h-[50vh]">
            <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
                <ambientLight intensity={0.5} color="#ffffff" />
                <directionalLight position={[5, 5, 5]} intensity={2} />

                <OrbitControls
                    enablePan={false}
                    enableZoom={!isTablet}
                    maxDistance={20}
                    minDistance={5}
                    minPolarAngle={Math.PI / 5}
                    maxPolarAngle={Math.PI / 2}
                />
                
                <Suspense fallback={null}>
                    <group
                        scale={isMobile ? 0.8 : isTablet ? 0.9 : 1.0}
                        position={[0, isMobile ? -1 : -2, 0]}
                        rotation={[0, -Math.PI / 4, 0]}
                    >
                        <Room />
                    </group>
                </Suspense>
            </Canvas>
        </div>
    )
}

export default HeroExperience

