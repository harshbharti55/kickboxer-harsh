import type { Metadata } from "next";
import { ArrowUpRight, Check, Globe2, Handshake, Sparkles, Target } from "lucide-react";
import {
  PageShell,
  PageHero,
  Section,
  GoldButton,
  OutlineButton,
  RecordsList,
} from "../../components/athlete/Ui";
import SponsorInquiryForm from "../../components/athlete/SponsorInquiryForm";
import { athlete, downloads, sponsorPackages, SITE_URL } from "../../data/athlete";

export const metadata: Metadata = {
  title: "Athlete Sponsorship | Partner with Harsh Bharti",
  description:
    "Explore sponsorship opportunities with Harsh Bharti, an Indian Full Contact kickboxing athlete. Review competition results, partnership benefits, and the combined ₹3.5 lakh campaign target for the 2027 Thailand Kickboxing World Cup and WAKO Senior World Championship.",
  alternates: { canonical: `${SITE_URL}/sponsorship` },
  openGraph: {
    title: "Partner with Harsh Bharti",
    description: "Athlete sponsorship, brand collaboration, and partnership opportunities.",
    url: `${SITE_URL}/sponsorship`,
    type: "website",
  },
};

const partnerValue = [
  { icon: Globe2, title: "Digital visibility", text: "Brand mentions and agreed sponsor placement across athlete portfolio and social content." },
  { icon: Sparkles, title: "Authentic storytelling", text: "Training, preparation, and competition journey content shaped around your brand." },
  { icon: Handshake, title: "A partnership that fits", text: "Custom deliverables based on your goals, budget, and the final agreement." },
];

export default function SponsorshipPage() {
  return (
    <PageShell>
      <div className="relative overflow-hidden rounded-[2rem] border border-[#e8c56a]/20 bg-[#0b1020] p-6 shadow-[0_30px_100px_rgba(0,0,0,.35)] sm:p-10 lg:p-14">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#48e5e0]/10 blur-[90px]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#ff4d6d]/10 blur-[90px]" />
        <div className="relative z-10">
          <PageHero
            eyebrow="Athlete partnerships · India"
            title="Partner With Harsh"
            intro="Support a committed Indian Full Contact kickboxing athlete and build an authentic brand story around discipline, performance, and the pursuit of international competition."
          >
            <GoldButton href="#inquiry">Discuss a partnership <ArrowUpRight className="ml-2 inline h-4 w-4" /></GoldButton>
            <OutlineButton href={downloads.sponsorshipProposal}>Download sponsorship proposal</OutlineButton>
          </PageHero>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <p className="text-xs font-bold uppercase tracking-[.22em] text-[#e8c56a]">Discipline</p>
              <p className="mt-2 text-lg font-bold text-white">Full Contact</p>
              <p className="mt-1 text-sm text-slate-400">−54 kg category</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <p className="text-xs font-bold uppercase tracking-[.22em] text-[#48e5e0]">Competition record</p>
              <p className="mt-2 text-lg font-bold text-white">2018–2026</p>
              <p className="mt-1 text-sm text-slate-400">National competition experience</p>
            </div>
            <div className="rounded-2xl border border-[#e8c56a]/30 bg-[#e8c56a]/[0.07] p-5">
              <p className="text-xs font-bold uppercase tracking-[.22em] text-[#e8c56a]">Preliminary target</p>
              <p className="mt-2 text-2xl font-black text-white">₹3.5 lakh</p>
              <p className="mt-1 text-sm text-slate-400">Two international 2027 targets</p>
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-xs leading-6 text-slate-500">The 3rd Thailand Kickboxing World Cup is officially listed for 3–8 February 2027 in Bangkok. The WAKO Senior, Veterans and Para-kickboxing World Championship is listed for 18–28 November 2027 in Tashkent. These are official event details, not confirmation of Harsh Bharti’s individual selection, qualification or participation.</p>
        </div>
      </div>


      <Section title="2027 international competition preparation project" id="csr-project">
        <div className="overflow-hidden rounded-[1.75rem] border border-[#48e5e0]/20 bg-gradient-to-br from-[#10233a] via-[#0c1728] to-[#111827] p-6 sm:p-9">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.25em] text-[#48e5e0]">CSR / foundation project concept</p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-white sm:text-4xl">Help build a supported pathway for a national-level kickboxing athlete.</h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">A time-bound 2027 preparation project to support structured training, camp preparation and participation planning for national and international kickboxing opportunities. The project will be backed by an itemised budget, available event documents, invoices/receipts and a post-project utilisation report.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="mailto:kickboxerharsh@gmail.com?subject=CSR%20Project%20Support%20-%20Harsh%20Bharti" className="inline-flex items-center gap-2 rounded-lg bg-[#e8c56a] px-5 py-3 text-sm font-bold text-[#101827]">Discuss CSR project <ArrowUpRight className="h-4 w-4" /></a>
                <a href={downloads.sponsorshipProposal} className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-bold text-white">Request project proposal <ArrowUpRight className="h-4 w-4" /></a>
              </div>
            </div>
            <div className="rounded-2xl border border-[#e8c56a]/25 bg-[#e8c56a]/[.06] p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[.22em] text-[#e8c56a]">Preliminary project requirement</p>
              <p className="mt-2 text-4xl font-black text-white">₹3,50,000</p>
              <p className="mt-1 text-xs leading-5 text-slate-400">Combined preliminary funding target for preparation and participation planning for both international events. Itemised costs and existing contributions must be verified.</p>
              <div className="mt-6 space-y-4">
                <div className="border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between gap-3"><span className="text-sm font-semibold text-white">Event preparation, travel and participation planning</span><strong className="text-lg text-[#e8c56a]">₹1,50,000</strong></div>
                  <p className="mt-1 text-xs leading-5 text-slate-400">Working allocation only; to be finalised against federation requirements, quotations and approved travel/entry documents.</p>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between gap-3"><span className="text-sm font-semibold text-white">Training, coaching and competition camp</span><strong className="text-lg text-[#e8c56a]">₹2,00,000</strong></div>
                  <p className="mt-1 text-xs leading-5 text-slate-400">Working allocation only; includes proposed training, camp and nutrition preparation, subject to itemised quotations.</p>
                </div>
              </div>
              <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-5 text-slate-400">Partial support has been indicated by existing supporters. The remaining requirement and any committed amounts will be reconciled in the formal proposal; no unverified balance is advertised here.</p>
            </div>
          </div>
          <div className="mt-8 border-t border-white/10 pt-6">
            <h3 className="text-lg font-bold text-white">2027 target competition calendar</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/[.035] p-4"><p className="text-xs font-bold text-[#48e5e0]">11–17 JANUARY 2027</p><p className="mt-2 font-semibold text-white">South Asian Kickboxing Championship</p><p className="mt-1 text-sm text-slate-400">Nepal</p></div>
              <div className="rounded-xl border border-white/10 bg-white/[.035] p-4"><p className="text-xs font-bold text-[#48e5e0]">3–8 FEBRUARY 2027</p><p className="mt-2 font-semibold text-white">3rd Thailand Kickboxing World Cup</p><p className="mt-1 text-sm text-slate-400">Bangkok, Thailand</p></div>
              <div className="rounded-xl border border-white/10 bg-white/[.035] p-4"><p className="text-xs font-bold text-[#48e5e0]">25–30 MARCH 2027</p><p className="mt-2 font-semibold text-white">6th India Open International Kickboxing Cup</p><p className="mt-1 text-sm text-slate-400">New Delhi, India</p></div>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-500">Dates and venues are listed in WAKO event information and the 2027 WAKO calendar. Harsh Bharti’s individual selection, eligibility, qualification, entry, registration and participation are not confirmed. The ₹3.5 lakh figure is a preliminary combined campaign target, not an official event fee or confirmed cost quote.</p>
          </div>
          <div className="mt-6 rounded-xl border border-[#e8c56a]/20 bg-[#e8c56a]/[.04] p-4">
            <p className="text-sm font-bold text-[#f5d98b]">Important CSR eligibility note</p>
            <p className="mt-2 text-xs leading-6 text-slate-400">This is a project concept for CSR/foundation review, not a claim that an individual athlete can directly receive eligible CSR expenditure. A company’s CSR team must confirm the sport’s Schedule VII eligibility, athlete representation status and the permitted implementation route. Where required, implementation must be through an eligible Section 8 company, registered public trust or society with applicable registrations and CSR-1. Any international travel/training component must also meet the applicable Indian-sports-person exception and documentation requirements. Sponsor branding/marketing should be handled separately from CSR funding.</p>
          </div>
        </div>
      </Section>

      <Section title="Why partner with this journey">
        <div className="grid gap-4 md:grid-cols-3">
          {partnerValue.map(({ icon: Icon, title, text }) => (
            <article key={title} className="group rounded-2xl border border-white/10 bg-gradient-to-br from-[#162139] to-[#0a0f1b] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#e8c56a]/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#e8c56a]/20 bg-[#e8c56a]/10 text-[#e8c56a]"><Icon className="h-6 w-6" /></div>
              <h3 className="mt-5 text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Partnership packages">
        <ul className="grid gap-4 sm:grid-cols-2">
          {sponsorPackages.map((p, index) => (
            <li key={p.tier} className={`relative overflow-hidden rounded-2xl border p-6 transition hover:-translate-y-1 ${index === 2 ? "border-[#e8c56a]/45 bg-gradient-to-br from-[#1b2030] to-[#0b1020] shadow-[0_20px_60px_rgba(232,197,106,.06)]" : "border-white/10 bg-[#0c1220]"}`}>
              {index === 2 ? <span className="absolute right-4 top-4 rounded-full bg-[#e8c56a] px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#0a0e18]">Featured</span> : null}
              <p className="text-xs font-bold uppercase tracking-[.3em] text-[#e8c56a]">{p.tier} partner</p>
              <h3 className="mt-2 text-2xl font-black text-white">{p.name}</h3>
              <ul className="mt-5 space-y-3 text-sm leading-5 text-slate-300">
                {p.perks.map((perk) => <li key={perk} className="flex gap-3"><Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-[#48e5e0]" /><span>{perk}</span></li>)}
              </ul>
              <a href="#inquiry" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#e8c56a] transition hover:text-white">Discuss this package <ArrowUpRight className="h-4 w-4" /></a>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm leading-6 text-slate-500">Package benefits are discussion points, not guaranteed audience reach or media placements. Final deliverables can be agreed in writing with each partner.</p>
      </Section>

      <Section title="Competition record">
        <RecordsList />
        <div className="mt-6 flex flex-wrap gap-3">
          <OutlineButton href="/calendar/2027">View 2027 planned goals</OutlineButton>
          <OutlineButton href={downloads.cv}>Download athlete CV</OutlineButton>
        </div>
      </Section>

      <Section title="Start a conversation" id="inquiry">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div className="rounded-2xl border border-[#48e5e0]/20 bg-[#48e5e0]/[0.04] p-6 sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#48e5e0]/10 text-[#48e5e0]"><Target className="h-6 w-6" /></div>
            <h3 className="mt-5 text-2xl font-black text-white">Let’s find the right fit.</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">Share your organisation, goals, and preferred partnership level. I’ll follow up by email to discuss the next steps.</p>
            <a className="mt-6 inline-flex items-center gap-2 break-all font-semibold text-[#e8c56a] underline underline-offset-4" href={`mailto:${athlete.email}?subject=Athlete%20Sponsorship%20Enquiry`}>{athlete.email}<ArrowUpRight className="h-4 w-4 shrink-0" /></a>
            <p className="mt-6 text-xs leading-5 text-slate-500">Contact is by email only. No phone number is displayed.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-8">
            <SponsorInquiryForm />
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
