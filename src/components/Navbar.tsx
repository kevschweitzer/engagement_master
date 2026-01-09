const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-b border-primary-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold gradient-text">Engagement Master</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-slate-600 hover:text-primary-600 transition font-medium">Features</a>
            <a href="#pricing" className="text-slate-600 hover:text-primary-600 transition font-medium">Pricing</a>
            <a href="#faq" className="text-slate-600 hover:text-primary-600 transition font-medium">FAQ</a>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="gradient-bg text-white px-5 py-2.5 rounded-xl hover:shadow-lg hover:scale-105 transition-all font-semibold"
            >
              Join the Waitlist
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

