import logo from '../assets/logo.png'
import github from '../assets/github.png'
import linkedin from '../assets/linkedin.png'
import mobileMenu from '../assets/mobile-menu.png'

export default function Navbar() {
    return (
        <div className="fixed top-4 left-1/2 w-full max-w-5xl -translate-x-1/2 rounded-2xl border border-white/20 shadow-lg shadow-white/20 backdrop-blur-md px-6 py-4 bg-black text-yellow-500" id="navbar">
            <div className="flex justify-between w-full items-center navbar-container">
                <a href="#home" className="navbar-logo">
                    <img src={logo} alt="Logo" className="text-white h-8 w-auto" />
                </a>
                <ul className="hidden md:flex flex space-x-4 navbar-menu transition-all duration-800">
                    <li className="navbar-item hover:text-yellow-700">
                        <a href="#home" className="navbar-link">Home</a>
                    </li>
                    <li className="navbar-item hover:text-yellow-700">
                        <a href="#about" className="navbar-link">About</a>
                    </li>
                    <li className="navbar-item hover:text-yellow-700">
                        <a href="#projects" className="navbar-link">Projects</a>
                    </li>
                    <li className="navbar-item hover:text-yellow-700">
                        <a href="#contact" className="navbar-link">Contact</a>
                    </li>
                </ul>
                <div className="flex space-x-4 navbar-social">
                    <a href="https://github.com/sathvik-9" target="_blank" rel="noopener noreferrer" className="transition-transform duration-300 hover:scale-110 hover:-translate-y-1" id="navbar-logo">
                        <img src={github} alt="GitHub" className="text-white h-8 w-auto" />
                    </a>
                    <a href="https://linkedin.com/in/sathvik-kalancha" target="_blank" rel="noopener noreferrer" className="transition-transform duration-300 hover:scale-110 hover:-translate-y-1" id="navbar-logo">
                        <img src={linkedin} alt="LinkedIn" className="text-white h-8 w-auto" />
                    </a>
                </div>
                <button className="md:hidden navbar-toggle">
                    <img src={mobileMenu} alt="=" className="text-white h-6 w-auto" />
                </button>
            </div>
        </div>
    )
}