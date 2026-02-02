import * as Motion from "framer-motion"

export default function Home() {
    return (
        <section 
            className="relative w-full h-screen overflow-hidden"
            id="home"
            >
            {/* Background Image */}
            <img
            src="background-img.png"
            alt="Luxury Wig Model"
            className="absolute inset-0 w-full h-full object-cover object-center"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center px-6">
                <div className="max-w-xl text-white">

                    <Motion.motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="uppercase tracking-widest text-sm mb-4 text-[#ac8332]"
                    >
                        Beauty meets Confidence
                    </Motion.motion.p>

                    <Motion.motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.7 }}
                        className="text-4xl md:text-5xl font-serif leading-tight mb-6"
                    >
                        Elevate Your Looks <br />
                        Enhance Your <span className="italic">Confidence</span>
                    </Motion.motion.h2>

                    <Motion.motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        className="text-gray-200 text-sm mb-8 leading-relaxed"
                    >
                        Discover premium wigs, expert revamping, and flawless styling crafted
                        to bring out your best look.
                    </Motion.motion.p>

                    <Motion.motion.button 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    
                    className="bg-[#ac8332] hover:bg-[#b39f77] transition px-8 py-3 text-sm font-medium rounded-md cursor-pointer"
                    >
                        Discover More
                    </Motion.motion.button>
                </div>
            </div>
        </section>
    );
}
