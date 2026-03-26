'use client'

import { useState } from 'react'

// 1. Sign up free at formspree.io
// 2. Create a new form → copy the ID from the endpoint URL
// 3. Replace YOUR_FORM_ID below
const FORMSPREE_ID = 'YOUR_FORM_ID'

type Status = 'idle' | 'sending' | 'success' | 'error'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className="bg-black border-t border-zinc-800 px-6 md:px-12 py-24 md:py-32"
    >
      <div className="flex flex-col md:flex-row gap-12 md:gap-24">
        {/* Section label */}
        <div className="md:w-48 flex-shrink-0 pt-1">
          <span className="text-xs text-zinc-600 uppercase tracking-widest">
            04 — Contact
          </span>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h2
            className="font-black text-white uppercase leading-[0.85] tracking-tighter"
            style={{ fontSize: 'clamp(52px, 9vw, 130px)' }}
          >
            Let&apos;s
            <br />
            Work
            <br />
            <span className="text-accent">Together.</span>
          </h2>

          <p className="text-zinc-400 mt-10 max-w-md leading-relaxed text-base md:text-lg">
            I&apos;m open to product-focused roles where I can bridge customers
            and engineering, influence roadmap decisions, and help build scalable
            solutions with measurable impact.
          </p>

          {/* Contact form */}
          {status === 'success' ? (
            <div className="mt-10 border border-accent p-8 max-w-lg">
              <p className="text-accent font-black uppercase tracking-widest text-sm">
                Message sent ✓
              </p>
              <p className="text-zinc-400 text-sm mt-2">
                Thanks for reaching out — I&apos;ll get back to you soon.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-6 text-xs text-zinc-600 hover:text-white uppercase tracking-widest transition-colors"
              >
                Send another →
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 max-w-lg space-y-4">
              {/* Name + Email row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="name"
                    className="text-xs text-zinc-600 uppercase tracking-widest"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Brett Monson"
                    className="bg-zinc-950 border border-zinc-800 text-white text-sm px-4 py-3 placeholder:text-zinc-700 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="email"
                    className="text-xs text-zinc-600 uppercase tracking-widest"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="bg-zinc-950 border border-zinc-800 text-white text-sm px-4 py-3 placeholder:text-zinc-700 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="message"
                  className="text-xs text-zinc-600 uppercase tracking-widest"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role or project..."
                  className="bg-zinc-950 border border-zinc-800 text-white text-sm px-4 py-3 placeholder:text-zinc-700 focus:outline-none focus:border-accent transition-colors resize-none"
                />
              </div>

              {/* Error state */}
              {status === 'error' && (
                <p className="text-red-500 text-xs uppercase tracking-widest">
                  Something went wrong — please try again or email me directly.
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full bg-accent text-black font-black uppercase tracking-widest text-xs px-8 py-4 hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? 'Sending…' : 'Send Message →'}
              </button>
            </form>
          )}

          {/* Alt links */}
          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="https://www.linkedin.com/in/brett-monson"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-zinc-700 text-zinc-400 px-6 py-3 font-bold uppercase tracking-widest text-xs hover:border-white hover:text-white transition-all"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://www.cartclinicapp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-zinc-700 text-zinc-400 px-6 py-3 font-bold uppercase tracking-widest text-xs hover:border-white hover:text-white transition-all"
            >
              View CartClinic ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
