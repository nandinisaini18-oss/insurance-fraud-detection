import {useState} from "react"
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Moon, Sun, User, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Dashboard", path: "/" },
  { label: "Predict Claim", path: "/predict" },
  { label: "Region Risk", path: "/region-risk" },
  { label: "Analytics", path: "/analytics" },
  { label: "About", path: "/about" },
];

const Navbar = ({ darkMode, setDarkMode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = null;
  }

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-5xl rounded-full backdrop-blur-md border shadow-glass"
      >
        <div className="px-4 sm:px-6 flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold">FraudShield.ai</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-2">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className="px-3 py-2">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">

            {/* Dark mode */}
            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Sun /> : <Moon />}
            </button>

            {/* User menu */}
            <div className="relative">
              <div
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="cursor-pointer"
              >
                <User />
              </div>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div className="absolute right-0 mt-2 w-40 bg-white dark:bg-black rounded-xl shadow-lg">
                    <Link to="/settings" className="block p-2">
                      Settings
                    </Link>

                    <button onClick={handleLogout} className="block p-2 text-red-500">
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile */}
            {/* <button onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X /> : <Menu />}
            </button> */}
          </div>
        </div>
      </motion.nav>
    </div>
  );
};

export default Navbar;