import {
    FiInstagram,
    FiTwitter,
    FiFacebook,
    FiMail,
    FiPhone,
} from "react-icons/fi";

export default function Footer() {
    return (
        <footer className="bg-[#1d1107] text-gray-300 px-6 md:px-16 pt-20 pb-10">
        <div className="max-w-6xl mx-auto">

            {/* Top */}
            <div className="grid gap-12 md:grid-cols-4">

            {/* Brand */}
            <div>
                <div className="flex items-center">
                    <img 
                        src="/logo.png" 
                        alt="logo"
                        className="w-20 h-12 overflow-hidden"
                    />
                    <span className=" text-xl font-serif font-semibold text-[#ac8332]">
                        Reachealuxe
                    </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed">
                    Premium wigs and hair services designed to help you look confident,
                    elegant, and effortlessly beautiful.
                </p>
            </div>

            {/* Quick Links */}
            <div>
                <h4 className="mb-4 text-sm font-semibold text-white">
                Quick Links
                </h4>
                <ul className="space-y-3 text-sm">
                    <li><a href="#home" className="hover:text-[#c9a24d]">Home</a></li>
                    <li><a href="#shop" className="hover:text-[#c9a24d]">Shop</a></li>
                    <li><a href="#services" className="hover:text-[#c9a24d]">Services</a></li>
                    <li><a href="#contact" className="hover:text-[#c9a24d]">Contact</a></li>
                </ul>
            </div>

            {/* Contact */}
            <div>
                <h4 className="mb-4 text-sm font-semibold text-white">
                Contact
                </h4>
                <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                    <FiMail size={14} />
                    favouruzoechi690@gmail.com
                </li>
                <li className="flex items-center gap-2">
                    <FiPhone size={14} />
                    +234 9036306871
                </li>
                </ul>
            </div>

            {/* Socials */}
            <div>
                <h4 className="mb-4 text-sm font-semibold text-white">
                Follow Us
                </h4>
                <div className="flex gap-4">
                {[FiInstagram, FiTwitter, FiFacebook].map((Icon, i) => (
                    <a
                    key={i}
                    href="#"
                    className="rounded-full border border-gray-500 p-2 hover:border-[#c9a24d] hover:text-[#c9a24d] transition"
                    >
                    <Icon size={16} />
                    </a>
                ))}
                </div>
            </div>

            </div>

            {/* Bottom */}
            <div className="mt-16 border-t border-gray-300 pt-6 text-center text-xs text-gray-300">
            © {new Date().getFullYear()} Rachealuxe. All rights reserved.
            </div>

        </div>
        </footer>
    );
}
