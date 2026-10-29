export default function TrustCredibilityBar() {
  return (
    <section
      aria-label="Trust and Credibility"
      className="py-16 md:py-20 bg-white border-b border-slate-200 relative overflow-hidden"
    >
      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group p-6 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-indigo-200 shadow-xs hover:shadow-lg hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300 ease-out flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white border border-amber-200/80 bg-amber-50/40 group-hover:border-amber-300 group-hover:bg-amber-50 flex items-center justify-center text-amber-600 text-2xl flex-shrink-0 shadow-xs group-hover:scale-110 transition-all duration-300">
              ⚡
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-950 transition-colors" style={{ color: '#0f172a' }}>
                End-to-End Delivery
              </h3>
              <p className="text-xs leading-relaxed font-normal mt-1.5" style={{ color: '#334155' }}>
                Structured execution from initial requirements and architecture to production-ready deliverables.
              </p>
            </div>
          </div>

          <div className="group p-6 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-indigo-200 shadow-xs hover:shadow-lg hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300 ease-out flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white border border-teal-200/80 bg-teal-50/40 group-hover:border-teal-300 group-hover:bg-teal-50 flex items-center justify-center text-teal-600 text-2xl flex-shrink-0 shadow-xs group-hover:scale-110 transition-all duration-300">
              🎓
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-950 transition-colors" style={{ color: '#0f172a' }}>
                Guided Comprehension
              </h3>
              <p className="text-xs leading-relaxed font-normal mt-1.5" style={{ color: '#334155' }}>
                We walk you through every module, paper section, and code commit so you understand how it was built.
              </p>
            </div>
          </div>

          <div className="group p-6 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-indigo-200 shadow-xs hover:shadow-lg hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300 ease-out flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white border border-slate-300/80 bg-slate-100/60 group-hover:border-slate-400 group-hover:bg-slate-100 flex items-center justify-center text-[#00163d] text-2xl flex-shrink-0 shadow-xs group-hover:scale-110 transition-all duration-300">
              🛠️
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-950 transition-colors" style={{ color: '#0f172a' }}>
                Multi-Stack Expertise
              </h3>
              <p className="text-xs leading-relaxed font-normal mt-1.5" style={{ color: '#334155' }}>
                Specialized teams for full-stack engineering, academic research, UI/UX design, and digital growth.
              </p>
            </div>
          </div>

          <div className="group p-6 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-indigo-200 shadow-xs hover:shadow-lg hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300 ease-out flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white border border-teal-200/80 bg-teal-50/40 group-hover:border-teal-300 group-hover:bg-teal-50 flex items-center justify-center text-teal-600 text-2xl flex-shrink-0 shadow-xs group-hover:scale-110 transition-all duration-300">
              🔒
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-950 transition-colors" style={{ color: '#0f172a' }}>
                Transparent &amp; Confidential
              </h3>
              <p className="text-xs leading-relaxed font-normal mt-1.5" style={{ color: '#334155' }}>
                Clear scope definitions, defined revision policies, and strict NDA-level project confidentiality.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
