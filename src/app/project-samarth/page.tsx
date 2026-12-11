import Link from "next/link";

export default function SamarthProjectDetail() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-32 pb-24 px-margin-page bg-on-background text-on-primary overflow-hidden">
        <div
          className="absolute inset-0 opacity-35 bg-cover bg-center"
          style={{ backgroundImage: "url('/samarth-hero.jpg')" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-on-background via-on-background/85 to-on-background/40"></div>

        <div className="max-w-container-max mx-auto relative z-10 w-full">
          <div className="max-w-4xl mb-16">
            <span className="text-label-caps font-label-caps text-on-tertiary-container mb-6 block tracking-[0.2em]">
              PRODUCT CASE STUDY / INDIAN RAILWAYS · SECR · ARTIFICIAL INTELLIGENCE
            </span>
            <h1 className="text-[30px] sm:text-[44px] md:text-[72px] font-headline-md leading-[1.05] mb-8">
              SAMARTH: AI-Powered Railway S&amp;T Knowledge Assistant
            </h1>
            <p className="text-body-lg text-surface-variant max-w-3xl leading-relaxed opacity-90">
              S&amp;T AI Mentor for Answers, Rules, Training &amp; Help—a conversational AI knowledge platform designed for Indian Railways&apos; Signal &amp; Telecom department to make technical rules, manuals, Kavach standards, and operational circulars instantly accessible in English, Hindi, and Hinglish.
            </p>
          </div>

          <div className="flex flex-wrap gap-12 border-t border-surface/20 pt-8 mt-12">
            <div>
              <p className="text-label-caps font-label-caps text-surface-variant tracking-[0.2em] mb-2 opacity-60">YEAR</p>
              <p className="text-body-lg font-bold">2025 – 2026</p>
            </div>
            <div>
              <p className="text-label-caps font-label-caps text-surface-variant tracking-[0.2em] mb-2 opacity-60">INDUSTRY</p>
              <p className="text-body-lg font-bold">Indian Railways (SECR) • Signal &amp; Telecom • Conversational AI</p>
            </div>
            <div>
              <p className="text-label-caps font-label-caps text-surface-variant tracking-[0.2em] mb-2 opacity-60">DOMAIN COVERAGE</p>
              <p className="text-body-lg font-bold">Signal • Telecom • Kavach • Safety Rules</p>
            </div>
          </div>
        </div>
      </section>

      {/* INFO STRIP */}
      <section className="bg-surface relative -mt-24 z-20 mx-margin-page max-w-container-max md:mx-auto border-t-[8px] border-primary shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-variant/30">
          <div className="p-6 md:p-12">
            <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">ROLE &amp; FOCUS</span>
            <h3 className="text-[24px] font-headline-md mb-4 leading-tight">AI Product Thinking &amp; BA</h3>
            <p className="text-body-md text-on-surface-variant">
              Studied railway S&amp;T knowledge-access bottlenecks and translated field workflows into conversational flows, feature definitions, and structured UX requirements.
            </p>
          </div>
          <div className="p-6 md:p-12">
            <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">CORE CAPABILITY</span>
            <h3 className="text-[24px] font-headline-md mb-4 leading-tight">Document-Grounded AI</h3>
            <p className="text-body-md text-on-surface-variant">
              Every response is backed by verified railway manuals, clauses, and page references—paired with safety alerts and operational context.
            </p>
          </div>
          <div className="p-6 md:p-12">
            <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">ACCESSIBILITY</span>
            <h3 className="text-[24px] font-headline-md mb-4 leading-tight">Multilingual &amp; Voice-Ready</h3>
            <p className="text-body-md text-on-surface-variant">
              English • Hindi • Hinglish • Voice-to-Text &amp; Text-to-Speech • Field Technician Friendly
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE CHALLENGE */}
      <section className="bg-surface py-32">
        <div className="max-w-container-max mx-auto px-margin-page">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
            <div className="md:col-span-5">
              <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">
                THE CHALLENGE
              </span>
              <h2 className="text-[24px] sm:text-[32px] md:text-[40px] font-headline-md leading-tight text-on-surface">
                Critical railway rules were buried across dozens of dense manuals and circulars.
              </h2>
              <div className="w-16 h-1 bg-primary mt-8"></div>
            </div>
            <div className="md:col-span-7 space-y-6">
              <p className="text-[20px] text-on-surface-variant leading-relaxed">
                Railway Signal &amp; Telecom engineers, supervisors, and field technicians regularly need to verify specific clauses, maintenance tolerances, and safety rules across Signal Engineering Manuals, Telecom circulars, and Kavach specifications.
              </p>
              <p className="text-[20px] text-on-surface-variant leading-relaxed">
                Because information is distributed across multiple lengthy PDFs and technical standards, locating the right clause during field operations or troubleshooting is slow and error-prone—especially when dense technical English creates an extra barrier on the ground.
              </p>
              <p className="text-[20px] text-on-surface-variant leading-relaxed">
                The product goal was to design an intuitive, trustworthy assistant that speaks the user&apos;s natural language (English, Hindi, or Hinglish) while never compromising on <strong className="text-on-surface">verifiable source citations and safety clarity</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE & ARCHITECTURE SECTION */}
      <section className="bg-surface-container-lowest py-32">
        <div className="max-w-container-max mx-auto px-margin-page">
          <div className="relative mb-24">
            <div className="aspect-[16/7] bg-secondary-container overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center grayscale opacity-85"
                style={{ backgroundImage: "url('/samarth-hero.jpg')" }}
              ></div>
            </div>
            <div className="md:absolute md:bottom-0 md:right-0 md:translate-y-12 md:-translate-x-12 bg-on-background text-on-primary p-6 md:p-12 max-w-2xl shadow-2xl">
              <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">
                HOW SAMARTH WORKS
              </span>
              <h3 className="text-[24px] md:text-[32px] font-headline-md mb-6 leading-tight">
                Conversational Retrieval Built for High-Stakes Field Accuracy
              </h3>
              <p className="text-body-md text-surface-variant leading-relaxed">
                Instead of generic chat responses, SAMARTH structures every answer into clear operational guidance—explaining the rule, its practical relevance, safety considerations, and exact document, clause, and page references.
              </p>
            </div>
          </div>

          {/* 4-Step Flow */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 pt-16">
            <div className="flex gap-6">
              <span className="text-[32px] font-headline-md text-on-tertiary-container opacity-80">01</span>
              <div>
                <h4 className="text-[20px] font-bold mb-3">Ask in Natural Language</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  Users ask questions about signalling, telecom, Kavach, safety rules, and technical procedures in English, Hindi, or Hinglish—via text or voice-to-text.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <span className="text-[32px] font-headline-md text-on-tertiary-container opacity-80">02</span>
              <div>
                <h4 className="text-[20px] font-bold mb-3">AI-Powered Knowledge Retrieval</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  The retrieval pipeline searches across indexed railway manuals, standards, specifications, and official circulars to surface the exact relevant sections.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <span className="text-[32px] font-headline-md text-on-tertiary-container opacity-80">03</span>
              <div>
                <h4 className="text-[20px] font-bold mb-3">Structured, Actionable Answers</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  Responses break down the rule, its operational meaning, and critical safety alerts—with text-to-speech support for hands-free field consumption.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <span className="text-[32px] font-headline-md text-on-tertiary-container opacity-80">04</span>
              <div>
                <h4 className="text-[20px] font-bold mb-3">Verified Source References &amp; Feedback</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  Every answer includes document names, clause numbers, and page references for instant verification, alongside user feedback loops to evaluate response quality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MY CONTRIBUTION & PRODUCT IMPACT */}
      <section className="bg-surface py-32 border-t border-outline-variant/20">
        <div className="max-w-container-max mx-auto px-margin-page">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <span className="text-label-caps font-label-caps text-on-surface-variant tracking-[0.2em] mb-4 block">
                MY CONTRIBUTION
              </span>
              <h3 className="text-[24px] md:text-[32px] font-headline-md mb-8 leading-tight">
                Product Discovery &amp; Experience Design
              </h3>
              <ul className="space-y-4 text-[18px] text-on-surface-variant leading-relaxed">
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">check_circle</span>
                  <span>Analyzed railway technical workflows and knowledge-access pain points across field and supervisory roles.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">check_circle</span>
                  <span>Defined product requirements, feature scope, and structured conversational workflows.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">check_circle</span>
                  <span>Translated complex technical and safety needs into clear UI/UX structures and response formats.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">check_circle</span>
                  <span>Focused on multilingual accessibility (English, Hindi, Hinglish) and citation-backed trust.</span>
                </li>
              </ul>
            </div>

            <div>
              <span className="text-label-caps font-label-caps text-on-surface-variant tracking-[0.2em] mb-4 block">
                PRODUCT IMPACT
              </span>
              <h3 className="text-[24px] md:text-[32px] font-headline-md mb-8 leading-tight">
                Operational Knowledge Outcomes
              </h3>
              <ul className="space-y-4 text-[18px] text-on-surface-variant leading-relaxed">
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">trending_up</span>
                  <span>Simplifies access to complex railway technical knowledge across Signal, Telecom, and Kavach.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">trending_up</span>
                  <span>Reduces dependency on manually searching across multiple manuals and circulars.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">trending_up</span>
                  <span>Improves accessibility for field personnel through voice and mixed-language interaction.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">trending_up</span>
                  <span>Supports safer, reference-backed technical understanding with clause-level citations.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BLACK SECTION */}
      <section className="bg-on-background text-on-primary py-32 border-y border-outline-variant/20">
        <div className="max-w-container-max mx-auto px-margin-page text-center">
          <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-12 block">
            KEY CAPABILITIES
          </span>
          <h2 className="text-[28px] sm:text-[40px] md:text-[56px] font-headline-md mb-20 leading-tight">
            Built for Trust &amp; Field Accessibility
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center gap-6">
              <span className="material-symbols-outlined text-[48px] md:text-[56px] text-red-500">verified</span>
              <span className="text-[18px] sm:text-[20px] md:text-[24px] font-headline-md leading-tight text-surface">Clause &amp; Page Citations</span>
            </div>
            <div className="flex flex-col items-center gap-6">
              <span className="material-symbols-outlined text-[48px] md:text-[56px] text-red-500">translate</span>
              <span className="text-[18px] sm:text-[20px] md:text-[24px] font-headline-md leading-tight text-surface">Hindi, English &amp; Hinglish</span>
            </div>
            <div className="flex flex-col items-center gap-6">
              <span className="material-symbols-outlined text-[48px] md:text-[56px] text-red-500">record_voice_over</span>
              <span className="text-[18px] sm:text-[20px] md:text-[24px] font-headline-md leading-tight text-surface">Voice-to-Text &amp; TTS</span>
            </div>
            <div className="flex flex-col items-center gap-6">
              <span className="material-symbols-outlined text-[48px] md:text-[56px] text-red-500">health_and_safety</span>
              <span className="text-[18px] sm:text-[20px] md:text-[24px] font-headline-md leading-tight text-surface">Safety-First Guidance</span>
            </div>
          </div>
        </div>
      </section>

      {/* UP NEXT */}
      <section className="bg-surface py-24 border-t border-outline-variant/30">
        <div className="max-w-container-max mx-auto px-margin-page flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <span className="text-label-caps font-label-caps text-on-surface-variant tracking-[0.2em] mb-4 block">
              UP NEXT
            </span>
            <h2 className="text-[24px] sm:text-[32px] md:text-[48px] font-headline-md leading-tight max-w-2xl">
              PRAHARI: Integrated Cable Asset Management System for SECR
            </h2>
          </div>
          <Link
            href="/project-prahari"
            className="w-20 h-20 bg-on-background text-on-primary flex items-center justify-center hover:bg-red-600 hover:scale-105 transition-all duration-300 shrink-0"
          >
            <span className="material-symbols-outlined scale-150">arrow_forward</span>
          </Link>
        </div>
      </section>
    </>
  );
}
