import { useState } from "react";
import * as Motion from "framer-motion";
import shopData from "../Data/shopData";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function ShopSlider() {
    const [activeIndex, setActiveIndex] = useState(0);

    const prev = () => {
        setActiveIndex((prev) =>
        prev === 0 ? shopData.length - 1 : prev - 1
        );
    };

    const next = () => {
        setActiveIndex((prev) =>
        prev === shopData.length - 1 ? 0 : prev + 1
        );
    };

    const getPosition = (index) => {
        if (index === activeIndex) return "center";
        if (index === (activeIndex + 1) % shopData.length) return "right";
        if (index === (activeIndex - 1 + shopData.length) % shopData.length)
        return "left";
        return "hidden";
    };

    return (
        <div className="relative h-130 flex items-center justify-center overflow-hidden">
        
        {shopData.map((item, index) => {
            const position = getPosition(index);

            return (
            <Motion.motion.div
                key={item.id}
                className="absolute w-70 h-105 rounded-2xl overflow-hidden shadow-xl"
                initial={false}
                animate={{
                scale:
                    position === "center" ? 1 :
                    position === "left" || position === "right" ? 0.85 : 0,
                x:
                    position === "center" ? 0 :
                    position === "left" ? -220 :
                    position === "right" ? 220 : 0,
                opacity: position === "hidden" ? 0 : 1,
                zIndex:
                    position === "center" ? 10 :
                    position === "left" || position === "right" ? 5 : 0,
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
            >
                {/* Image */}
                <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40" />

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-end p-5 text-white">
                <h3 className="text-lg font-semibold">
                    {item.title}
                </h3>
                <p className="text-[#f1c76d] font-bold">
                    {item.price}
                </p>
                <button className="mt-3 w-fit rounded-full bg-[#c9a24d] px-5 py-2 text-sm text-black hover:bg-white transition cursor-pointer">
                    {item.cta}
                </button>
                </div>
            </Motion.motion.div>
            );
        })}

        {/* Arrows */}
        <button
            onClick={prev}
            className="absolute left-6 z-20 rounded-full bg-white p-3 shadow hover:scale-110 transition cursor-pointer"
        >
            <FiChevronLeft size={22} />
        </button>

        <button
            onClick={next}
            className="absolute right-6 z-20 rounded-full bg-white p-3 shadow hover:scale-110 transition cursor-"
        >
            <FiChevronRight size={22} />
        </button>
        </div>
    );
}
