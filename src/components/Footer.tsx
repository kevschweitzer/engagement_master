const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 text-slate-300 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              Engagement Master
            </h3>
            <p className="text-sm text-slate-400">Grow faster, grow better</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Features</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-primary-400 transition">Define your goals</a></li>
              <li><a href="#features" className="hover:text-primary-400 transition">Track progress automatically</a></li>
              <li><a href="#features" className="hover:text-primary-400 transition">Receive suggestions</a></li>
              <li><a href="#features" className="hover:text-primary-400 transition">Get real time notifications</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Account</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-400 transition">Login</a></li>
              <li><a href="#" className="hover:text-primary-400 transition">Sign up</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-400 transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-400 transition">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-700 pt-8 text-center text-sm text-slate-400">
          <p>© 2026 Engagement Master. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

