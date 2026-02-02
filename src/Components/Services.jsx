import { FiScissors, FiShoppingBag, FiUser, FiStar } from "react-icons/fi";
import * as Motion from "framer-motion"


export default function Services() {
    return (
        <section
            id="services"
            className="bg-[#f8f5f0] py-20 px-6 md:px-16"
        >
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <Motion.motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#503115]">
                        Our Services
                    </h2>
                    <p className="mt-4 text-gray-600">
                        Everything you need to look and feel your absolute best.
                    </p>
                </Motion.motion.div>

                {/* Service Cards */}
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    {
                        icon: <FiShoppingBag size={28} />,
                        title: "Custom Wig Sales",
                        text: "Premium wigs tailored to your style and confidence."
                    },
                    {
                        icon: <FiScissors size={28} />,
                        title: "Wig Revamping",
                        text: "Restore, style, and refresh your favorite wigs."
                    },
                    {
                        icon: <FiUser size={28} />,
                        title: "Wig Installation",
                        text: "Professional installation for a flawless finish."
                    },
                    {
                        icon: <FiStar size={28} />,
                        title: "Hair Consultation",
                        text: "Expert guidance to help you choose the perfect look."
                    },
                    ].map((service, index) => (
                    <Motion.motion.div
                        key={index}
                            
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="rounded-2xl border border-gray-100 bg-[#503115]/70 p-6 text-center 
                            shadow-md hover:shadow-2xl hover:scale-105 transition"
                    >
                        
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#c9a24d]/20 text-[#c9a24d]">
                            {service.icon}
                        </div>

                        <h3 className="text-lg font-semibold text-[#fdfaf7]">
                            {service.title}
                        </h3>

                        <p className="mt-3 text-sm text-gray-200">
                            {service.text}
                        </p>
                    </Motion.motion.div>
                ))}
                </div>

                {/* CTA */}
                <div className="mt-16 flex justify-center">
                    <a
                        href="#contact"
                        className="
                        inline-flex items-center justify-center
                        rounded-full bg-[#c9a24d] px-10 py-4
                        text-m font-semibold text-[#503115]
                        transition hover:bg-[#503115]/70 hover:text-white
                        "
                    >
                        Book a Consultation
                    </a>
                </div>

            </div>
        </section>
    );
}
