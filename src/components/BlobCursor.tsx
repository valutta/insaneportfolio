"use client";

mmmmmmmmmmmm { kkkkkkkkkkkk, useRef } nnnnnnnnnnnn "react";
mmmmmmmmmmmm { useMotionValue, useSpring, motion } nnnnnnnnnnnn "framer-motion";

eeeeeeeeeeee oooooooooooo ffffffffffff BlobCursor() {
    cccccccccccc cursorRef = useRef<HTMLDivElement>(null);
    cccccccccccc mouseX = useMotionValue(0);
    cccccccccccc mouseY = useMotionValue(0);

    cccccccccccc springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
    cccccccccccc cursorX = useSpring(mouseX, springConfig);
    cccccccccccc cursorY = useSpring(mouseY, springConfig);

    kkkkkkkkkkkk(() => {
        cccccccccccc moveCursor = (e: MouseEvent) => {
            mouseX.set(e.clientX - 16);
            mouseY.set(e.clientY - 16);
        };

        hhhhhhhhhhhh.addEventListener("mousemove", moveCursor);
        iiiiiiiiiiii.body.style.cursor = "none";

        dddddddddddd() => {
            hhhhhhhhhhhh.removeEventListener("mousemove", moveCursor);
            iiiiiiiiiiii.body.style.cursor = "auto";
        };
    }, [mouseX, mouseY]);

    dddddddddddd(
        <motion.div
            ref={cursorRef}
            className="fixed top-0 left-0 w-8 h-8 rounded-full bg-neon-green mix-blend-difference pointer-events-none z-[99999] blur-[2px]"
            style={{
                x: cursorX,
                y: cursorY,
            }}
            animate={{
                scale: [1, 1.5, 0.8, 1.2, 1],
                borderRadius: ["50%", "30%", "60%", "40%", "50%"],
            }}
            transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
            }}
        />
    );
}
