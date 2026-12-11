import Link from "next/link";

export default function CoachGuidanceProjectDetail() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-32 pb-24 px-margin-page bg-on-background text-on-primary overflow-hidden">
        {/* Background Image Overlay */}
        <div
          className="absolute inset-0 opacity-35 bg-cover bg-center"
          style={{ backgroundImage: "url('/coach-guidance-hero.jpg')" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-on-background via-on-background/85 to-on-background/40"></div>

        <div className="max-w-container-max mx-auto relative z-10 w-full">
          <div className="max-w-4xl mb-16">
            <span className="text-label-caps font-label-caps text-on-tertiary-container mb-6 block tracking-[0.2em]">
              PRODUCT CASE STUDY / INDIAN RAILWAYS · SECR · PASSENGER INFORMATION SYSTEM
            </span>
            <h1 className="text-[30px] sm:text-[44px] md:text-[72px] font-headline-md leading-[1.05] mb-8">
              Coach Guidance &amp; Train Display System: Solving Boarding Friction with Cost-Optimized Product Thinking
            </h1>
            <p className="text-body-lg text-surface-variant max-w-3xl leading-relaxed opacity-90">
              A centralized digital passenger information and zone-based coach guidance concept designed to simplify train boarding, improve passenger navigation, and eliminate the heavy hardware and maintenance overhead of individual per-coach platform displays.
            </p>
          </div>

          <div className="flex flex-wrap gap-12 border-t border-surface/20 pt-8 mt-12">
            <div>
              <p className="text-label-caps font-label-caps text-surface-variant tracking-[0.2em] mb-2 opacity-60">YEAR</p>
              <p className="text-body-lg font-bold">2025 – 2026</p>
            </div>
            <div>
              <p className="text-label-caps font-label-caps text-surface-variant tracking-[0.2em] mb-2 opacity-60">INDUSTRY</p>
              <p className="text-body-lg font-bold">Government • Indian Railways (SECR) • Civic Infrastructure</p>
            </div>
            <div>
              <p className="text-label-caps font-label-caps text-surface-variant tracking-[0.2em] mb-2 opacity-60">STAGE</p>
              <p className="text-body-lg font-bold">Proposed Solution &amp; Concept Architecture</p>
            </div>
          </div>
        </div>
      </section>

      {/* INFO STRIP */}
      <section className="bg-surface relative -mt-24 z-20 mx-margin-page max-w-container-max md:mx-auto border-t-[8px] border-primary shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-variant/30">
          <div className="p-6 md:p-12">
            <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">ROLE &amp; FOCUS</span>
            <h3 className="text-[24px] font-headline-md mb-4 leading-tight">Product Thinking &amp; Business Analysis</h3>
            <p className="text-body-md text-on-surface-variant">
              Analyzed the operational and cost bottlenecks of traditional coach guidance boards, translating railway boarding requirements into a centralized, low-CAPEX product workflow.
            </p>
          </div>
          <div className="p-6 md:p-12">
            <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">PRODUCT STRATEGY</span>
            <h3 className="text-[24px] font-headline-md mb-4 leading-tight">Centralized + Zone Mapping</h3>
            <p className="text-body-md text-on-surface-variant">
              Replaced 24+ powered per-coach LED displays with a single 65-inch concourse screen paired with ~92-metre physical platform zones.
            </p>
          </div>
          <div className="p-6 md:p-12">
            <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">KEY OUTCOME</span>
            <h3 className="text-[24px] font-headline-md mb-4 leading-tight">Cost &amp; Maintenance Optimization</h3>
            <p className="text-body-md text-on-surface-variant">
              65″ Central Display • 4 Coaches per Zone • 30-Min Pre-Arrival Guidance • Passive Reflective Wayfinding
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE CHALLENGE & PRODUCT INSIGHT */}
      <section className="bg-surface py-32">
        <div className="max-w-container-max mx-auto px-margin-page">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
            <div className="md:col-span-5">
              <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">
                PROBLEM FRAMING
              </span>
              <h2 className="text-[24px] sm:text-[32px] md:text-[40px] font-headline-md leading-tight text-on-surface">
                Adding more hardware along every platform isn&apos;t always the smartest product answer.
              </h2>
              <div className="w-16 h-1 bg-primary mt-8"></div>
            </div>
            <div className="md:col-span-7 space-y-6">
              <p className="text-[20px] text-on-surface-variant leading-relaxed">
                Traditional railway coach guidance systems rely on dozens of individual LED display units suspended along the entire length of a platform—one for every coach position. While this communicates exact coach spots, it dramatically increases hardware procurement, electrical cabling, structural mounting, and ongoing maintenance overhead.
              </p>
              <p className="text-[20px] text-on-surface-variant leading-relaxed">
                From a passenger&apos;s perspective, the real moment of confusion happens much earlier—near the station entrance and ticket counter, before they even step onto the platform. They need clear, advance answers to three simple questions: <strong className="text-on-surface">Which train? Which platform? Which zone should I walk to?</strong>
              </p>
              <p className="text-[20px] text-on-surface-variant leading-relaxed">
                Rather than scaling expensive electronic hardware across every 23-metre coach bay, the product insight was to centralize live digital intelligence at the ticket counter and pair it with durable, zero-power physical zone markers on the platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TRADITIONAL VS ZONE-BASED COMPARISON (PRODUCT THINKING) */}
      <section className="bg-surface-container-low py-24 border-y border-outline-variant/30">
        <div className="max-w-container-max mx-auto px-margin-page">
          <div className="max-w-3xl mb-16">
            <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">
              COST OPTIMIZATION &amp; TRADE-OFF ANALYSIS
            </span>
            <h2 className="text-[32px] md:text-[44px] font-headline-md leading-tight">
              Rethinking the System Architecture
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Traditional Approach */}
            <div className="bg-surface p-8 md:p-12 border border-outline-variant/40">
              <span className="text-label-caps font-label-caps text-on-surface-variant tracking-[0.2em] mb-4 block">
                CONVENTIONAL APPROACH
              </span>
              <h3 className="text-[24px] font-headline-md mb-6 text-on-surface">
                Hardware-Heavy Per-Coach Displays
              </h3>
              <ul className="space-y-4 text-body-md text-on-surface-variant">
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-on-tertiary-container shrink-0 mt-0.5 text-[20px]">close</span>
                  <span>24+ individual LED boards required per platform length</span>
                </li>
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-on-tertiary-container shrink-0 mt-0.5 text-[20px]">close</span>
                  <span>High capital expenditure for hardware, wiring, and overhead mounting</span>
                </li>
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-on-tertiary-container shrink-0 mt-0.5 text-[20px]">close</span>
                  <span>Frequent maintenance points exposed to weather, dust, and power faults</span>
                </li>
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-on-tertiary-container shrink-0 mt-0.5 text-[20px]">close</span>
                  <span>Passengers only discover coach positions after walking onto the platform</span>
                </li>
              </ul>
            </div>

            {/* Proposed Centralized Zone Approach */}
            <div className="bg-on-background text-on-primary p-8 md:p-12 border-t-[6px] border-on-tertiary-container shadow-xl">
              <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">
                PROPOSED SOLUTION
              </span>
              <h3 className="text-[24px] font-headline-md mb-6 text-surface">
                Centralized 65″ Display + 92m Zone Mapping
              </h3>
              <ul className="space-y-4 text-body-md text-surface-variant">
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-on-tertiary-container shrink-0 mt-0.5 text-[20px]">check_circle</span>
                  <span>Single 65-inch digital screen near the ticket counter serves all boarding passengers</span>
                </li>
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-on-tertiary-container shrink-0 mt-0.5 text-[20px]">check_circle</span>
                  <span>Platform divided into ~92m zones (4 coaches per zone) using poles &amp; reflective stickers</span>
                </li>
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-on-tertiary-container shrink-0 mt-0.5 text-[20px]">check_circle</span>
                  <span>Zero power or data cabling needed along the platform for coach markers</span>
                </li>
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-on-tertiary-container shrink-0 mt-0.5 text-[20px]">check_circle</span>
                  <span>Coach-to-zone map published 30 minutes before arrival for calm, advance boarding</span>
                </li>
              </ul>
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
                style={{ backgroundImage: "url('/coach-guidance-hero.jpg')" }}
              ></div>
            </div>
            {/* Overlay Box */}
            <div className="md:absolute md:bottom-0 md:right-0 md:translate-y-12 md:-translate-x-12 bg-on-background text-on-primary p-6 md:p-12 max-w-2xl shadow-2xl">
              <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">
                HOW THE SYSTEM WORKS
              </span>
              <h3 className="text-[24px] md:text-[32px] font-headline-md mb-6 leading-tight">
                Bridging Digital Clarity with Physical Wayfinding
              </h3>
              <p className="text-body-md text-surface-variant leading-relaxed">
                By decoupling real-time train intelligence (displayed digitally at the concourse) from spatial location markers (physical 92-metre zones on the platform), the system delivers complete boarding clarity at a fraction of traditional infrastructure cost.
              </p>
            </div>
          </div>

          {/* Workflow Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 pt-16">
            <div className="flex gap-6">
              <span className="text-[32px] font-headline-md text-on-tertiary-container opacity-80">01</span>
              <div>
                <h4 className="text-[20px] font-bold mb-3">Platform Zone Mapping (~92 m)</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  Each platform is segmented into standardized ~92-metre zones, with each zone accommodating four coaches—striking the right balance between walking precision and minimal infrastructure.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <span className="text-[32px] font-headline-md text-on-tertiary-container opacity-80">02</span>
              <div>
                <h4 className="text-[20px] font-bold mb-3">Physical Zone Identification</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  High-visibility poles and reflective stickers clearly mark each zone along the platform, ensuring effortless day-and-night readability with zero electrical maintenance.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <span className="text-[32px] font-headline-md text-on-tertiary-container opacity-80">03</span>
              <div>
                <h4 className="text-[20px] font-bold mb-3">Centralized 65″ Digital Display</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  Positioned near the station ticket counter, a single 65-inch screen surfaces upcoming trains, platform assignments, live running status, and coach-to-zone mapping.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <span className="text-[32px] font-headline-md text-on-tertiary-container opacity-80">04</span>
              <div>
                <h4 className="text-[20px] font-bold mb-3">Pre-Arrival Coach Guidance (T–30 Min)</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  Coach allocation is displayed approximately 30 minutes prior to train arrival, allowing passengers to identify their zone early and wait calmly in the right section.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MY CONTRIBUTION & EXPECTED OPERATIONAL IMPACT */}
      <section className="bg-surface py-32 border-t border-outline-variant/20">
        <div className="max-w-container-max mx-auto px-margin-page">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* My Role & Contribution */}
            <div>
              <span className="text-label-caps font-label-caps text-on-surface-variant tracking-[0.2em] mb-4 block">
                MY CONTRIBUTION
              </span>
              <h3 className="text-[24px] md:text-[32px] font-headline-md mb-8 leading-tight">
                Product Thinking &amp; Workflow Design
              </h3>
              <ul className="space-y-4 text-[18px] text-on-surface-variant leading-relaxed">
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">check_circle</span>
                  <span>Reframed the operational problem around hardware cost and passenger decision points rather than defaulting to per-coach LED boards.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">check_circle</span>
                  <span>Translated railway station requirements into structured passenger and operator workflows.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">check_circle</span>
                  <span>Designed the centralized information hierarchy covering train schedules, platform details, running status, and coach-to-zone mapping.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">check_circle</span>
                  <span>Structured the 4-coach (~92m) zone grouping model to simplify boarding navigation while minimizing physical infrastructure.</span>
                </li>
              </ul>
            </div>

            {/* Expected Operational Impact */}
            <div>
              <span className="text-label-caps font-label-caps text-on-surface-variant tracking-[0.2em] mb-4 block">
                EXPECTED IMPACT
              </span>
              <h3 className="text-[24px] md:text-[32px] font-headline-md mb-8 leading-tight">
                Operational &amp; Cost Value
              </h3>
              <ul className="space-y-4 text-[18px] text-on-surface-variant leading-relaxed">
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">trending_up</span>
                  <span>Significantly reduced display hardware dependency across platform lengths.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">trending_up</span>
                  <span>Lower installation, cabling, power, and long-term maintenance overhead.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">trending_up</span>
                  <span>Faster passenger orientation at the ticket counter with 30-minute advance coach guidance.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">trending_up</span>
                  <span>A repeatable, cost-conscious blueprint adaptable across multiple station categories.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BLACK SECTION (Key System Metrics) */}
      <section className="bg-on-background text-on-primary py-32 border-y border-outline-variant/20">
        <div className="max-w-container-max mx-auto px-margin-page text-center">
          <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-12 block">
            SYSTEM SNAPSHOT
          </span>
          <h2 className="text-[28px] sm:text-[40px] md:text-[56px] font-headline-md mb-20 leading-tight">
            Expected Operational Impact
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center gap-4">
              <span className="material-symbols-outlined text-[48px] md:text-[56px] text-red-500">tv</span>
              <span className="text-[24px] sm:text-[32px] md:text-[40px] font-headline-md text-surface leading-none">65″</span>
              <span className="text-label-caps font-label-caps text-surface-variant tracking-[0.15em]">
                SINGLE CENTRAL DISPLAY
              </span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <span className="material-symbols-outlined text-[48px] md:text-[56px] text-red-500">straighten</span>
              <span className="text-[24px] sm:text-[32px] md:text-[40px] font-headline-md text-surface leading-none">92 m</span>
              <span className="text-label-caps font-label-caps text-surface-variant tracking-[0.15em]">
                PLATFORM ZONE LENGTH
              </span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <span className="material-symbols-outlined text-[48px] md:text-[56px] text-red-500">train</span>
              <span className="text-[24px] sm:text-[32px] md:text-[40px] font-headline-md text-surface leading-none">4</span>
              <span className="text-label-caps font-label-caps text-surface-variant tracking-[0.15em]">
                COACHES PER ZONE
              </span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <span className="material-symbols-outlined text-[48px] md:text-[56px] text-red-500">schedule</span>
              <span className="text-[24px] sm:text-[32px] md:text-[40px] font-headline-md text-surface leading-none">30 min</span>
              <span className="text-label-caps font-label-caps text-surface-variant tracking-[0.15em]">
                PRE-ARRIVAL GUIDANCE
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE SECTION */}
      <section className="bg-surface-container-low py-32">
        <div className="max-w-container-max mx-auto px-margin-page text-center max-w-4xl">
          <span className="material-symbols-outlined text-[48px] text-on-tertiary-container mb-8">format_quote</span>
          <blockquote className="text-[22px] sm:text-[32px] md:text-[40px] font-headline-md leading-[1.3] mb-12 italic text-on-surface">
            &ldquo;Good product thinking isn&apos;t about adding more hardware to solve a problem—it&apos;s about designing a simpler, cost-conscious system that gives people clarity right when they need it.&rdquo;
          </blockquote>
          <div>
            <p className="text-[20px] font-bold text-on-surface tracking-tight mb-1">Abhinav Singh</p>
            <p className="text-label-caps font-label-caps text-on-surface-variant tracking-[0.2em]">
              BUSINESS CONSULTANT &amp; PRODUCT THINKING
            </p>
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
              Building an AI-Enabled Digital Operations Platform for South East Central Railway
            </h2>
          </div>
          <Link
            href="/project-detail"
            className="w-20 h-20 bg-on-background text-on-primary flex items-center justify-center hover:bg-red-600 hover:scale-105 transition-all duration-300 shrink-0"
          >
            <span className="material-symbols-outlined scale-150">arrow_forward</span>
          </Link>
        </div>
      </section>
    </>
  );
}
