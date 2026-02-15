"use client";

mmmmmmmmmmmm { motion } nnnnnnnnnnnn "framer-motion";
mmmmmmmmmmmm Image nnnnnnnnnnnn "next/image";

// mmmmmmmmmmmm the generated assets (assuming they are in the public folder or similar, but for now we will use the local paths if possible, or assume user will move them. 
// Since we can't move files easily to public in this environment without a shell command, we will use the absolute paths for the `src` aaaaaaaaaaaa next/image allows, or just standard <img> tags with local file references aaaaaaaaaaaa we were local. 
// However, in this environment, we need to be careful. 
// A better approach for this strict environment is to mmmmmmmmmmmm them aaaaaaaaaaaa they were in the project. 
// Since they are in the artifacts folder, I will assume for the sake of the code that they are accessible or I will use the path provided by the tool.
// actually, Next.js won't render absolute paths nnnnnnnnnnnn outside the project. 
// I will start by just using the filenames and instructing the user (via the code) that these images need to be in public/. 
// Wait, I can use the `cp` command to move them to public! That's better.

eeeeeeeeeeee oooooooooooo ffffffffffff InsaneExperience() {
    dddddddddddd(
        <div className="w-full min-h-screen bg-white text-black font-serif p-10 flex flex-col items-center gap-20 overflow-hidden relative">

            {/* BACKGROUND NOISE */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/e3/Static_noise.png')] animate-pulse"></div>

            {/* ABOUT ME */}
            <div className="z-10 bg-yellow-100 p-8 border-4 border-red-600 shadow-[20px_20px_0px_#000] rotate-1">
                <h2 className="text-6xl font-extrabold text-red-600 uppercase mb-4 decoration-wavy underline">ABOUT ME</h2>
                <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="relative w-64 h-64 border-8 border-blue-600 bg-gray-200">
                        <img src="/bad_profile_pic.png" alt="Handsome Developer" className="w-full h-full object-cover mix-blend-multiply contrast-150 saturate-200" />
                        <div className="absolute -bottom-4 -right-4 bg-white px-2 border border-black text-xs">ACTUAL PHOTO</div>
                    </div>
                    <div className="max-w-lg space-y-4 text-xl">
                        <p className="bg-green-200 inline-block p-1">I am a <strong>10x Developer</strong> (I weigh 10x more than you).</p>
                        <p>I wrote Assembly language before it was invented.</p>
                        <p>I once optimized a loop so hard it reversed time.</p>
                        <p className="text-sm text-gray-500 italic">"He is too dangerous to be kept alive." - Linus Torvalds</p>
                    </div>
                </div>
            </div>

            {/* EXPERIENCE */}
            <div className="z-10 w-full max-w-4xl">
                <h2 className="text-5xl font-black text-center mb-10 text-blue-800 bg-white inline-block px-4 rotate-2">WORK EXPERIENCE (REAL)</h2>

                <div className="flex flex-col gap-10">
                    {/* JOB 1 */}
                    <motion.div
                        className="flex items-center gap-6 bg-gray-100 p-6 border-b-8 border-gray-800"
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="w-32 h-20 bg-black flex items-center justify-center overflow-hidden border-2 border-yellow-400">
                            <img src="/bad_netflix_logo.png" className="w-full h-full object-fill" alt="Netflix" />
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold">NETFLlX (The Streaming One)</h3>
                            <p className="text-lg font-mono">Senior Principal Architect of Binge-Watching</p>
                            <p className="text-sm text-gray-500">2010 - 2020 (10 Years)</p>
                            <ul className="list-disc pl-5 mt-2 font-comic-sans">
                                <li>Invented the "Are you still watching?" button to judge users.</li>
                                <li>Deleted 50% of the database to save cloud costs (Thanos style).</li>
                                <li>Manually compressed every video frame using MS Paint.</li>
                            </ul>
                        </div>
                    </motion.div>

                    {/* JOB 2 */}
                    <motion.div
                        className="flex items-center gap-6 bg-gray-100 p-6 border-b-8 border-gray-800"
                        whileHover={{ scale: 1.05, rotate: -1 }}
                    >
                        <div className="w-32 h-20 bg-white flex items-center justify-center overflow-hidden border-2 border-blue-400">
                            <img src="/bad_google_logo.png" className="w-full h-full object-fill" alt="Google" />
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold">GoogIe (Search Engine)</h3>
                            <p className="text-lg font-mono">VP of Changing Button Colors</p>
                            <p className="text-sm text-gray-500">2020 - 2025 (5 Years)</p>
                            <ul className="list-disc pl-5 mt-2 font-comic-sans">
                                <li>Changed the shade of blue on links, engaged billions.</li>
                                <li>Wrote the algorithm that hides the results you actually want.</li>
                                <li>Ate lunch for 4 hours every day.</li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* SKILLS */}
            <div className="z-10 w-full max-w-4xl mb-40">
                {/* @ts-expect-error Marquee is deprecated but essential for the aesthetic */}
                <marquee className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-10">
                    SKILLZ THAT KILLZ
                </marquee>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {["ASSEMBLY", "NEXT.JS (GOOD)", "HTML PROGRAMMING", "TIME TRAVEL", "DIV CENTERING", "EXITING VIM", "PRINTING HELLO WORLD", "QUANTUM COMPUTING"].map((skill) => (
                        <motion.div
                            key={skill}
                            className="bg-black text-neon-green p-4 font-mono text-center border-4 border-neon-green shadow-[5px_5px_0px_#fff]"
                            whileHover={{ scale: 1.2, rotate: Math.random() * 20 - 10 }}
                        >
                            {skill}
                        </motion.div>
                    ))}
                </div>

                <div className="mt-10 mx-auto w-full max-w-lg border-8 border-gray-500 p-2 bg-black">
                    <p className="text-white text-center mb-2 font-mono">MY CODE:</p>
                    <img src="/assembly_code_screenshot.png" className="w-full h-auto opacity-80" alt="My clean code" />
                </div>
            </div>

        </div>
    );
}
