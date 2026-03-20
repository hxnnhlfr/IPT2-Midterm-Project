import React, { useState, useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, Mail, Linkedin, Github } from 'lucide-react'

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Reflection', path: '/reflection' },
  ]

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true
    if (path !== '/' && location.pathname.startsWith(path)) return true
    return false
  }

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
    setIsMenuOpen(false)
  }, [location])

  return (
    <div className="bg-background min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-surface/95 backdrop-blur-sm shadow-subtle z-50">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <span className="text-surface font-headline font-bold text-xl">H</span>
              </div>
              <span className="font-headline font-bold text-xl text-text-primary hidden sm:block">Hannah C. Alfaro</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                >
                  {link.name}
                </Link>
              ))}
              <a href="#contact" className="btn btn-primary">Contact</a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 text-text-secondary hover:text-primary-500 transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-surface border-t border-accent-300`}>
          <div className="container-custom py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <a href="#contact" className="btn btn-primary w-full" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-secondary-900 text-surface py-12">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-lg flex items-center justify-center">
                  <span className="text-surface font-headline font-bold text-xl">H</span>
                </div>
                <span className="font-headline font-bold text-xl">Hannah C. Alfaro</span>
              </div>
              <p className="text-surface/70">
                Bridging leadership and technology to create meaningful impact.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-headline font-semibold mb-4">Quick Links</h3>
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="text-surface/70 hover:text-surface transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Connect */}
            <div>
              <h3 className="font-headline font-semibold mb-4">Connect</h3>
              <div className="flex gap-4">
                <a href="mailto:alfaroh.nn.h@gmail.com" className="w-10 h-10 bg-surface/10 hover:bg-surface/20 rounded-lg flex items-center justify-center transition-colors" aria-label="Email">
                  <Mail className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/hannah-alfaro-2940b6359/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-surface/10 hover:bg-surface/20 rounded-lg flex items-center justify-center transition-colors" aria-label="LinkedIn">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="https://github.com/hxnnhlfr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-surface/10 hover:bg-surface/20 rounded-lg flex items-center justify-center transition-colors" aria-label="GitHub">
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-surface/20 pt-8 text-center text-surface/70">
            <p>&copy; {new Date().getFullYear()} Hannah C. Alfaro. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
