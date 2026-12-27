import { createFileRoute, Link } from "@tanstack/react-router";
import { FaArrowRight, FaSeedling, FaUsers, FaHandshake, FaChartLine, FaShieldAlt, FaTools, FaLeaf, FaBookOpen } from "react-icons/fa";

export const Route = createFileRoute("/FoundersVision")({ component: FoundersVisionPage });

const sections = [
  { id: "message", no: "01", title: "Founder’s Message", subtitle: "A commitment to dignity, opportunity and shared responsibility", icon: FaBookOpen },
  { id: "vision", no: "02", title: "Our Vision & Mission", subtitle: "Self-reliant families, stronger communities and a developed India", icon: FaChartLine },
  { id: "model", no: "03", title: "Rural Self-Reliance Model", subtitle: "Connecting local resources, skills, production and markets", icon: FaSeedling },
  { id: "livelihood", no: "04", title: "Employment & Livelihood Opportunities", subtitle: "Practical pathways for local enterprise and income generation", icon: FaTools },
  { id: "partnerships", no: "05", title: "Collaboration & CSR Partnerships", subtitle: "A shared platform for institutions, companies and citizens", icon: FaHandshake },
  { id: "foundation-desk", no: "06", title: "Foundation Desk – Join the Mission", subtitle: "Every meaningful contribution can strengthen the mission", icon: FaUsers },
  { id: "transparency", no: "07", title: "Commitment to Transparency", subtitle: "Responsible use of resources, clear records and accountability", icon: FaShieldAlt },
];

function Heading({ eyebrow, title, text, light = false }) {
  return <div className={`max-w-3xl ${light ? "text-white" : "text-[#12345A]"}`}>
    <p className={`text-xs font-black uppercase tracking-[.2em] ${light ? "text-[#F7C66A]" : "text-[#176447]"}`}>{eyebrow}</p>
    <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-4xl">{title}</h2>
    {text && <p className={`mt-4 text-base leading-8 ${light ? "text-white/75" : "text-slate-600"}`}>{text}</p>}
  </div>;
}

function FoundersVisionPage() {
  return <main className="overflow-hidden bg-white text-slate-800">
    <section className="relative isolate bg-[#071d33] text-white">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(247,168,20,.22),transparent_28%),radial-gradient(circle_at_12%_85%,rgba(23,100,71,.42),transparent_34%)]" />
      <div aria-hidden="true" className="absolute inset-0 opacity-[.09]" style={{backgroundImage:"linear-gradient(rgba(255,255,255,.25) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.25) 1px,transparent 1px)",backgroundSize:"44px 44px"}} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-36 sm:px-8 sm:pb-20 lg:grid-cols-[1.25fr_.75fr] lg:pt-44">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-[#F7C66A]/40 bg-white/5 px-4 py-2 text-[10px] font-black uppercase tracking-[.2em] text-[#F7C66A]">A long-term social development vision</p>
          <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight sm:text-6xl">Founder’s <span className="text-[#F7C66A]">Vision</span></h1>
          <p className="mt-5 max-w-2xl text-xl font-semibold leading-8 text-white/90 sm:text-2xl">A Vision for Self-Reliant Families &amp; a Developed India</p>
          <p className="mt-6 text-sm font-bold uppercase tracking-[.12em] text-white/65">Presented by Ramesh Pandey</p>
          <p className="mt-1 text-sm text-[#F7C66A]">Founder &amp; President · Swastik Srijan Foundation</p>
          <p className="mt-7 max-w-2xl text-sm leading-7 text-white/70">Rural Livelihood • Self-Reliance • Sustainable Development • Collaborative Growth</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#foundation-desk" className="inline-flex items-center gap-3 rounded-full bg-[#F7A814] px-6 py-3.5 text-sm font-black text-[#102b42] shadow-lg transition hover:-translate-y-0.5">Join the Mission <FaArrowRight /></a>
            <a href="#model" className="rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10">Explore the Vision</a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-sm">
          <div className="overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur">
            <img src="/Teams_Images/ramesh_pandey.jpg?v=4" alt="Ramesh Pandey, Founder and President of Swastik Srijan Foundation" className="aspect-[4/5] w-full rounded-[1.5rem] object-cover object-top" />
          </div>
          <p className="mt-4 text-center text-xs font-semibold tracking-wide text-white/65">Ramesh Pandey · Founder &amp; President</p>
        </div>
      </div>
    </section>

    <section className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <nav aria-label="Founder’s Vision sections" className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 text-xs font-bold text-[#12345A] sm:px-8">
        {sections.map(s => <a key={s.id} href={`#${s.id}`} className="shrink-0 rounded-full bg-slate-100 px-4 py-2 transition hover:bg-[#e8f2ed] hover:text-[#176447]">{s.no} · {s.title}</a>)}
      </nav>
    </section>

    <section id="message" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
      <Heading eyebrow="01 · Founder’s Message" title="Service is a responsibility. Opportunity is the foundation of dignity." text="I believe the progress of a society should not be measured only by its buildings, businesses or institutions, but also by whether ordinary families have the opportunity to live with dignity, confidence and self-reliance." />
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
        <div className="space-y-5 text-base leading-8 text-slate-600">
          <p>Our effort is to encourage a development approach in which people are not merely recipients of assistance; they become active participants in creating solutions, livelihoods and stronger communities. A family that gains skills, access to fair markets and a dependable opportunity can strengthen its own future and contribute to the wider economy.</p>
          <p>We want to bring together village resources, local knowledge, agriculture, skills, entrepreneurship, technology and responsible partnerships. The intention is to begin with practical, locally suitable work in Rewa, Madhya Pradesh, learn from experience and expand gradually wherever the model can be responsibly adapted.</p>
          <p>Service is not simply charity. It is a shared social responsibility. Those who have knowledge, resources, experience, networks or the ability to encourage others can all contribute to meaningful progress.</p>
        </div>
        <blockquote className="rounded-3xl bg-[#f4f7f5] p-7 text-xl font-extrabold leading-9 text-[#176447] sm:p-9">“The objective is not to create dependence, but to create opportunity — so that families, villages and communities can move forward with dignity.”</blockquote>
      </div>
    </section>

    <section id="vision" className="scroll-mt-24 bg-[#f5f8f6] px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <Heading eyebrow="02 · Our Vision & Mission" title="Self-reliant families. Stronger villages. A developed India." text="Our long-term vision is an inclusive and sustainable society where local capabilities are recognised, opportunities are accessible and development is built through cooperation." />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"><FaChartLine className="text-2xl text-[#176447]"/><h3 className="mt-4 text-xl font-black text-[#12345A]">Our Vision</h3><p className="mt-3 leading-7 text-slate-600">To contribute to a self-reliant India where rural and urban communities grow through dignified livelihoods, education, health, responsible enterprise, environmental care and equal opportunity.</p></article>
          <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"><FaSeedling className="text-2xl text-[#176447]"/><h3 className="mt-4 text-xl font-black text-[#12345A]">Our Mission</h3><p className="mt-3 leading-7 text-slate-600">To connect people, skills, local resources, institutions and markets; support practical livelihood pathways; and build partnerships that can turn community needs into sustainable initiatives.</p></article>
        </div>
        <p className="mt-7 text-sm leading-7 text-slate-500">Our work is intended to be inclusive, without discrimination based on caste, religion, language, gender, region, economic status or organisational background.</p>
      </div>
    </section>

    <section id="model" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
      <Heading eyebrow="03 · Rural Self-Reliance Model" title="From local resources to local prosperity" text="Every area has its own resources, skills, needs and market opportunities. The model will therefore be shaped by local feasibility rather than forcing one fixed business idea everywhere." />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Local resources","Agriculture, land, water, natural materials, traditional knowledge and local strengths."],
          ["Skills & training","Practical training, technology, mentoring, quality standards and entrepreneurship."],
          ["Production & value addition","Growing, making, processing, packaging, storing and preparing goods responsibly."],
          ["Fair market connections","Linking rural producers with buyers, institutions, businesses and urban consumers."]
        ].map(([title,text],i)=><article key={title} className="rounded-2xl border border-slate-200 p-6"><span className="text-xs font-black tracking-widest text-[#176447]">0{i+1}</span><h3 className="mt-3 text-lg font-black text-[#12345A]">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{text}</p></article>)}
      </div>
      <div className="mt-8 rounded-3xl bg-[#0b2b43] p-7 text-white sm:p-9">
        <h3 className="text-xl font-black">A connected rural–urban value chain</h3>
        <p className="mt-3 max-w-4xl leading-7 text-white/75">We aim to encourage access to quality, safe and where feasible naturally or organically produced food and other locally made products for urban consumers, while helping rural producers reach fair and dependable markets. Producers gain market access; consumers gain more transparent choices; local economies retain more value.</p>
        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-bold">{["Grow / Make","Process","Package","Store","Transport","Market","Deliver"].map((x,i)=><span key={x} className="rounded-full border border-white/20 bg-white/10 px-3 py-2">{x}{i<6 ? "  →" : ""}</span>)}</div>
      </div>
    </section>

    <section id="livelihood" className="scroll-mt-24 bg-[#f5f8f6] px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <Heading eyebrow="04 · Employment & Livelihood Opportunities" title="Many pathways. One goal: dignified livelihoods." text="Opportunities will be selected according to local demand, available skills, resources, market access, safety and financial feasibility." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Agriculture & farmer economy","Natural and organic farming where feasible, horticulture, nurseries, dairy, food cultivation and farmer collectives."],
            ["Food processing & nutrition","Local foods, preservation, grading, processing, safe packaging and nutrition awareness."],
            ["Paper, packaging & eco-products","Paper products, reusable alternatives, packaging, repair, recycling and resource-efficient production."],
            ["Garments, footwear & daily-use goods","Tailoring, garments, footwear, household goods, repair and local manufacturing."],
            ["Trading, supply & distribution","Aggregation, storage, transport, supply networks, local retail and market connections."],
            ["Digital, education & professional services","Digital support, education services, skill training, documentation and other locally relevant services."],
            ["Local manufacturing & repair","Small workshops, tools, fabrication, maintenance, repair and quality-focused production."],
            ["Green economy & recycling","Waste segregation, composting, recycling, renewable-energy support and circular-economy activities."],
            ["Women & youth enterprise","Skill-building, self-help groups, micro-enterprise support, mentoring and access to markets."]
          ].map(([title,text])=><article key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-black text-[#12345A]">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{text}</p></article>)}
        </div>
      </div>
    </section>

    <section id="partnerships" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
      <Heading eyebrow="05 · Collaboration & CSR Partnerships" title="Development grows stronger when people work together." text="We invite responsible participation from CEOs, MDs, directors, managers, senior officers, entrepreneurs, companies, CSR institutions, educational organisations, social organisations and citizens." />
      <div className="mt-9 grid gap-5 lg:grid-cols-2">
        <div className="rounded-3xl bg-[#12345A] p-7 text-white"><h3 className="text-xl font-black">Financial support</h3><p className="mt-3 leading-7 text-white/75">Contributions and CSR partnerships may support approved, clearly defined activities, subject to applicable eligibility, due diligence, agreements and compliance.</p></div>
        <div className="rounded-3xl bg-[#176447] p-7 text-white"><h3 className="text-xl font-black">Non-financial support</h3><p className="mt-3 leading-7 text-white/75">Machinery, equipment, technology, training, raw materials, transport, marketing, market linkages, professional expertise, guidance, volunteers, trainers, mentors and institutional networks can be equally valuable.</p></div>
      </div>
      <p className="mt-7 leading-8 text-slate-600">Even a useful introduction, a word of encouragement or a few hours of professional guidance can help move an initiative forward. The aim is to build practical cooperation and shared responsibility, not dependence on any one individual or institution.</p>
    </section>

    <section id="foundation-desk" className="scroll-mt-24 bg-[#071d33] px-5 py-16 text-white sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <Heading eyebrow="06 · Foundation Desk" title="Join the Mission" light text="There is more than one way to contribute. Choose the form of participation that matches your ability, experience and resources." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["CSR Collaboration","Work with us on well-defined community initiatives and eligible CSR projects."],
            ["Financial Support","Support approved activities through documented and accountable contributions."],
            ["Resource Support","Contribute equipment, materials, technology, transport or other useful resources."],
            ["Membership & Volunteering","Join the Foundation and contribute time, skills and community participation."],
            ["Institutional Partnership","Collaborate as an organisation, company, educational institution or social group."],
            ["Internship & Skill Development","Support learning, practical exposure, training and mentoring."],
            ["Market & Business Linkages","Help local producers connect with buyers, suppliers and distribution networks."],
            ["Knowledge & Mentorship","Offer professional advice, technical expertise, guidance and experience."],
            ["Donor & Community Partnership","Help build a wider network of responsible supporters and well-wishers."]
          ].map(([title,text])=><article key={title} className="rounded-2xl border border-white/15 bg-white/[.06] p-6"><h3 className="font-black text-[#F7C66A]">{title}</h3><p className="mt-2 text-sm leading-7 text-white/70">{text}</p></article>)}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/GetInvolved" className="inline-flex items-center gap-3 rounded-full bg-[#F7A814] px-6 py-3.5 font-black text-[#102b42]">Participate / Get Involved <FaArrowRight /></Link>
          <Link to="/CSRPartnership" className="rounded-full border border-white/30 px-6 py-3.5 font-bold text-white">CSR &amp; Corporate Partnership</Link>
          <Link to="/Contact" className="rounded-full border border-white/30 px-6 py-3.5 font-bold text-white">Contact the Foundation</Link>
        </div>
      </div>
    </section>

    <section id="transparency" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
      <Heading eyebrow="07 · Commitment to Transparency" title="Trust must be supported by responsible action." text="We recognise that every contribution carries responsibility. Any initiative taken forward through this vision must be planned carefully, documented properly and reviewed honestly." />
      <div className="mt-9 grid gap-4 md:grid-cols-2">
        {[
          "Maintain appropriate records of funds, donations, resources, procurement and expenditure.",
          "Use contributions only for their stated and approved social purposes, subject to applicable rules and agreements.",
          "Communicate project status, progress, challenges and outcomes honestly; do not present proposed work as completed work.",
          "Maintain relevant accounts, statutory records and audit documentation as applicable.",
          "Undertake activities only after feasibility, required permissions, safety measures and operating capacity are assessed.",
          "Review learning and results so that expansion is based on evidence, accountability and community needs."
        ].map((item,i)=><div key={item} className="flex gap-4 rounded-2xl border border-slate-200 p-5"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e8f2ed] text-sm font-black text-[#176447]">{i+1}</span><p className="text-sm leading-7 text-slate-600">{item}</p></div>)}
      </div>
      <div className="mt-10 rounded-3xl bg-[#f5f8f6] p-7 sm:p-9">
        <h3 className="text-xl font-black text-[#12345A]">A Rewa-first approach, with a wider national aspiration</h3>
        <p className="mt-3 leading-8 text-slate-600">The initial focus is Rewa, Madhya Pradesh. Activities will be taken forward in stages, according to community needs, available resources, partnerships, feasibility and required approvals. Learning and results from the initial work can guide responsible expansion to other districts and, over time, across India.</p>
        <p className="mt-4 leading-8 text-slate-600">We believe that wealth and position are temporary, but the good done for others can continue through the opportunities, confidence and institutions we help create. A meaningful legacy is built when personal capability becomes a source of shared progress.</p>
      </div>
    </section>

    <section className="bg-[#12345A] px-5 py-14 text-center text-white sm:px-8">
      <p className="text-xs font-black uppercase tracking-[.2em] text-[#F7C66A]">Service • Creation • Harmony</p>
      <h2 className="mx-auto mt-4 max-w-4xl text-3xl font-black leading-tight sm:text-4xl">Self-reliant families · Strong villages · A stronger society · A developed India</h2>
      <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70">Swastik Srijan Foundation Samiti · Rewa, Madhya Pradesh · Working towards inclusive community development.</p>
      <Link to="/Contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#F7A814] px-7 py-3.5 font-black text-[#102b42]">Connect with Us <FaArrowRight /></Link>
    </section>
  </main>;
}
