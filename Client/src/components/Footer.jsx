import React from 'react'

const Footer = () => {
  return (
    <div className="bg-surface-container-lowest w-full py-lg mt-auto z-10 relative border-t border-white/5">
        <div className="max-w-container-max mx-auto px-xl flex flex-col md:flex-row justify-between items-center gap-md">
          <div className="font-label-sm text-label-sm font-bold text-on-surface uppercase tracking-widest">
            Neon Velocity
          </div>
          <div className="flex flex-wrap justify-center gap-lg font-label-sm text-label-sm">
            <a
              className="text-on-tertiary-container hover:text-on-surface transition-colors"
              href="#"
            >
              Legal
            </a>
            <a
              className="text-on-tertiary-container hover:text-on-surface transition-colors"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="text-on-tertiary-container hover:text-on-surface transition-colors"
              href="#"
            >
              Brand Kit
            </a>
            <a
              className="text-on-tertiary-container hover:text-on-surface transition-colors"
              href="#"
            >
              Terms of Service
            </a>
          </div>
          <div className="text-on-tertiary-container font-label-sm text-label-sm">
            © 2026 Neon Velocity. All rights reserved.
          </div>
        </div>
      </div>
  )
}

export default Footer