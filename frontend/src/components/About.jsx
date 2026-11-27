'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, BookOpen, Cloud, Users, FileDown, Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { downloadCv } from '../utils/cvDownload';
import toast from 'react-hot-toast';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

const cards = [
  {
    icon: GraduationCap,
    color: 'emerald',
    title: 'BS Computer Science',
    body: 'University of Peshawar Class of 2026. Strong foundation in software engineering, data structures, algorithms, and system design.',
  },
  {
    icon: Briefcase,
    color: 'sky',
    title: 'Enterprise SaaS Architect',
    body: 'Full-stack builder architecting specialized enterprise SaaS platforms from scratch, including EduNexa (School Management System) and PharmaLogic (Pharmacy POS & ERP).',
  },
  {
    icon: Users,
    color: 'violet',
    title: 'Workshops & Camps',
    body: 'Attended multiple coding camps, workshops, and tech seminars staying connected with the developer community and sharpening practical skills.',
  },
  {
    icon: Cloud,
    color: 'amber',
    title: 'Cloud & AWS Deployment',
    body: 'Deploying scalable applications with AWS, containerization, CI/CD pipelines, and robust cloud infrastructure.',
  },
  {
    icon: BookOpen,
    color: 'rose',
    title: 'Passionate Reader',
    body: "Books are a big part of my life from tech and self-improvement to history and philosophy. I believe great developers are great thinkers first.",
  },
];

const colorMap = {
  emerald: {
    icon: 'bg-emerald-500/10 text-emerald-500',
    border: 'hover:border-emerald-500/30 dark:hover:border-emerald-500/20',
    tag: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
  sky: {
    icon: 'bg-sky-500/10 text-sky-500',
    border: 'hover:border-sky-500/30 dark:hover:border-sky-500/20',
    tag: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
  },
  violet: {
    icon: 'bg-violet-500/10 text-violet-500',
    border: 'hover:border-violet-500/30 dark:hover:border-violet-500/20',
    tag: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  },
  amber: {
    icon: 'bg-amber-500/10 text-amber-500',
    border: 'hover:border-amber-500/30 dark:hover:border-amber-500/20',
    tag: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  },
  rose: {
    icon: 'bg-rose-500/10 text-rose-500',
    border: 'hover:border-rose-500/30 dark:hover:border-rose-500/20',
    tag: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  },
};

const About = () => {

  return (
    <section
      id="about"
      className="relative py-12 sm:py-16 px-4 sm:px-8 md:px-10 bg-transparent overflow-hidden transition-colors duration-300"
    >
      {/* Background blobs — drift with scroll */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[400px] rounded-full bg-violet/[0.05] dark:bg-violet/[0.08] blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-gold/[0.05] dark:bg-gold/[0.06] blur-[100px]" />
      </div>

      <div className="relative z-10 w-full mx-auto">

        {/* ── Heading ── */}
        <motion.div {...fadeUp()} className="text-center mb-16">
          <span className="inline-block text-gold text-xs font-medium tracking-[0.25em] uppercase mb-4">
            — About Me —
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-ink dark:text-[#f3efe4] leading-tight">
            The Person Behind
            <br />
            <span className="italic text-gold">the Code</span>
          </h2>
        </motion.div>

        {/* ── Intro block ── */}
        <motion.div {...fadeUp(0.1)} className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-lg sm:text-xl text-slate-600 dark:text-[#c3bde0] leading-relaxed">
            I&apos;m <span className="text-ink dark:text-[#f3efe4] font-bold">Nabil Ahmad</span> a MERN Stack Web Developer with 3+ years of experience who
            genuinely enjoys building things on the web. I turn ideas into fast, clean, and scalable
            applications. Outside of code, I&apos;m always reading, learning something new, or exploring what&apos;s
            coming next in tech.
          </p>
        </motion.div>

        {/* ── Cards grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map(({ icon: Icon, color, title, body }, i) => {
            const c = colorMap[color];
            return (
              <motion.div
                key={title}
                {...fadeUp(0.05 * i)}
                whileHover={{ y: -6, rotate: i % 2 === 0 ? -1.5 : 1.5, scale: 1.015 }}
                className={`group relative bg-white dark:bg-[#151228]/70
                  border border-slate-200 dark:border-[#2a2450]
                  ${c.border}
                  rounded-2xl p-6
                  shadow-sm shadow-slate-200/50 dark:shadow-black/20
                  hover:shadow-lg dark:hover:shadow-black/40
                  transition-all duration-300
                  ${i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                {/* Icon */}
                <div className={`w-11 h-11 rounded-full flex items-center justify-center mb-4 ${c.icon}`}>
                  <Icon size={20} strokeWidth={2} />
                </div>

                {/* Title */}
                <h4 className="font-display text-ink dark:text-[#f3efe4] text-base mb-2 leading-snug">
                  {title}
                </h4>

                {/* Body */}
                <p className="text-slate-600 dark:text-[#a79fc9] text-sm leading-relaxed">
                  {body}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* ── Recruiter Fast-Track Snapshot ── */}
        <motion.div {...fadeUp(0.25)} className="mt-12">
          <div className="bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-[#131024] dark:via-[#17142d] dark:to-[#100e20] border border-slate-200 dark:border-[#2a2450] rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  RECRUITER &amp; HIRING FAST-TRACK
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#f3efe4]">
                  Ready to add a senior product-minded engineer to your team?
                </h3>
                <p className="text-sm text-slate-600 dark:text-[#a79fc9] leading-relaxed">
                  3+ years building high-concurrency MERN web platforms, multi-tenant SaaS architectures (EduNexa &amp; PharmaLogic), and AWS cloud infrastructure. Available for Full-Time, Contract, On-site, Hybrid, or Remote roles worldwide.
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-slate-700 dark:text-[#d3cde8] font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-emerald-500" /> Immediate Availability
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-emerald-500" /> Relocation Open (Worldwide)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-emerald-500" /> Direct Production Experience
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
                <button
                  type="button"
                  onClick={async () => {
                    const tid = toast.loading('Downloading verified resume...');
                    try {
                      await downloadCv();
                      toast.success('Resume downloaded successfully!', { id: tid });
                    } catch {
                      toast.error('Resume download failed', { id: tid });
                    }
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-gold text-slate-950 hover:bg-gold-soft active:scale-95 transition-all shadow-md shadow-gold/20 cursor-pointer text-center"
                >
                  <FileDown size={17} strokeWidth={2.4} />
                  <span>Download Resume (PDF)</span>
                </button>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm border-2 border-slate-300 dark:border-[#3a3560] text-slate-800 dark:text-[#e5e1f2] hover:border-gold hover:text-gold active:scale-95 transition-all text-center cursor-pointer"
                >
                  <Mail size={16} strokeWidth={2.2} />
                  <span>Schedule Interview</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Bottom quote strip ── */}
        <motion.div {...fadeUp(0.3)} className="mt-14 text-center">
          <div className="inline-block px-6 py-4 rounded-2xl
            bg-gold/[0.06] dark:bg-gold/[0.08]
            border border-gold/20 dark:border-gold/15"
          >
            <p className="font-display text-ink dark:text-[#e5e1f2] text-base sm:text-lg italic">
              &quot;I don&apos;t just write code I build experiences that solve real problems.&quot;
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
