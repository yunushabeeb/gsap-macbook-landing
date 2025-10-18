// Import the navLinks array (expected to be an array of objects with at least a `label` property)
import { navLinks } from "../constants";

// Simple presentational NavBar component
export default function NavBar() {
  return (
    <header className="w-screen fixed top-0 left-0 z-50 flex-center bg-black min-h-[7vh]">
      <nav className="container mx-auto flex-between px-5 2xl:px-0">
        {/* Logo image for the site / brand */}
        <img className="cursor-pointer hover:-translate-y-0.5 transition-all duration-300 ease-in-out" src="/logo.svg" alt="Apple logo" />

        {/* Navigation links */}
        <ul className="flex-center gap-8">
          {navLinks.map(({ label }) => (
            // Use label as a key here; ensure labels are unique in `navLinks`
            <li key={label}>
              {/* Using label as href for now; replace with proper URLs if available */}
              <a className="hidden md:block text-white opacity-80 font-regular text-sm cursor-pointer hover:opacity-100 transition-all duration-300 ease-in-out" href={label}>{label}</a>
            </li>
          ))}
        </ul>

        {/* Action buttons (search, cart) */}
        <div className="flex-center gap-3">
          {/* Consider adding aria-labels and onClick handlers for accessibility and behavior */}
          <button className="bg-transparent border-none outline-none cursor-pointer">
            <img src="/search.svg" alt="Search" />
          </button>
          <button className="bg-transparent border-none outline-none cursor-pointer">
            <img src="/cart.svg" alt="Cart" />
          </button>
        </div>
      </nav>
    </header>
  )
}
