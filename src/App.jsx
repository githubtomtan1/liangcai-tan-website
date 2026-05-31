import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  Cpu,
  Database,
  FileText,
  Mail,
  MapPin,
  ExternalLink,
  Award,
  Briefcase,
  GraduationCap,
  ShieldCheck,
  Settings,
  Zap,
  Image as ImageIcon,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// IMPORTANT DEPLOYMENT NOTE
// Put the edited portrait file in your project's public folder as:
//   public/liangcai-tan-profile.png
// Then this path will work in Vite, Next.js, Vercel, Netlify, and the canvas preview.
// Do not import the image from ./assets unless the file definitely exists there.
const profilePhotoPath = '/liangcai-tan-profile.JPEG';

const siteConfig = {
  displayName: 'Liangcai Tan',
  initials: 'LT',
  email: 'liangcai.tan@gmail.com',
  location: 'San Francisco Bay Area, California',
  title: 'Ph.D., P.E. | AI & Engineering Systems',
  heroTitle: 'Building useful AI for complex real-world engineering systems.',
};

// Lightweight self-checks for the data used by the page. These are intentionally
// simple so they can run in any browser/build environment without a test runner.
export const pageSelfTests = [
  {
    name: 'uses legal name only',
    pass: siteConfig.displayName === 'Liangcai Tan' && !siteConfig.displayName.includes('Tom'),
  },
  {
    name: 'profile image uses public path',
    pass: profilePhotoPath.startsWith('/') && profilePhotoPath.endsWith('.png'),
  },
  {
    name: 'email is present',
    pass: siteConfig.email.includes('@'),
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const Section = ({ id, eyebrow, title, children }) => (
  <section id={id} className="scroll-mt-24 py-16 md:py-24">
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55 }}
      variants={fadeUp}
      className="mx-auto max-w-6xl px-5 md:px-8"
    >
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </motion.div>
  </section>
);

const Pill = ({ children }) => (
  <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-sm text-slate-700 shadow-sm backdrop-blur">
    {children}
  </span>
);

const ProjectCard = ({ icon: Icon, title, children }) => (
  <Card className="group h-full rounded-3xl border-slate-200/80 bg-white/80 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-xl">
    <CardContent className="p-6">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-md transition group-hover:scale-105">
        <Icon size={22} />
      </div>
      <h3 className="text-xl font-semibold text-slate-950">{title}</h3>
      <p className="mt-3 leading-7 text-slate-700">{children}</p>
    </CardContent>
  </Card>
);

const TimelineItem = ({ role, org, years, children }) => (
  <div className="relative border-l border-slate-200 pl-6">
    <div className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-slate-950 shadow" />
    <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
      <h3 className="text-lg font-semibold text-slate-950">{role}</h3>
      <span className="text-sm font-medium text-slate-500">{years}</span>
    </div>
    <p className="mt-1 font-medium text-slate-700">{org}</p>
    <p className="mt-3 leading-7 text-slate-700">{children}</p>
  </div>
);

const Publication = ({ children }) => (
  <li className="rounded-2xl border border-slate-200 bg-white/70 p-4 leading-7 text-slate-700 shadow-sm">
    {children}
  </li>
);

const ProfileImage = () => {
  const [imageFailed, setImageFailed] = React.useState(false);

  if (imageFailed) {
    return (
      <div className="flex h-[430px] w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-8 text-center text-white">
        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-white/10 text-3xl font-semibold shadow-xl">
          {siteConfig.initials}
        </div>
        <p className="mt-5 text-lg font-semibold">{siteConfig.displayName}</p>
        <p className="mt-2 max-w-xs text-sm leading-6 text-white/65">
          Add your edited portrait to <span className="font-mono text-white">public/liangcai-tan-profile.png</span> to show it here.
        </p>
        <ImageIcon className="mt-5 text-white/35" size={28} />
      </div>
    );
  }

  return (
    <img
      src={profilePhotoPath}
      alt={siteConfig.displayName}
      className="aspect-[4/5] w-full object-cover object-[center_25%]"
      onError={() => setImageFailed(true)}
    />
  );
};

export default function LiangcaiTanAIResearchWebsite() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e0f2fe,transparent_32%),radial-gradient(circle_at_top_right,#ede9fe,transparent_34%),linear-gradient(to_bottom,#ffffff,#f8fafc)] text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-sm font-bold text-white shadow-md">
              {siteConfig.initials}
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight text-slate-950">
                {siteConfig.displayName}
              </p>
              <p className="text-xs text-slate-500">
                {siteConfig.title}
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a className="hover:text-slate-950" href="#about">About</a>
            <a className="hover:text-slate-950" href="#ai">AI Work</a>
            <a className="hover:text-slate-950" href="#experience">Experience</a>
            <a className="hover:text-slate-950" href="#publications">Publications</a>
            <a className="hover:text-slate-950" href="#contact">Contact</a>
          </nav>

          <Button asChild className="hidden rounded-full bg-slate-950 px-5 hover:bg-slate-800 md:inline-flex">
            <a href="#contact">Connect</a>
          </Button>
        </div>
      </header>

      <main id="home">
        <section className="relative overflow-hidden pb-16 pt-20 md:pb-24 md:pt-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.1fr_0.9fr] md:px-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.65 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/75 px-4 py-2 text-sm text-slate-700 shadow-sm backdrop-blur">
                <Zap size={16} /> AI, controls, energy systems, and domain-specific model evaluation
              </div>

              <h1 className="text-5xl font-semibold tracking-tight text-slate-950 md:text-7xl">
                {siteConfig.heroTitle}
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-700 md:text-xl">
                I am an engineering scientist and AI/control systems practitioner with 29+ years of experience across neuro-fuzzy control, building performance, data-center optimization, software-enabled automation, environmental monitoring, and applied machine learning.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild className="rounded-full bg-slate-950 px-6 py-6 text-base hover:bg-slate-800">
                  <a href="#ai">Explore AI Work <ArrowRight className="ml-2" size={18} /></a>
                </Button>
                <Button asChild variant="outline" className="rounded-full border-slate-300 bg-white/80 px-6 py-6 text-base">
                  <a href="#contact">Contact Me</a>
                </Button>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                <Pill>Neuro-fuzzy control</Pill>
                <Pill>LLM integration</Pill>
                <Pill>AutoML</Pill>
                <Pill>Data-center optimization</Pill>
                <Pill>Energy simulation</Pill>
                <Pill>Evaluation frameworks</Pill>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div className="relative">
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-sky-200 via-indigo-200 to-slate-200 blur-2xl" />
                <Card className="relative overflow-hidden rounded-[2rem] border-slate-200 bg-white/85 shadow-2xl backdrop-blur">
                  <CardContent className="p-0">
                    <ProfileImage />
                    <div className="p-6">
                      <h2 className="text-3xl font-semibold text-slate-950">{siteConfig.displayName}</h2>
                      <p className="mt-2 text-slate-600">Ph.D., P.E. | AI, Controls & Building Performance</p>

                      <div className="mt-6 grid grid-cols-2 gap-4">
                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                          <p className="text-3xl font-semibold text-slate-950">29+</p>
                          <p className="mt-1 text-sm text-slate-600">Years of technical experience</p>
                        </div>
                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                          <p className="text-3xl font-semibold text-slate-950">40+</p>
                          <p className="mt-1 text-sm text-slate-600">Selected publications</p>
                        </div>
                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                          <p className="text-3xl font-semibold text-slate-950">7+</p>
                          <p className="mt-1 text-sm text-slate-600">Issued / pending patents</p>
                        </div>
                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                          <p className="text-3xl font-semibold text-slate-950">1999</p>
                          <p className="mt-1 text-sm text-slate-600">Ph.D. in neuro-fuzzy HVAC control</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </section>

        <Section id="about" eyebrow="About" title="A nontraditional AI path grounded in real systems.">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
            <Card className="rounded-3xl border-slate-200 bg-white/80 shadow-sm">
              <CardContent className="p-6">
                <div className="space-y-5 text-slate-700">
                  <div className="flex gap-3"><GraduationCap className="mt-1 shrink-0" size={20} /><span>Ph.D. in Mechanical Engineering, Tongji University</span></div>
                  <div className="flex gap-3"><Award className="mt-1 shrink-0" size={20} /><span>Licensed Professional Mechanical Engineer in California</span></div>
                  <div className="flex gap-3"><Briefcase className="mt-1 shrink-0" size={20} /><span>Senior building performance, energy, and intelligent control systems leader</span></div>
                  <div className="flex gap-3"><MapPin className="mt-1 shrink-0" size={20} /><span>{siteConfig.location}</span></div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-5 text-lg leading-8 text-slate-700">
              <p>
                My career began with AI-based control research in the 1990s and evolved through building science, data-center energy platforms, machine learning, intelligent sensors, automation, and AI-enabled document analysis.
              </p>
              <p>
                I focus on translating complex domain expertise into measurable workflows: simulation environments, control objectives, evaluation criteria, data-quality rules, failure-mode analysis, and software systems that can support practical decision-making.
              </p>
              <p>
                Today, my work sits at the intersection of AI model usefulness, engineering domain expertise, intelligent controls, and real-world evaluation. I am especially interested in how advanced AI systems can become more reliable and useful for energy, infrastructure, building operations, data centers, and industrial systems.
              </p>
            </div>
          </div>
        </Section>

        <Section id="ai" eyebrow="AI & Intelligent Systems" title="Selected work across AI, control, simulation, and evaluation.">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <ProjectCard icon={Brain} title="Neuro-Fuzzy Control Research">
              Ph.D. dissertation on digital simulation and experimental study of constant-temperature air-conditioning systems in large high-ceiling spaces using neural networks, fuzzy control, dynamic simulation, and performance evaluation.
            </ProjectCard>
            <ProjectCard icon={Database} title="AutoML for Data Centers">
              Worked with Fujitsu on automated machine learning workflows for data-center energy and environmental prediction, forecasting, and maintenance-management applications.
            </ProjectCard>
            <ProjectCard icon={FileText} title="LLM-Based Document Analysis">
              Integrated LLM models into platforms for AI-based energy contract review, structured extraction, and life-cycle cost analysis, with patent-pending work in this area.
            </ProjectCard>
            <ProjectCard icon={Cpu} title="Intelligent Monitoring Platforms">
              Led development of data-center energy and environmental monitoring platforms spanning hardware, sensors, gateways, software, server systems, client interfaces, and AI-enabled analytics.
            </ProjectCard>
            <ProjectCard icon={Settings} title="Simulation & Evaluation Environments">
              Built and validated simulation-based engineering environments for HVAC, ventilation, CFD, energy analysis, control strategies, and parametric model evaluation.
            </ProjectCard>
            <ProjectCard icon={ShieldCheck} title="QA, Validation & Failure Modes">
              Experienced in data review, measurement and verification, model validation, edge-case analysis, and converting expert judgment into measurable evaluation and quality-control criteria.
            </ProjectCard>
          </div>
        </Section>

        <Section id="experience" eyebrow="Experience" title="Engineering leadership with AI and applied systems depth.">
          <div className="space-y-9">
            <TimelineItem role="VP Engineering" org="Archimedes Controls Corp — San Jose, CA" years="2015–Present">
              Built data-center energy and environmental monitoring platforms; collaborated with LG and Fujitsu on energy optimization, AutoML forecasting, anomaly detection, AI-enhanced maintenance management, LLM integration, and product/platform expansion.
            </TimelineItem>
            <TimelineItem role="Energy Services Leader / Senior Building Performance Engineer" org="HDR Engineering Inc. — San Francisco, CA" years="2009–Present">
              Developed parametric modeling, data-driven design tools, building energy simulation models, standards-based analysis methods, life-cycle cost workflows, and performance validation for complex building and infrastructure projects.
            </TimelineItem>
            <TimelineItem role="Chief Technical Consultant" org="Brite Things Inc. — Pleasanton, CA" years="2015–2020">
              Oversaw software and hardware development for smart-building IoT systems using machine learning and artificial intelligence; authored patents in AI, products, and controls.
            </TimelineItem>
            <TimelineItem role="Research Assistant Professor / Project Manager" org="University of Nevada, Las Vegas" years="2004–2007">
              Led government-funded building science research, applied artificial neural networks to energy and load calculation, used geostatistical and statistical design methods, and managed multi-disciplinary research teams.
            </TimelineItem>
          </div>
        </Section>

        <Section id="patents" eyebrow="Patents & Technical Contributions" title="AI, sensing, controls, and intelligent platform inventions.">
          <div className="grid gap-5 md:grid-cols-2">
            {[
              'Automated machine learning based workflow for time-series forecasting — patent pending',
              'AI-based document and life-cycle cost analysis method for solar energy contracts — patent pending',
              'Adaptive CRAC master control method and system — issued patent',
              'Intelligent multi-channel wireless data acquisition gateway — issued patent',
              'Energy harvesting wireless AC current sensor — issued patent',
              'Battery-powered wireless long-life temperature and humidity sensor — issued patents',
              'Identifying electrical devices using artificial neural networks — prior patent application',
              'Artificial neural network based intelligent control software copyrights',
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-200 bg-white/75 p-5 leading-7 text-slate-700 shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </Section>

        <Section id="publications" eyebrow="Selected Publications" title="Research foundation in AI controls, CFD, building performance, and energy systems.">
          <ol className="grid list-decimal gap-4 pl-5 md:grid-cols-2">
            <Publication>Digital Simulation and Experimental Study of Constant Temperature Air Conditioning Systems Based on Neural Fuzzy Controls in Tall and Big Spaces. Ph.D. Dissertation, Tongji University, 1999.</Publication>
            <Publication>Neural Calculation Method of Air-Conditioning Loads. HV & AC, 1997.</Publication>
            <Publication>CFD Models and Field Measured Data from Large Enclosed Locomotive Facilities. ASHRAE Transactions, 2005.</Publication>
            <Publication>CFD-Based Parametric Study of Ventilation and Diesel Exhaust in Locomotive Facilities. ASHRAE Transactions, 2004.</Publication>
            <Publication>Findings of Field Survey for Thermal Comfort and Ventilation in US Office Buildings. Healthy Buildings, 2012.</Publication>
            <Publication>Energy Efficiency and Cost Effectiveness of Windows in Hot Summer and Cold Winter Zone in China. HV & AC, 2004.</Publication>
          </ol>
        </Section>

        <Section id="contact" eyebrow="Contact" title="Let’s connect.">
          <Card className="overflow-hidden rounded-[2rem] border-slate-200 bg-white/85 shadow-xl backdrop-blur">
            <CardContent className="grid gap-0 p-0 md:grid-cols-[1fr_0.9fr]">
              <div className="p-8 md:p-10">
                <h3 className="text-2xl font-semibold text-slate-950">
                  Interested in AI, engineering systems, and domain-specific evaluation?
                </h3>
                <p className="mt-4 max-w-2xl leading-8 text-slate-700">
                  I welcome conversations about AI model usefulness, engineering-domain training and evaluation, energy systems, intelligent controls, building performance, data-center optimization, and applied research collaborations.
                </p>

                <div className="mt-7 flex flex-col gap-3 text-slate-700">
                  <a className="inline-flex items-center gap-3 hover:text-slate-950" href={`mailto:${siteConfig.email}`}>
                    <Mail size={18} /> {siteConfig.email}
                  </a>
                  <span className="inline-flex items-center gap-3"><MapPin size={18} /> {siteConfig.location}</span>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild className="rounded-full bg-slate-950 px-6 py-6 hover:bg-slate-800">
                    <a href={`mailto:${siteConfig.email}`}>Email Me</a>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full border-slate-300 bg-white px-6 py-6">
                    <a href="#publications">View Publications <ExternalLink className="ml-2" size={16} /></a>
                  </Button>
                </div>
              </div>

              <div className="bg-slate-950 p-8 text-white md:p-10">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/55">Focus Areas</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    'AI evaluation',
                    'Reward/objective design',
                    'LLM workflows',
                    'AutoML',
                    'HVAC controls',
                    'Data centers',
                    'Energy modeling',
                    'CFD',
                    'Measurement & verification',
                    'Sensor platforms',
                    'Building automation',
                    'Domain expertise',
                  ].map((tag) => (
                    <span key={tag} className="rounded-full bg-white/10 px-3 py-1.5 text-sm text-white/85">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6">
                  <p className="text-lg font-semibold">Next updates</p>
                  <p className="mt-3 leading-7 text-white/70">
                    Add links to your downloadable resume, LinkedIn, Google Scholar, patent list, GitHub, and selected project pages before publishing.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Section>
      </main>

      <footer className="border-t border-slate-200 bg-white/70 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 text-sm text-slate-500 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} {siteConfig.displayName}. All rights reserved.</p>
          <p>AI · Controls · Energy Systems · Building Performance</p>
        </div>
      </footer>
    </div>
  );
}
