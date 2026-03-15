import React, { useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, createPortal, useFrame, useThree } from '@react-three/fiber';
import {
  useFBO,
  MeshTransmissionMaterial,
  Text,
  Center
} from '@react-three/drei';
import { easing } from 'maath';

// --- Inner Scene Content (What gets distorted) ---
const IntroContent = ({ subtitle }: { subtitle: string }) => {
  const { viewport } = useThree();
  const isMobile = viewport.width < 5;

  return (
    <group>
        {/* Background Plane to catch shadows/ensure opacity */}
        <mesh position={[0, 0, -1]}>
            <planeGeometry args={[viewport.width * 2, viewport.height * 2]} />
            <meshBasicMaterial color="#050505" />
        </mesh>

        <Center>
            <group>
                {/* Decorative Line Top */}
                <mesh position={[0, isMobile ? 1.5 : 2.5, 0]}>
                    <planeGeometry args={[0.05, 4]} />
                    <meshBasicMaterial color="#d4af37" transparent opacity={0.5} />
                </mesh>

                {/* NOTE: Main Title Removed to support TextPressure Overlay */}

                {/* Subtitle */}
                <group position={[0, isMobile ? -0.8 : -1.5, 0]}>
                    <Text
                        fontSize={isMobile ? 0.25 : 0.5}
                        font="https://fonts.gstatic.com/s/cormorantgaramond/v16/Co3YmX5slCNuTIY3At4UBFjyYwQS_tM.woff"
                        fontStyle="italic"
                        color="#d4af37"
                        anchorX="center"
                        anchorY="middle"
                        letterSpacing={0.05}
                    >
                        {subtitle}
                    </Text>
                    {/* Decorative Horizontal Lines */}
                    <mesh position={[isMobile ? -1.8 : -3.5, 0, 0]}>
                        <planeGeometry args={[isMobile ? 1 : 2, 0.02]} />
                        <meshBasicMaterial color="#d4af37" transparent opacity={0.4} />
                    </mesh>
                    <mesh position={[isMobile ? 1.8 : 3.5, 0, 0]}>
                        <planeGeometry args={[isMobile ? 1 : 2, 0.02]} />
                        <meshBasicMaterial color="#d4af37" transparent opacity={0.4} />
                    </mesh>
                </group>
            </group>
        </Center>
    </group>
  );
};

// --- The Glass Lens Wrapper ---
const LensWrapper = ({ children }: any) => {
  const ref = useRef<THREE.Mesh>(null);
  const buffer = useFBO();
  const { viewport, camera, gl } = useThree();
  const [scene] = useState(() => new THREE.Scene());

  useFrame((state, delta) => {
    // 1. Move the lens towards the mouse
    const { pointer } = state;
    const x = (pointer.x * viewport.width) / 2.5;
    const y = (pointer.y * viewport.height) / 2.5;
    
    if (ref.current) {
        easing.damp3(ref.current.position, [x, y, 2], 0.2, delta);
        // Add subtle rotation
        ref.current.rotation.x += delta * 0.2;
        ref.current.rotation.y += delta * 0.3;
    }

    // 2. Render the "Scene" (Text) into the Off-screen Buffer
    gl.setRenderTarget(buffer);
    gl.render(scene, camera);
    gl.setRenderTarget(null);
  });

  return (
    <>
      {/* Portal puts the children (IntroContent) into the separate 'scene' state */}
      {createPortal(children, scene)}

      {/* Background Plane: Displays the undistorted buffer behind the lens */}
      <mesh scale={[viewport.width, viewport.height, 1]} position={[0,0,-5]}>
        <planeGeometry />
        <meshBasicMaterial map={buffer.texture} />
      </mesh>

      {/* The Glass Lens Object */}
      <mesh 
        ref={ref} 
        rotation={[0,0,0]}
        scale={viewport.width < 5 ? 0.6 : 1}
      >
        <torusGeometry args={[2, 0.6, 32, 100]} />
        <MeshTransmissionMaterial
          buffer={buffer.texture}
          ior={1.2}
          thickness={3}
          anisotropy={0.2}
          chromaticAberration={0.06}
          roughness={0.0}
          distortion={0.5}
          distortionScale={0.5}
          temporalDistortion={0.1}
          clearcoat={1}
          attenuationDistance={0.5}
          attenuationColor="#ffffff"
          color="#ffffff"
          background={new THREE.Color('#050505')}
        />
      </mesh>
    </>
  );
};

export default function FluidIntro() {
  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
      <Canvas 
        camera={{ position: [0, 0, 15], fov: 35 }} 
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]} 
      >
        <color attach="background" args={['#050505']} />
        
        <ambientLight intensity={1.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={5} color="#d4af37" />
        <pointLight position={[-10, -10, -10]} intensity={5} color="white" />

        <LensWrapper>
            <IntroContent 
                subtitle="Java Full Stack Developer" 
            />
        </LensWrapper>
      </Canvas>
    </div>
  );
}