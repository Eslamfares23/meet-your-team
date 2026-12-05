import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  HeartHandshake, 
  Compass, 
  Star, 
  Layers, 
  Clock, 
  Check, 
  ChevronRight 
} from 'lucide-react';
import MatchScoreBadge from '../components/MatchScoreBadge';
import { getInitialsAvatar } from '../lib/avatar';

export default function LandingPage() {
  const { navigateTo } = useApp();

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(124,58,237,0.12),rgba(255,255,255,0))]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            {/* Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold mb-6 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              <span>Next-Gen Team Formation for University & Hackathon Projects</span>
            </div>

            {/* Slogan & Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy-900 tracking-tight leading-[1.15] mb-6">
              Don’t just find teammates. <br />
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Build the right team.
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-navy-600 mb-8 leading-relaxed max-w-2xl mx-auto">
              MeetYourTeam connects students based on technical skills, commitment hours, working style, and complementary roles to ensure your next academic project or startup thrives.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-12">
              <button
                onClick={() => navigateTo('matching_results')}
                className="w-full sm:w-auto px-6 py-3.5 bg-purple-600 text-white font-semibold text-sm rounded-xl hover:bg-purple-700 active:scale-95 transition-all shadow-md shadow-purple-600/25 flex items-center justify-center gap-2"
              >
                <span>Find Compatible Teammates</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => navigateTo('dashboard')}
                className="w-full sm:w-auto px-6 py-3.5 bg-white text-navy-800 font-semibold text-sm rounded-xl hover:bg-slate-50 border border-slate-300 shadow-xs flex items-center justify-center gap-2"
              >
                <span>Launch Student Dashboard</span>
              </button>

              <button
                onClick={() => navigateTo('admin_overview')}
                className="w-full sm:w-auto px-5 py-3.5 bg-navy-900 text-white font-semibold text-sm rounded-xl hover:bg-navy-800 transition-colors flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-purple-400" />
                <span>Admin View</span>
              </button>
            </div>

            {/* Trust Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto pt-6 border-t border-slate-200/80">
              <div>
                <div className="text-2xl font-extrabold text-navy-900">14,800+</div>
                <div className="text-xs font-medium text-navy-500">Active Students</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-navy-900">91.4%</div>
                <div className="text-xs font-medium text-navy-500">Project Match Rate</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-navy-900">2,940+</div>
                <div className="text-xs font-medium text-navy-500">Formed Teams</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-navy-900">40+</div>
                <div className="text-xs font-medium text-navy-500">Top Universities</div>
              </div>
            </div>
          </div>

          {/* Interactive Preview Mockup Card */}
          <div className="mt-14 max-w-4xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-elevated p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-center justify-between pb-6 border-b border-slate-100 gap-4">
              <div>
                <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Live Synergy Algorithm Demo
                </span>
                <h3 className="text-lg font-bold text-navy-900 mt-1">
                  Team "NeuroPulse" Compatibility Breakdown
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <MatchScoreBadge score={94} size="lg" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-xs font-bold text-navy-400 uppercase tracking-wider mb-2">
                  Role Distribution
                </div>
                <p className="text-sm font-semibold text-navy-900 mb-1">0% Role Overlap</p>
                <p className="text-xs text-navy-500">Fullstack Dev + Product Designer + Backend Systems Architect.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-xs font-bold text-navy-400 uppercase tracking-wider mb-2">
                  Availability Synergy
                </div>
                <p className="text-sm font-semibold text-navy-900 mb-1">11.5 Synchronous Hrs</p>
                <p className="text-xs text-navy-500">Peak overlap on Mon/Wed evenings and 4h dedicated Saturday sprints.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-xs font-bold text-navy-400 uppercase tracking-wider mb-2">
                  Skill Coverage
                </div>
                <p className="text-sm font-semibold text-navy-900 mb-1">100% Core Stack</p>
                <p className="text-xs text-navy-500">React, TypeScript, FastAPI, Figma, and Postgres all covered by leads.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. How It Works */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-xs font-bold text-purple-700 uppercase tracking-wider mb-2">
              Simple 3-Step Process
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-navy-900">
              From individual skills to a cohesive dream team
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 relative">
              <div className="w-10 h-10 rounded-xl bg-purple-600 text-white font-bold flex items-center justify-center mb-4 text-sm shadow-sm">
                01
              </div>
              <h3 className="text-base font-bold text-navy-900 mb-2">Build Your Synergy Profile</h3>
              <p className="text-xs text-navy-600 leading-relaxed">
                Add your technical proficiencies, portfolio links, weekly commitment hours, and preferred roles (e.g. Lead Frontend, ML Architect).
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 relative">
              <div className="w-10 h-10 rounded-xl bg-navy-900 text-white font-bold flex items-center justify-center mb-4 text-sm shadow-sm">
                02
              </div>
              <h3 className="text-base font-bold text-navy-900 mb-2">Match by Compatibility</h3>
              <p className="text-xs text-navy-600 leading-relaxed">
                Our algorithm scores candidates across technical balance, schedule overlaps, and working preferences so you avoid free-riders.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 relative">
              <div className="w-10 h-10 rounded-xl bg-purple-700 text-white font-bold flex items-center justify-center mb-4 text-sm shadow-sm">
                03
              </div>
              <h3 className="text-base font-bold text-navy-900 mb-2">Collaborate in Workspace</h3>
              <p className="text-xs text-navy-600 leading-relaxed">
                Jump straight into an active team room with built-in Kanban boards, milestones, deadlines, and shared announcements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Features */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-purple-700 uppercase tracking-wider mb-2">
              Engineered For Results
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-navy-900">
              Everything students need to succeed together
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-subtle hover:shadow-elevated transition-all">
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-navy-900 mb-1.5">Synergy Matching</h4>
              <p className="text-xs text-navy-600 leading-relaxed">
                Multi-factor scoring that pairs complementary skills rather than duplicate competencies.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-subtle hover:shadow-elevated transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-navy-900 mb-1.5">Availability Overlap</h4>
              <p className="text-xs text-navy-600 leading-relaxed">
                Visualize weekly schedule compatibility and identify dedicated synchronous sprint blocks.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-subtle hover:shadow-elevated transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <Layers className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-navy-900 mb-1.5">Skill Gap Analysis</h4>
              <p className="text-xs text-navy-600 leading-relaxed">
                Radar charts detect missing roles (e.g., DevOps, UI design) before you start building.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-subtle hover:shadow-elevated transition-all">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-navy-900 mb-1.5">Team Workspace</h4>
              <p className="text-xs text-navy-600 leading-relaxed">
                Kanban task boards, shared milestone deadlines, and progress tracking in one clean hub.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Testimonials */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-xs font-bold text-purple-700 uppercase tracking-wider mb-2">
              Student Stories
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-navy-900">
              Trusted by builders from top university programs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <p className="text-xs text-navy-700 leading-relaxed mb-6 italic">
                  "Finding a reliable backend developer for our senior CS capstone used to be pure luck. MeetYourTeam matched us with Marcus in 2 days and we aced the final pitch!"
                </p>
              </div>
              <div className="flex items-center gap-3">
                <img
                  src={getInitialsAvatar("Alex Rivera")}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="text-xs font-bold text-navy-900">Alex Rivera</div>
                  <div className="text-[11px] text-purple-700">Stanford University • Senior</div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <p className="text-xs text-navy-700 leading-relaxed mb-6 italic">
                  "The skill radar was an eye opener. We realized none of us knew DevOps, matched with David who automated our AWS deployment, and won 1st place at TreeHacks."
                </p>
              </div>
              <div className="flex items-center gap-3">
                <img
                  src={getInitialsAvatar("Elena Rostova")}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="text-xs font-bold text-navy-900">Elena Rostova</div>
                  <div className="text-[11px] text-purple-700">UC Berkeley • HCI & Design</div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <p className="text-xs text-navy-700 leading-relaxed mb-6 italic">
                  "As a product person who codes a bit of React, I needed an ML specialist who was actually passionate about healthcare datasets. Aaliyah was the perfect match."
                </p>
              </div>
              <div className="flex items-center gap-3">
                <img
                  src={getInitialsAvatar("Sophia Lindqvist")}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="text-xs font-bold text-navy-900">Sophia Lindqvist</div>
                  <div className="text-[11px] text-purple-700">Univ of Michigan • Engineering</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA Section */}
      <section className="py-20 bg-navy-950 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Ready to build a high-performing project team?
          </h2>
          <p className="text-navy-300 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
            Join thousands of university students building impactful academic capstones, hackathon projects, and startups.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => navigateTo('register')}
              className="w-full sm:w-auto px-6 py-3.5 bg-purple-600 text-white font-semibold text-sm rounded-xl hover:bg-purple-700 transition-colors shadow-lg shadow-purple-600/30"
            >
              Get Started for Free
            </button>
            <button
              onClick={() => navigateTo('explore_projects')}
              className="w-full sm:w-auto px-6 py-3.5 bg-navy-900 text-white font-semibold text-sm rounded-xl hover:bg-navy-800 border border-navy-700 transition-colors"
            >
              Browse Open Projects
            </button>
          </div>
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-navy-900 text-white flex items-center justify-center font-bold text-sm">
                <Users className="w-4 h-4 text-purple-400" />
              </div>
              <span className="font-extrabold text-navy-900 text-base">
                MeetYour<span className="text-purple-600">Team</span>
              </span>
              <span className="text-xs text-navy-400 ml-2">
                "Don't just find teammates. Build the right team."
              </span>
            </div>

            <div className="flex items-center gap-6 text-xs text-navy-600">
              <button onClick={() => navigateTo('explore_projects')} className="hover:text-purple-700">Explore</button>
              <button onClick={() => navigateTo('matching_results')} className="hover:text-purple-700">Matching</button>
              <button onClick={() => navigateTo('workspace')} className="hover:text-purple-700">Workspace</button>
              <button onClick={() => navigateTo('admin_overview')} className="hover:text-purple-700">Admin</button>
              <button onClick={() => navigateTo('login')} className="hover:text-purple-700">Sign In</button>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-navy-400 gap-4">
            <div>© 2026 MeetYourTeam Technologies Inc. Academic SaaS Platform. All rights reserved.</div>
            <div className="flex gap-4">
              <span className="hover:text-navy-600 cursor-pointer">Privacy Policy</span>
              <span className="hover:text-navy-600 cursor-pointer">Terms of Service</span>
              <span className="hover:text-navy-600 cursor-pointer">University Partner API</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

