import { useState } from 'react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'Will suggestions be too general?',
      answer: 'No, AI learn about your profile, niche and communicating style and act accordingly.'
    },
    {
      question: 'Will I be able to personalize things?',
      answer: 'Yes, you can give AI parameters to lookup for situations to engage you are interested in.'
    },
    {
      question: 'Is my data safe?',
      answer: 'Yes it is. This is not a vibecoded app without security. There\'s a team of software engineers behind that take security seriously.'
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="gradient-text">FAQ</span>
        </h2>
        <p className="text-xl text-slate-600 text-center mb-4">
          Frequently Asked Questions
        </p>
        <p className="text-center text-slate-600 mb-12">
          Got questions? We've got answers.
        </p>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-primary-200 rounded-xl overflow-hidden bg-gradient-to-r from-white to-primary-50/30 hover:shadow-md transition-all"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-6 flex justify-between items-center hover:bg-primary-50/50 transition"
              >
                <span className="text-lg font-bold text-slate-800 pr-4">
                  {faq.question}
                </span>
                <span className={`text-2xl flex-shrink-0 transition-transform ${
                  openIndex === index ? 'text-primary-600 rotate-180' : 'text-primary-400'
                }`}>
                  +
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 text-slate-600 leading-relaxed animate-in fade-in duration-200">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ

