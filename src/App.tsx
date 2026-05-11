"use client"
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ChevronRight, ArrowUpRight, Menu, X, Users, Lightbulb, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const navLinks = [
  { name: 'About', href: '#' },
  { name: 'Services', href: '#' },
  { name: 'Insights', href: '#' },
  { name: 'Our Team', href: '#' },
];

const features = [
  {
    title: 'Strategic Planning',
    description: 'We help you navigate complex markets with data-driven strategies.',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800&h=600&auto=format&fit=crop',
    icon: <Lightbulb className="w-5 h-5" />,
  },
  {
    title: 'Market Analysis',
    description: 'In-depth research to identify growth opportunities and risks.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=800&h=600&auto=format&fit=crop',
    icon: <TrendingUp className="w-5 h-5" />,
  },
  {
    title: 'Team Empowerment',
    description: 'Building strong internal capabilities for sustainable success.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&h=600&auto=format&fit=crop',
    icon: <Users className="w-5 h-5" />,
  },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans border-8 border-white p-4 md:p-8 lg:p-12 selection:bg-brand-accent selection:text-white bg-brand-bg">
      {/* Navigation */}
      <nav className="flex justify-between items-baseline mb-16 md:mb-24">
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold tracking-tighter uppercase">Clsed.</div>
        </div>

        <div className="hidden md:flex items-center gap-12 text-[11px] font-semibold uppercase tracking-[0.2em]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="opacity-40 hover:opacity-100 transition-opacity border-b border-transparent hover:border-brand-ink pb-1"
            >
              {link.name}
            </a>
          ))}
          <button className="px-8 py-3 bg-brand-ink text-white rounded-full text-[10px] font-bold uppercase tracking-widest transition-transform active:scale-95">
            Contact Us
          </button>
        </div>

        <button 
          className="md:hidden p-2 text-brand-ink"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Main Content Layout */}
      <main className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Column 1: Hero & Features */}
        <div className="col-span-1 md:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] mb-6 block text-brand-muted">Strategic Advising / Global Perspective</span>
            <h1 className="text-6xl sm:text-7xl lg:text-[112px] leading-[0.88] font-serif italic tracking-tight mb-12">
              Expert solutions <br />
              <span className="text-brand-accent">for bold visions.</span>
            </h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 mb-24">
              <div>
                <p className="text-lg leading-relaxed text-[#4A4A48]">
                  We provide the clarity, strategy, and execution needed to transform your business in an ever-changing landscape. Our approach bridges the gap between legacy operations and future-ready infrastructure.
                </p>
              </div>
              <div className="pt-2">
                <button className="px-8 py-4 bg-brand-ink text-white rounded-full text-[11px] font-bold uppercase tracking-widest flex items-center gap-3 group transition-all hover:scale-105">
                  Discover Our Story
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                className="group"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-6 bg-brand-block relative">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 p-2 bg-white/90 backdrop-blur rounded-xl text-brand-ink">
                    {feature.icon}
                  </div>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif italic text-2xl">{feature.title}</h3>
                  <ArrowUpRight className="w-4 h-4 text-brand-muted group-hover:text-brand-ink transition-colors" />
                </div>
                <p className="text-xs leading-relaxed text-brand-muted mb-4">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Column 2: Stats & Philosophy */}
        <div className="col-span-1 md:col-span-4 md:border-l md:border-brand-border md:pl-12 h-full flex flex-col justify-between">
          <div>
            <div className="mb-16">
              <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-4">Studio Philosophy</div>
              <p className="text-sm leading-7 text-[#666562]">
                Every pixel is considered. We reject the template-driven approach of traditional firms and embrace the intentional. Our methodology is rooted in the belief that utility and beauty are not mutually exclusive.
              </p>
            </div>
            
            <div className="space-y-12 mb-16">
              {[
                { val: '15+', label: 'Years Experience' },
                { val: '500+', label: 'Trusted Partners' },
                { val: '24', label: 'Global Offices' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-4xl font-serif mb-1">{stat.val}</div>
                  <div className="text-[10px] uppercase tracking-widest font-bold text-brand-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-brand-block p-8 rounded-[2.5rem]">
            <p className="text-[11px] leading-5 uppercase tracking-tighter font-medium">
              "Strategy is not the consequence of planning, but the opposite: its starting point."
            </p>
            <span className="text-[9px] mt-4 block opacity-50 font-bold tracking-widest uppercase">— HENRY MINTZBERG / ARCHIVE</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-24 pt-8 border-t border-brand-border flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em]">
        <div className="flex gap-8">
          <span className="hover:text-brand-accent cursor-pointer transition-colors">Zurich</span>
          <span className="hover:text-brand-accent cursor-pointer transition-colors">Singapore</span>
          <span className="hover:text-brand-accent cursor-pointer transition-colors">London</span>
        </div>
        
        <div className="text-brand-muted order-first md:order-last">
          © 2026 CLSED CONSULTING — EST. 2020
        </div>
      </footer>
    </div>
  );
}
