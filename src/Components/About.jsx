import * as Motion from "framer-motion";

export default function About() {
    return (
        <section id="about" className="bg-[#f8f5f0] py-20">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                
                {/* Image */}
                <Motion.motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="relative"
                >
                <img
                    src="/Wig-3.jpeg"
                    alt="Premium wig styling"
                    className="rounded-lg shadow-lg object-cover w-full h-105"
                />
                </Motion.motion.div>

                {/* Text */}
                <Motion.motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                viewport={{ once: true }}
                >
                <p className="uppercase tracking-widest text-sm text-[#ac8332] mb-3">
                    About Rachealuxe
                </p>

                <h2 className="text-3xl md:text-4xl font-serif mb-4 text-gray-900">
                    Where Beauty Meets Confidence
                </h2>

                <p className="text-gray-600 mb-6 leading-relaxed">
                    At Rachealuxe, we specialize in premium-quality wigs, expert
                    revamping, and professional wig fixing services. Every piece is
                    carefully styled to enhance your natural beauty and elevate your
                    confidence.
                </p>

                <p className="text-gray-600 mb-8 leading-relaxed">
                    Whether you’re looking for a brand-new look or restoring your
                    favorite wig, our attention to detail and passion for excellence
                    set us apart.
                </p>

                <button className="bg-[#ac8332] text-black px-6 py-3 text-sm font-medium hover:bg-[#a88a4f] transition cursor-pointer">
                    Learn More
                </button>
                </Motion.motion.div>

            </div>
        </section>
    );
}
