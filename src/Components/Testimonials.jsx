import testimonialsData from "../Data/testimonialsData.js";
import { FiStar } from "react-icons/fi";
import * as Motion from "framer-motion"

export default function Testimonials() {
    return (
        <section className="bg-[#f8f5f0] py-20 px-6 md:px-16 border-t border-[#c9a24d]">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <Motion.motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-2xl mx-auto mb-16"
                >
                        
                    <h2 className="text-3xl md:text-4xl font-bold text-[#503115]">
                        What Our Clients Say
                    </h2>
                    <p className="mt-4 text-gray-600">
                        Real experiences from women who trust our brand.
                    </p>
                </Motion.motion.div>

                {/* Testimonials */}
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {testimonialsData.map((item, index) => (
                    <Motion.motion.div
                        key={index}
                                                
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="rounded-2xl border border-gray-100 bg-[#503115]/70 p-6 text-center shadow-md hover:shadow-2xl transition"
                    >

                        {/* Stars */}
                        <div className="mb-4 flex text-[#dda939]">
                            {[...Array(5)].map((_, i) => (
                            <FiStar key={i} size={16} />
                            ))}
                        </div>

                        <p className="text-[#fdfaf7] text-sm leading-relaxed">
                            “{item.text}”
                        </p>

                        <div className="mt-6">
                            <h4 className="font-semibold text-[#fdfaf7]">
                            {item.name}
                            </h4>
                            <span className="text-xs text-gray-300">
                            {item.role}
                            </span>
                        </div>
                    </Motion.motion.div>
                ))}
                </div>

            </div>
        </section>
    );
    }
