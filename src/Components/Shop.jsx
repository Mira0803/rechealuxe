import * as Motion from "framer-motion";
import ShopSlider from "./ShopSlider";

export default function Shop() {
    return (
      <section
        id="shop"
        className="w-full bg-[#847154]/70 py-15 px-6 md:px-16"
      >
        {/* Section Header */}
        <Motion.motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-8"
        >
            <h2 className="text-3xl md:text-4xl font-bold text-[#503115]">
              Trending Wigs
            </h2>
            <p className="mt-4 text-gray-200">
              Our most loved wigs, handpicked for confidence and style.
            </p>
        </Motion.motion.div>

        {/* Featured Slider */}
        <Motion.motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ShopSlider />
        </Motion.motion.div>

        {/* View More Button */}
        <div className="flex justify-center">
            <a
              href="/shop"
              className="group inline-flex items-center gap-2 rounded-full border text-[#503115] border-[#c9a24d] px-10 py-3 text-sm 
                        font-medium transition bg-[#c9a24d] hover:bg-[#503115]/70 hover:text-white"
            >
              View All Wigs
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
        </div>
      </section>
  );
}
