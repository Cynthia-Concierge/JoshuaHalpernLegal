import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Scale } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";

const STATS = [
  { value: "Since 2017", label: "Practicing corporate attorney" },
  { value: "$250M+", label: "Transactions closed" },
  { value: "500+", label: "Businesses protected" },
  { value: "28", label: "Entities under one general counsel engagement" },
];

const STORY = [
  {
    title: "I learned deals before I learned the law",
    paragraphs: [
      "Before law school, I worked at a car dealership. I started as a porter, washing and moving cars, and worked my way up to sales. It taught me how people negotiate, how trust gets built, and that nobody likes a surprise at the end of a deal.",
    ],
  },
  {
    title: "Then I trained at a big firm",
    paragraphs: [
      "I began my legal career in the corporate group of a large law firm, working on acquisitions, financings, entity structuring, and governance. I was also one of the first attorneys on the firm's expansion into a new market, representing software and technology companies.",
      "The training was excellent, and I still use it every day. But every call and email went on the clock, so clients thought twice before reaching out. The questions they held back were often the ones that mattered most.",
    ],
  },
  {
    title: "My dad showed me a different way",
    paragraphs: [
      "My dad has spent more than 60 years in the insurance business. His clients come to him about everything, not just insurance, because they trust him. After the big firm, I went to work alongside him and saw what that kind of relationship looks like up close.",
    ],
  },
  {
    title: "So I built Legal Halp",
    paragraphs: [
      "I wanted to give business owners both: the quality of a big firm and a lawyer who actually knows them. Today I serve as outside general counsel on one fixed monthly fee, handling contracts, deals, governance, real estate, and the decisions in between. No hourly billing, and no hesitating before you ask.",
    ],
  },
];

const EXPERIENCE = [
  {
    title: "Outside General Counsel",
    text: "Ongoing counsel for operating companies and multi-entity groups, including replacing an in-house role.",
  },
  {
    title: "Mergers, Acquisitions & Exits",
    text: "Business purchases and sales, equity deals, and partner buyouts, from letter of intent through closing.",
  },
  {
    title: "Entity Structuring & Governance",
    text: "Holding companies, restructurings, operating agreements, and ownership changes.",
  },
  {
    title: "Commercial Real Estate",
    text: "Holding structures, leases, and portfolio reviews for investors and operators.",
  },
];

const WORKING_WITH_ME = [
  {
    title: "You work with me",
    text: "No junior associates and no handoffs. I learn your business once, and you never have to explain it again.",
  },
  {
    title: "You know the fee first",
    text: "One fixed monthly fee, or a flat project fee quoted before any work begins.",
  },
  {
    title: "You get a straight answer",
    text: "Plain English, a clear recommendation, and the simplest solution that solves the problem.",
  },
];

const H2 = "text-3xl md:text-[2.75rem] font-extrabold text-slate-900 tracking-tight leading-tight";
const CRED_LABEL = "text-base font-bold text-blue-600 mb-2";

// `funnel` renders the /lawyeroncall/about copy for ad visitors: no links to the main
// site, the same menu as /lawyeroncall, and Book buttons that open the funnel's own form.
const About: React.FC<{ funnel?: boolean }> = ({ funnel = false }) => {
  const bookTo = funnel ? "/lawyeroncall" : "/contact";
  const bookState = funnel ? { book: true } : undefined;

  useEffect(() => {
    if (!funnel) return;
    try {
      sessionStorage.setItem("lh_funnel_about", "1");
    } catch {
      // storage unavailable: the funnel page just opens at the top
    }
  }, [funnel]);

  return (
  <div className={`min-h-screen bg-white text-slate-600 text-lg leading-relaxed ${funnel ? "pb-20 md:pb-0" : ""}`}>
    {funnel && (
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between h-16">
          <Link to="/lawyeroncall" state={{ section: "top" }} className="flex items-center">
            <img src="/logo.png" alt="Legal Halp" className="h-10" />
          </Link>
          {/* Same menu as /lawyeroncall; keep the two in sync */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/lawyeroncall/about"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-current="page"
              className="text-sm font-medium text-blue-600"
            >
              About Josh
            </Link>
            {[
              { id: "coverage", label: "What's Covered" },
              { id: "retainer", label: "Pricing" },
              { id: "how-it-works", label: "How It Works" },
              { id: "faq", label: "FAQ" },
            ].map((link) => (
              <Link
                key={link.id}
                to="/lawyeroncall"
                state={{ section: link.id }}
                className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            to={bookTo}
            state={bookState}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold px-5 py-2 rounded-lg shadow-sm hover:-translate-y-0.5 transition-all text-sm whitespace-nowrap"
          >
            Book a Consultation
          </Link>
        </div>
      </header>
    )}

    {/* Hero */}
    <section className="bg-slate-900 py-14 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 space-y-7">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 text-blue-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Scale className="w-4 h-4" />
              About Josh Halpern
            </div>
            <h1 className="text-4xl md:text-5xl xl:text-6xl font-black text-white leading-[1.1] tracking-[-0.02em]">
              <span className="block">Big-firm training.</span>
              <span className="block text-blue-400">Built for business owners.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-xl">
              I'm a corporate attorney and outside general counsel to operating
              companies, investors, and multi-entity groups. When you hire Legal
              Halp, you hire me.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to={bookTo}
                state={bookState}
                className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-8 rounded-xl transition-colors"
              >
                Book a Consultation
              </Link>
              {funnel ? (
                <Link
                  to="/lawyeroncall"
                  state={{ section: "retainer" }}
                  className="inline-flex items-center justify-center bg-white/10 hover:bg-white/15 text-white font-bold py-4 px-8 rounded-xl border border-white/20 transition-colors"
                >
                  See Plans & Pricing
                </Link>
              ) : (
                <a
                  href="#experience"
                  className="inline-flex items-center justify-center bg-white/10 hover:bg-white/15 text-white font-bold py-4 px-8 rounded-xl border border-white/20 transition-colors"
                >
                  See My Experience
                </a>
              )}
            </div>
          </div>
          <img
            src="/joshua-halpern-hero.png"
            alt="Josh Halpern"
            className="w-full max-w-[280px] lg:max-w-[360px] aspect-[3/4] rounded-2xl object-cover object-top"
          />
        </div>
      </div>
    </section>

    {/* Facts */}
    <section className="py-10 border-b border-slate-200">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-7">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">{s.value}</p>
              <p className="text-sm text-slate-600 mt-1 leading-snug">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Story */}
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-11">
          <h2 className={H2}>My story</h2>
          {STORY.map((part) => (
            <div key={part.title} className="space-y-3">
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 leading-snug">{part.title}</h3>
              {part.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ))}
          <p className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            A lawyer on your team,{" "}
            <span className="italic text-blue-600">{funnel ? "not on your payroll." : "without the full-time salary."}</span>
          </p>
        </div>
      </div>
    </section>

    {/* Experience */}
    <section id="experience" className="scroll-mt-16 py-16 md:py-24 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8 lg:gap-16">
          <div>
            <h2 className={H2}>My experience</h2>
            <p className="mt-4">The work I handle most for business owners and investors.</p>
          </div>
          <div className="lg:col-span-2 border-t border-slate-300">
            {EXPERIENCE.map((area) => (
              <div key={area.title} className="py-5 border-b border-slate-300">
                <h3 className="font-bold text-slate-900 leading-snug">{area.title}</h3>
                <p className="text-base mt-1 leading-snug">{area.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Credentials */}
    <section className="py-16 md:py-24 border-t border-slate-200">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className={`${H2} mb-8`}>Credentials</h2>
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-9">
            <div>
              <h3 className={CRED_LABEL}>Current roles</h3>
              <p className="font-semibold text-slate-900">Founder and Managing Attorney, Legal Halp</p>
              <p className="font-semibold text-slate-900 mt-1.5">
                In-house counsel to a large metropolitan residential real estate brokerage
              </p>
            </div>
            <div>
              <h3 className={CRED_LABEL}>Big-firm experience</h3>
              <p className="font-semibold text-slate-900">Taft Stettinius &amp; Hollister LLP</p>
              <p className="text-base">
                Associate, Corporate Transactional Group. Early member of the firm's
                Ann Arbor expansion, working with technology companies alongside the
                University of Michigan and its incubator program.
              </p>
            </div>
            <div>
              <h3 className={CRED_LABEL}>Education</h3>
              <p className="font-semibold text-slate-900">J.D., Cleveland-Marshall College of Law</p>
              <p className="text-base mb-2.5">Cleveland State University</p>
              <p className="font-semibold text-slate-900">B.A., Miami University</p>
              <p className="text-base">Oxford, Ohio</p>
            </div>
            <div>
              <h3 className={CRED_LABEL}>Bar admission</h3>
              <p className="font-semibold text-slate-900">Licensed in Ohio</p>
              <p className="text-base">
                Work involving another state's law is handled only as that state's
                rules permit, which may include coordinating with local counsel.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Working with me */}
    <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className={`${H2} mb-8`}>What it's like to work with me</h2>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {WORKING_WITH_ME.map((item) => (
              <div key={item.title}>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Personal */}
    <section className="py-16 md:py-24 border-t border-slate-200">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center gap-8 md:gap-14">
          <img
            src="/josh-halpern-headshot.png"
            alt="Josh Halpern smiling"
            className="w-52 h-52 rounded-2xl object-cover flex-shrink-0"
          />
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">Outside the office</h2>
            <p>
              I'm from Cleveland, and I still spend plenty of time there with
              family. When I'm not working, I'm usually with my wife and our
              Cavapoo, Louie, or looking for an excuse to go skiing.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-16 md:py-24 bg-slate-900 text-center">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
          Now tell me about your business.
        </h2>
        <p className="text-slate-300 max-w-xl mx-auto mb-8">
          We'll talk through what you do, what you need covered, and whether
          we're a good fit.
        </p>
        <Link
          to={bookTo}
                state={bookState}
          className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-10 rounded-xl transition-colors"
        >
          Book a Consultation
        </Link>
      </div>
    </section>

    <SiteFooter tagline={<>Outside General Counsel &bull; Deals &amp; Transactions &bull; Governance &bull; Contracts &bull; Real Estate &bull; Estate Planning</>} />

    {funnel && (
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden p-4 bg-white/95 backdrop-blur-sm border-t border-slate-200">
        <Link
          to={bookTo}
          state={bookState}
          className="flex items-center justify-center gap-2 w-full bg-blue-500 hover:bg-blue-400 text-white font-bold py-4 px-6 rounded-xl transition-colors"
        >
          Book a Consultation
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    )}
  </div>
  );
};

export default About;
