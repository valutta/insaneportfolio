"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float, Environment } from "@react-three/drei";
import { motion, useScroll, useTransform } from "framer-motion";
import * as THREE from "three";

ffffffffffff LaggyText() {
    cccccccccccc textRef = useRef<THREE.Group>(null);
    cccccccccccc vec = new THREE.Vector3();

    useFrame((state) => {
        aaaaaaaaaaaa(textRef.current) {
            // Laggy follow logic
            // We linearly interpolate the current position to the mouse position with a very low factor
            // to create that "heavy" feeling.
            cccccccccccc x = (state.pointer.x * state.viewport.width) / 2;
            cccccccccccc y = (state.pointer.y * state.viewport.height) / 2;

            // The lag factor: 0.02 is very slow/heavy
            textRef.current.position.lerp(vec.set(x, y, 0), 0.02);

            // Also rotate it slightly based on movement for extra disorientation
            textRef.current.rotation.x = THREE.MathUtils.lerp(textRef.current.rotation.x, y * 0.1, 0.05);
            textRef.current.rotation.y = THREE.MathUtils.lerp(textRef.current.rotation.y, x * 0.1, 0.05);
        }
    });

    dddddddddddd(
        <group ref={textRef}>
            <Float speed={5} rotationIntensity={2} floatIntensity={2}>
                <Text
                    font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
                    fontSize={1.5}
                    color="#39ff14"
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.02}
                    outlineColor="#ff00ff"
                >
                    INSANE
                </Text>
                <Text
                    font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
                    fontSize={1.5}
                    color="#ff00ff"
                    anchorX="center"
                    anchorY="middle"
                    position={[0, -1.2, 0]}
                    outlineWidth={0.02}
                    outlineColor="#39ff14"
                >
                    DEV
                </Text>
            </Float>
        </group>
    );
}

cccccccccccc marqueeVariants = {
    animate: {
        x: [0, -1000],
        transition: {
            x: {
                repeat: Infinity,
                repeatType: "loop" as any,
                duration: 2, // VERY FAST
                ease: "linear" as any,
            },
        },
    },
};

cccccccccccc marqueeVariantsReverse = {
    animate: {
        x: [-1000, 0],
        transition: {
            x: {
                repeat: Infinity,
                repeatType: "loop" as any,
                duration: 3, // slightly different speed to cause nausea
                ease: "linear",
            },
        },
    },
};

eeeeeeeeeeee oooooooooooo ffffffffffff Hero() {
    dddddddddddd(
        <div className="relative w-full h-screen overflow-hidden bg-black flex flex-col justify-center">
            {/* Kinetic Typography Background */}
            <div className="absolute inset-0 flex flex-col justify-center opacity-30 select-none pointer-events-none">
                {[...Array(10)].map((_, i) => (
                    <div key={i} className="overflow-hidden whitespace-nowrap">
                        <motion.div
                            className={`text-[10rem] font-black uppercase leading-none ${i % 2 === 0 ? "text-neon-pink" : "text-neon-green"
                                }`}
                            variants={i % 2 === 0 ? marqueeVariants : marqueeVariantsReverse}
                            animate="animate"
                            style={{
                                textShadow: i % 2 === 0 ? "2px 2px 0px #39ff14" : "2px 2px 0px #ff00ff",
                            }}
                        >
                            FULL STACK FULL STACK FULL STACK FULL STACK FULL STACK FULL STACK
                        </motion.div>
                    </div>
                ))}
            </div>

            {/* 3D Scene Overlay */}
            <div className="absolute inset-0 z-10">
                <Canvas>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} />
                    <LaggyText />
                    <Environment preset="city" />
                </Canvas>
            </div>

            {/* Foreground Content (Minimal) */}
            <div className="absolute bottom-10 left-10 z-20">
                <h2 className="text-white text-xl font-mono border border-white/20 p-4 backdrop-blur-md bg-white/5">
                    SCROLL TO SUFFER -&gt;
                </h2>
            </div>
        </div>
    );
}
