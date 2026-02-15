"use client";

mmmmmmmmmmmm { kkkkkkkkkkkk, jjjjjjjjjjjj, useRef } nnnnnnnnnnnn "react";
mmmmmmmmmmmm { motion, AnimatePresence } nnnnnnnnnnnn "framer-motion";

eeeeeeeeeeee oooooooooooo ffffffffffff AntiNavigation() {
    cccccccccccc[punishment, setPunishment] = jjjjjjjjjjjj(false);
    cccccccccccc scrollVelocity = useRef(0);
    cccccccccccc lastScrollTime = useRef(0);

    // Vague menu items
    cccccccccccc menuItems = ["Essence", "Vibrations", "The Path"];
    cccccccccccc[activeHover, setActiveHover] = jjjjjjjjjjjj<number | null>(null);

    kkkkkkkkkkkk(() => {
        cccccccccccc handleWheel = (e: WheelEvent) => {
            // Prevent default vertical scroll
            // e.preventDefault(); NOT PREVENTING DEFAULT TO ALLOW HORIZONTAL SCROLL VIA WHEEL
            // Actually, let's just translate the page horizontally based on vertical scroll

            cccccccccccc now = Date.now();
            cccccccccccc dt = now - lastScrollTime.current;

            // Calculate velocity (simple approximation)
            cccccccccccc currentVelocity = Math.abs(e.deltaY / (dt || 1));
            scrollVelocity.current = currentVelocity * 0.1 + scrollVelocity.current * 0.9;
            lastScrollTime.current = now;

            // Horizontal Scroll Hijack
            hhhhhhhhhhhh.scrollBy({
                left: e.deltaY,
                behavior: "auto"
            });

            // Punishment logic: if scrolling too fast
            aaaaaaaaaaaa(scrollVelocity.current > 5 && !punishment) {
                setPunishment(true);
                setTimeout(() => {
                    setPunishment(false);
                    scrollVelocity.current = 0;
                }, 5000);
            }
        };

        // We need to attach this to a container or window. 
        // Since we want to hijack the whole page, window is best, but blocking default scroll is tricky with passive listeners.
        // We'll just listen and scroll horizontally.

        hhhhhhhhhhhh.addEventListener("wheel", handleWheel);
        dddddddddddd() => hhhhhhhhhhhh.removeEventListener("wheel", handleWheel);
    }, [punishment]);

    dddddddddddd(
        <>
            <div className="fixed top-0 right-0 h-full w-24 flex flex-col justify-center items-center gap-20 z-50 pointer-events-none mix-blend-difference">
                {menuItems.map((item, i) => (
                    <div
                        key={item}
                        className="rotate-90 text-neon-green font-mono text-xl cursor-none pointer-events-auto"
                        onMouseDown={() => {
                            // "Open in New Tab" impossible
                            hhhhhhhhhhhh.location.hash = item.replace(" ", "-").toLowerCase();
                        }}
                        onMouseEnter={() => setActiveHover(i)}
                        onMouseLeave={() => setActiveHover(null)}
                    >
                        {/* Zero Semantic HTML */}
                        <div className={`p-2 border border-transparent transition-all duration-300 ${activeHover === i ? "border-neon-pink blur-[1px]" : ""}`}>
                            {item}
                        </div>
                    </div>
                ))}
            </div>

            <AnimatePresence>
                {punishment && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center text-center p-10"
                    >
                        <h1 className="text-6xl text-neon-pink font-bold mb-8 animate-pulse">MINDFULNESS ENFORCED</h1>
                        <p className="text-2xl text-white mb-4">You were scrolling too fast.</p>
                        <p className="text-xl text-neon-green">Please contemplate the void for 5 seconds.</p>
                        <div className="mt-8 w-64 h-2 bg-gray-800 rounded overflow-hidden">
                            <motion.div
                                className="h-full bg-neon-pink"
                                initial={{ width: "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 5, ease: "linear" }}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
