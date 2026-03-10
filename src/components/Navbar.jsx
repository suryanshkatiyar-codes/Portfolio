import { useState, useEffect } from 'react'

const Navbar = () => {

  const links = ['About', 'Skills', 'Projects']
  const [scrolled, setScrolled] = useState(false)
  const [activeLink, setActiveLink] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
      links.forEach(link => {
        const section = document.getElementById(link.toLowerCase())
        if (section) {
          const rect = section.getBoundingClientRect()
          if (rect.top <= 80 && rect.bottom >= 80) {
            setActiveLink(link)
          }
        }
      })
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, link) => {
    e.preventDefault()
    document.getElementById(link.toLowerCase()).scrollIntoView({ behavior: 'smooth' })
    setActiveLink(link)
    setMenuOpen(false)
  }

  return (
    <nav className={`rounded-4xl mt-2 sticky top-0 w-full z-50 shadow-md transition-all duration-300 ${scrolled ? 'bg-[#F8F8F8] backdrop-blur-md' : 'bg-[#F8F8F8]'}`}>
      <div className='flex justify-between items-center px-6 py-4'>

        <div className='font-medium text-xl tracking-wide'>
          Suryansh
          <span className='text-yellow-300'>.</span>
        </div>

        <div className='hidden md:flex gap-5 items-center'>
          {links.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={(e) => handleNavClick(e, link)} className={`relative text-base font-medium cursor-pointer transition duration-300 group ${activeLink === link ? 'text-black' : 'hover:text-black'}`}>
              {link}
              <span className={`absolute -bottom-0.5 left-0 h-0.5 bg-black transition-all duration-300 ${activeLink === link ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </a>
          ))}
        </div>

        <button className='hidden md:block text-white text-lg bg-black cursor-pointer rounded-full px-2.5 py-1.5 transition duration-150 active:scale-85 active:bg-white active:text-black'>
          Resume
        </button>

        {/* ✅ Fix: changed bg-white to bg-black so bars are visible */}
        <button className='md:hidden flex flex-col gap-1.5 cursor-pointer p-2' onClick={() => setMenuOpen(prev => !prev)}>
          <span className={`block h-0.5 w-6 bg-black transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-0.5 w-6 bg-black transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-black transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>

      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className='flex flex-col px-6 pb-4 gap-4'>
          {links.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={(e) => handleNavClick(e, link)} className='text-base font-medium cursor-pointer hover:text-black transition duration-300'>
              {link}
            </a>
          ))}
          <button className='text-white text-base bg-black cursor-pointer rounded-full px-2.5 py-1.5 transition duration-150 active:scale-85 active:bg-white active:text-black w-fit'>
            Resume
          </button>
        </div>
      </div>

    </nav>
  )
}

export default Navbar