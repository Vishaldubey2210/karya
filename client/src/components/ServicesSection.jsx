import {
  Globe,
  BrainCircuit,
  TrendingUp,
  Palette,
  Workflow,
  Code2,
} from 'lucide-react';

const SERVICES = [
  {
    icon: Globe,
    title: 'Web Development',
    description:
      'High-speed, accessible web applications engineered with modern React architectures, clean semantics, and resilient deployment pipelines.',
  },
  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    description:
      'Custom LLM integrations, predictive analytics, and intelligent workflow assistants tailored to real operational data.',
  },
  {
    icon: TrendingUp,
    title: 'SEO & Digital Marketing',
    description:
      'Technical SEO audits, structured schema markup, Core Web Vitals optimization, and search strategies built for sustainable organic growth.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description:
      'Research-backed interface systems with clear visual hierarchy, responsive layouts, and frictionless user journeys.',
  },
  {
    icon: Workflow,
    title: 'Business Automation',
    description:
      'End-to-end API integrations, CRM synchronization, and automated reporting that eliminate repetitive manual tasks.',
  },
  {
    icon: Code2,
    title: 'Full Stack Development',
    description:
      'Production MERN platforms combining Express REST APIs, MongoDB data modeling, and hardened authentication.',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#101828] sm:text-4xl">
            Capabilities built for modern digital teams
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#475467]">
            From initial product architecture to search visibility and automation, every engagement is designed for long-term maintainability.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="group rounded-xl border border-[#E2E8F0] bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#3867FF]/50 hover:shadow-lg hover:shadow-[#3867FF]/5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#3867FF]/10 text-[#3867FF] transition-colors duration-200 group-hover:bg-[#3867FF] group-hover:text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-[#101828]">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475467]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

