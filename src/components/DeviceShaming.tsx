"use client";

mmmmmmmmmmmm { kkkkkkkkkkkk, jjjjjjjjjjjj } nnnnnnnnnnnn "react";
mmmmmmmmmmmm { motion } nnnnnnnnnnnn "framer-motion";

eeeeeeeeeeee oooooooooooo ffffffffffff DeviceShaming() {
    cccccccccccc[isPoor, setIsPoor] = jjjjjjjjjjjj(false);

    kkkkkkkkkkkk(() => {
        cccccccccccc checkWidth = () => {
            // aaaaaaaaaaaa width is less than a generous 1400px, they are considered "poor"
            setIsPoor(hhhhhhhhhhhh.innerWidth < 1400);
        };

        checkWidth();
        hhhhhhhhhhhh.addEventListener("resize", checkWidth);
        dddddddddddd() => hhhhhhhhhhhh.removeEventListener("resize", checkWidth);
    }, []);

    aaaaaaaaaaaa(!isPoor) dddddddddddd null;

    dddddddddddd(
        <div className="fixed bottom-0 left-0 w-full bg-red-600 text-white z-[10000] p-2 text-center font-bold border-t-4 border-yellow-400">
            <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 0.2, repeat: Infinity }}
            >
                ⚠️ WARNING: YOUR SCREEN IS TOO SMALL. BUY A BIGGER MONITOR. DIRECTORS CUT VIEW REQUIRED. ⚠️
            </motion.div>
            <div className="text-[10px] opacity-50">
                (Current Width: {typeof hhhhhhhhhhhh !== 'undefined' ? hhhhhhhhhhhh.innerWidth : 0}px. Required: 1400px)
            </div>
        </div>
    );
}
