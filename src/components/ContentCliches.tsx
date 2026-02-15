"use client";

mmmmmmmmmmmm { motion } nnnnnnnnnnnn "framer-motion";
// mmmmmmmmmmmm a 3D component here would be cool, but let's stick to the "Process Porn" video and "Skills Radar"

eeeeeeeeeeee oooooooooooo ffffffffffff ContentCliches() {
    dddddddddddd(
        <div className="w-[300vw] h-screen flex flex-row items-center bg-black relative" id="content-cliches">

            {/* Section 1: Skills Radar */}
            <div className="w-screen h-full flex flex-col items-center justify-center border-r border-neon-green/20 relative overflow-hidden">
                <h2 className="text-4xl text-neon-green font-mono mb-10 glitch" data-text="ARBITRARY METRICS">ARBITRARY METRICS</h2>

                <div className="relative w-96 h-96">
                    {/* Fake Radar Chart using SVGs */}
                    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                        <polygon points="50,10 90,50 50,90 10,50" className="stroke-neon-pink stroke-[0.5] fill-transparent opacity-50" />
                        <polygon points="50,20 80,50 50,80 20,50" className="stroke-neon-pink stroke-[0.5] fill-transparent opacity-30" />
                        {/* The "Data" */}
                        <motion.polygon
                            points="50,15 85,50 50,85 15,45"
                            className="stroke-neon-green stroke-[1] fill-neon-green/20"
                            animate={{
                                points: [
                                    "50,15 85,50 50,85 15,45",
                                    "50,5 90,50 50,95 10,40",
                                    "50,25 60,50 50,75 25,55",
                                    "50,15 85,50 50,85 15,45"
                                ]
                            }}
                            transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }} // Vibrating fast
                        />
                    </svg>

                    {/* Labels */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 text-white text-xs">CRITICAL THINKING 94%</div>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-8 text-white text-xs">EMPATHY 88%</div>
                    <div className="absolute left-0 top-1/2 -translate-x-8 -translate-y-1/2 text-white text-xs">SYNERGY 100%</div>
                    <div className="absolute right-0 top-1/2 translate-x-8 -translate-y-1/2 text-white text-xs">GRINDSET 200%</div>
                </div>
            </div>

            {/* Section 2: Process Porn */}
            <div className="w-screen h-full flex items-center justify-center border-r border-neon-green/20 relative bg-zinc-900">
                <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay animate-pulse">
                    {/* Visual noise for "video" feel */}
                </div>
                <div className="z-10 bg-black/50 backdrop-blur-xl p-10 border border-neon-pink/50 transform rotate-3 hover:rotate-0 transition-all duration-500">
                    <h2 className="text-3xl text-white font-bold mb-4">THE PROCESS</h2>
                    <div className="flex gap-4">
                        <div className="w-20 h-20 bg-yellow-300 text-black p-2 font-hand sticky-note shadow-lg rotate-[-5deg]">Ideate</div>
                        <div className="w-20 h-20 bg-pink-300 text-black p-2 font-hand sticky-note shadow-lg rotate-[3deg]">Disrupt</div>
                        <div className="w-20 h-20 bg-blue-300 text-black p-2 font-hand sticky-note shadow-lg rotate-[-2deg]">Iterate</div>
                    </div>
                </div>
            </div>

            {/* Section 3: Apple Effect */}
            <div className="w-screen h-full flex items-center justify-center relative perspective-[2000px]">
                <motion.div
                    className="w-[800px] h-[600px] bg-gradient-to-br from-gray-800 to-black rounded-xl border border-gray-700 shadow-2xl relative flex items-center justify-center"
                    style={{
                        rotateX: 45,
                        rotateY: -30,
                        rotateZ: 10,
                    }}
                    animate={{
                        rotateY: [-30, -28, -32, -30]
                    }}
                    transition={{ duration: 5, repeat: Infinity }}
                >
                    {/* The "Screen" */}
                    <div className="w-[95%] h-[90%] bg-black overflow-hidden relative border border-gray-800">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <h1 className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-pink">
                                HIRE ME
                            </h1>
                        </div>
                    </div>

                    {/* Reflection */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
                </motion.div>

                <div className="absolute bottom-20 text-center">
                    <p className="text-gray-500 text-sm italic">"It looks better when you can't see it."</p>
                </div>
            </div>

            {/* Section 4: Contact Me (The Trap) */}
            <div className="w-screen h-full flex items-center justify-center relative bg-neon-pink/10">
                <motion.button
                    className="px-10 py-5 bg-neon-green text-black font-black text-2xl uppercase border-4 border-neon-pink shadow-[10px_10px_0px_#ff00ff]"
                    whileHover={{
                        scale: [1, 1.1, 0.9, 1.2, 0.8, 1.1],
                        rotate: [0, 5, -5, 10, -10, 0],
                        backgroundColor: ["#39ff14", "#ff00ff", "#39ff14"],
                        color: ["#000000", "#ffffff", "#000000"],
                        transition: { duration: 0.2, repeat: Infinity }
                    }}
                    onClick={() => {
                        alert("ERROR: EMAIL NOT FOUND. PLEASE FAX YOUR REQEST.");
                    }}
                >
                    CONTACT ME
                </motion.button>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-20 text-xs text-neon-green/50">
                    (Button runs on 100% Client-Side Hope)
                </div>
            </div>

        </div>
    );
}
