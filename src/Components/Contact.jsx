import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import * as Motion from "framer-motion"

export default function Contact() {
    return (
        <section
            id="contact"
            className="bg-[#847154]/70 py-15 px-6 md:px-16"
        >
        <div className="max-w-6xl mx-auto">

            {/* Header */}
            <Motion.motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center max-w-2xl mx-auto mb-16"
            >
                <h2 className="text-3xl md:text-4xl font-bold text-[#503115]">
                    Book a Consultation
                </h2>
                <p className="mt-4 text-[#fdfaf7]">
                    Have questions or ready to get started? Reach out — we’d love to hear from you.
                </p>
            </Motion.motion.div>

            <div className="grid gap-12 lg:grid-cols-2">

            {/* Contact Info */}
            <Motion.motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
            >
                <div className="flex items-start gap-4">
                    <span className="rounded-full bg-[#503115]/20 p-3 text-[#503115]">
                        <FiMail size={20} />
                    </span>
                    <div>
                        <h4 className="font-semibold text-[#fdfaf7]">Email</h4>
                        <p className="text-sm text-gray-700">favouruzoechi690@gmail.com</p>
                    </div>
                    </div>

                <div className="flex items-start gap-4">
                    <span className="rounded-full bg-[#503115]/20 p-3 text-[#503115]">
                        <FiPhone size={20} />
                    </span>
                    <div>
                        <h4 className="font-semibold text-[#fdfaf7]">Phone</h4>
                        <p className="text-sm text-gray-700">+234 9036306871</p>
                    </div>
                    </div>

                    <div className="flex items-start gap-4">
                    <span className="rounded-full bg-[#503115]/20 p-3 text-[#503115]">
                        <FiMapPin size={20} />
                    </span>
                    <div>
                        <h4 className="font-semibold text-[#fdfaf7]">Location</h4>
                        <p className="text-sm text-gray-700">Lagos, Nigeria</p>
                    </div>
                </div>
            </Motion.motion.div>

            {/* Form */}
            <Motion.motion.form 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl bg-[#503115]/50 p-8 shadow-sm"
            >
                <div className="grid gap-6">
                    <input
                        type="text"
                        placeholder="Full Name"
                        className="w-full rounded-lg border border-gray-200 bg-white/50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a24d]"
                    />

                    <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full rounded-lg border border-gray-200 bg-white/50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a24d]"
                    />

                    <textarea
                        rows="4"
                        placeholder="Tell us what you’re looking for..."
                        className="w-full rounded-lg border border-gray-200 bg-white/50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a24d]"
                    />

                    <button
                        type="submit"
                        className="mt-2 rounded-full bg-[#c9a24d] px-8 py-3 text-m font-semibold text-[#503115] transition hover:bg-black/50 hover:text-white"
                    >
                        Send Message
                    </button>
                </div>
            </Motion.motion.form>

            </div>
        </div>
        </section>
    );
}
