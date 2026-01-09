import { useState } from 'react'
import { supabase } from '../lib/superbase'

const Hero = () => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    // Validate email
    if (!email.trim()) {
      setError('Please enter your email address')
      return
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address')
      return
    }

    setLoading(true)

    try {
      const { error: supabaseError } = await supabase
        .from('waitlist')
        .insert([{ email: email.trim().toLowerCase() }])

      if (supabaseError) {
        // Check if it's a duplicate email error
        if (supabaseError.code === '23505') {
          setError('This email is already on the waitlist')
        } else {
          setError('Something went wrong. Please try again.')
        }
        setLoading(false)
        return
      }

      // Success
      setSuccess(true)
      setEmail('')
      setLoading(false)
      
      // Clear success message after 5 seconds
      setTimeout(() => {
        setSuccess(false)
      }, 5000)
    } catch (err) {
      setError('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 via-transparent to-purple-50/30"></div>
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-balance">
          <span className="gradient-text">Want to grow on X?</span>
          <br />
          <span className="text-slate-800">Engagement is the key
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-3xl mx-auto text-balance leading-relaxed">
          Plan your growth goals and <em className="text-primary-600 font-semibold">track your progress. </em><br/>
          Receive AI suggestions on what to do next and <strong className="text-slate-800">make growing a game</strong>
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center items-start max-w-2xl mx-auto">
          <div className="flex-1 w-full">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setError('')
              }}
              placeholder="Enter your email"
              className={`w-full px-6 py-4 rounded-xl text-lg border-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white/90 backdrop-blur-sm text-slate-800 placeholder-slate-400 transition-all ${
                error 
                  ? 'border-red-400 focus:border-red-400' 
                  : success
                  ? 'border-green-400 focus:border-green-400'
                  : 'border-primary-200 focus:border-primary-400'
              }`}
              disabled={loading}
            />
            {error && (
              <p className="mt-2 text-sm text-red-600 text-left">{error}</p>
            )}
            {success && (
              <p className="mt-2 text-sm text-green-600 text-left">✓ Successfully added to waitlist!</p>
            )}
          </div>
          <button 
            type="submit"
            disabled={loading}
            className={`gradient-bg text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-xl hover:scale-105 transition-all shadow-lg whitespace-nowrap ${
              loading ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {loading ? 'Adding...' : 'Join the Waitlist'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default Hero

