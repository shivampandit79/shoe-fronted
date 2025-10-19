import React, { Suspense } from "react";
import "./Hero3D.css";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, useGLTF } from "@react-three/drei";
import { motion } from "framer-motion";

// Load Shoe .glb model
function ShoeModel() {
    const { scene } = useGLTF("/models/shoe.glb");

    return <primitive object={scene} scale={1.2} />;
}

const Hero3D = () => {
  return (
    <section className="hero3d">
      <motion.div
        className="hero-text"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <h1>Step Into Style</h1>
        <p>Modern Shoes For Every Generation</p>
        <button>Shop Now</button>
      </motion.div>

      <div className="canvas-container">
        <Canvas camera={{ position: [4, 2, 3], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} />
          <Suspense fallback={null}>
            <Stage environment="city" intensity={0.6}>
              <ShoeModel />
            </Stage>
          </Suspense>
          <OrbitControls enableZoom={false} autoRotate />
        </Canvas>
      </div>
    </section>
  );
};

export default Hero3D;
