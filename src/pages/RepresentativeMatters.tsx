import SiteFooter from "@/components/SiteFooter";
import HeroFade from "@/components/HeroFade";
import React from "react";
import { Link } from "react-router-dom";
import {
  Scale,
  ArrowRight,
  Handshake,
  Building2,
  Briefcase,
  Landmark,
  Layers,
  Copyright,
} from "lucide-react";

interface PracticeArea {
  id: string;
  icon: React.FC<{ className?: string }>;
  label: string;
  summary: string;
}

const AREAS: PracticeArea[] = [
  {
    id: "ma",
    icon: Handshake,
    label: "Mergers, Acquisitions & Exits",
    summary: "Business purchases and sales, equity deals, and partner buyouts, from letter of intent through closing.",
  },
  {
    id: "gc",
    icon: Briefcase,
    label: "Outside General Counsel",
    summary: "Ongoing counsel for operating companies and multi-entity groups, including replacing an in-house role.",
  },
  {
    id: "structuring",
    icon: Layers,
    label: "Entity Structuring",
    summary: "Holding companies, restructurings, and cleanup across multiple entities and states.",
  },
  {
    id: "cre",
    icon: Building2,
    label: "Commercial Real Estate",
    summary: "Holding structures, leases, and portfolio reviews for investors and operators.",
  },
  {
    id: "governance",
    icon: Landmark,
    label: "Governance & Equity",
    summary: "Operating agreements, buy-sell terms, member exits, and equity incentive plans.",
  },
  {
    id: "ip",
    icon: Copyright,
    label: "IP & Brand",
    summary: "Trademarks, licensing, and distribution agreements.",
  },
];

const STATS = [
  { value: "$250M+", label: "Transactions closed" },
  { value: "28", label: "Entities under one GC engagement" },
  { value: "Since 2017", label: "Practicing corporate attorney" },
  { value: "1", label: "Attorney on every matter" },
];

const RepresentativeMatters: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative pt-16 pb-36 lg:pt-20 lg:pb-52 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 z-0" />
        <div
          className="absolute inset-0 z-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full z-0 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-[500px] h-[500px] bg-blue-500/10 rounded-full filter blur-[120px]" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 text-blue-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Scale className="w-4 h-4" />
              Experience
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.15] tracking-[-0.02em]">
              The Work I Handle.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
              Deals, structure, and day-to-day counsel for business owners and investors.
            </p>
          </div>
        </div>

        <HeroFade to="white" />
      </section>

      {/* Stats */}
      <section className="pt-4 pb-10 md:pb-12 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">{stat.value}</p>
                <p className="text-sm text-slate-600 mt-1 leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Types of work */}
      <section className="py-12 md:py-16 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-8">
              {AREAS.map(({ id, icon: Icon, label, summary }) => (
                <div key={id} id={id} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight leading-snug">{label}</h2>
                    <p className="text-slate-600 leading-relaxed mt-1">{summary}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-10 pt-8 border-t border-slate-200 text-slate-600 leading-relaxed">
              <span className="font-semibold text-slate-900">Industries include</span> real estate,
              media and consumer products, contact centers, healthcare services, energy technology,
              construction trades, and retail.
            </p>
            <p className="mt-4 text-sm text-slate-500 leading-relaxed">
              Prior results do not guarantee a similar outcome. Litigation is referred to trial counsel.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 md:py-20 bg-slate-900 text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-7 leading-tight">
            Have a deal or a structure to work through?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-10 rounded-xl transition-colors text-lg"
            >
              Book a Consultation
            </Link>
            <Link
              to="/outside-general-counsel"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-bold py-4 px-8 rounded-xl border border-white/20 transition-colors text-lg"
            >
              Outside General Counsel
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter tagline={<>Mergers &amp; Acquisitions &bull; Outside General Counsel &bull; Entity Structuring &bull; Governance &bull; Commercial Real Estate &bull; Contracts &bull; IP</>} />
    </div>
  );
};

export default RepresentativeMatters;
