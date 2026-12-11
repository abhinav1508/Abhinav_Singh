import Link from "next/link";

export default function PrahariProjectDetail() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-32 pb-24 px-margin-page bg-on-background text-on-primary overflow-hidden">
        <div
          className="absolute inset-0 opacity-35 bg-cover bg-center"
          style={{ backgroundImage: "url('/prahari-hero.jpg')" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-on-background via-on-background/85 to-on-background/40"></div>

        <div className="max-w-container-max mx-auto relative z-10 w-full">
          <div className="max-w-4xl mb-16">
            <span className="text-label-caps font-label-caps text-on-tertiary-container mb-6 block tracking-[0.2em]">
              PRODUCT CASE STUDY / INDIAN RAILWAYS · SECR S&amp;T · ENTERPRISE DIGITAL TRANSFORMATION
            </span>
            <h1 className="text-[30px] sm:text-[44px] md:text-[72px] font-headline-md leading-[1.05] mb-8">
              PRAHARI: Integrated Cable Asset Management System
            </h1>
            <p className="text-body-lg text-surface-variant max-w-3xl leading-relaxed opacity-90">
              An integrated cable management ecosystem for the South East Central Railway (SECR) Signal &amp; Telecom department—unifying cable routes, testing records, patrolling, and daily operational positions into a single Cable Span-centric source of truth.
            </p>
          </div>

          <div className="flex flex-wrap gap-12 border-t border-surface/20 pt-8 mt-12">
            <div>
              <p className="text-label-caps font-label-caps text-surface-variant tracking-[0.2em] mb-2 opacity-60">YEAR</p>
              <p className="text-body-lg font-bold">2025 – 2026</p>
            </div>
            <div>
              <p className="text-label-caps font-label-caps text-surface-variant tracking-[0.2em] mb-2 opacity-60">INDUSTRY</p>
              <p className="text-body-lg font-bold">Indian Railways (SECR S&amp;T) • GIS &amp; Asset Management</p>
            </div>
            <div>
              <p className="text-label-caps font-label-caps text-surface-variant tracking-[0.2em] mb-2 opacity-60">STAGE</p>
              <p className="text-body-lg font-bold">Web &amp; Android Architecture (Android Physical Testing Pending)</p>
            </div>
          </div>
        </div>
      </section>

      {/* INFO STRIP */}
      <section className="bg-surface relative -mt-24 z-20 mx-margin-page max-w-container-max md:mx-auto border-t-[8px] border-primary shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-variant/30">
          <div className="p-6 md:p-12">
            <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">ROLE &amp; FOCUS</span>
            <h3 className="text-[24px] font-headline-md mb-4 leading-tight">Product &amp; System Integration BA</h3>
            <p className="text-body-md text-on-surface-variant">
              Mapped existing railway cable workflows and connected five fragmented operational modules into one cohesive product experience.
            </p>
          </div>
          <div className="p-6 md:p-12">
            <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">DATA ARCHITECTURE</span>
            <h3 className="text-[24px] font-headline-md mb-4 leading-tight">Cable Span Source of Truth</h3>
            <p className="text-body-md text-on-surface-variant">
              Organized route plans, Meggering/OTDR health, patrolling evidence, and daily updates around a common Cable Span reference.
            </p>
          </div>
          <div className="p-6 md:p-12">
            <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">PLATFORM</span>
            <h3 className="text-[24px] font-headline-md mb-4 leading-tight">Web + Android Ecosystem</h3>
            <p className="text-body-md text-on-surface-variant">
              5 Integrated Modules • GIS Route Visualization • Field Patrolling App (Physical Testing Pending)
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
                Fragmented cable records prevented a unified view of asset health.
              </h2>
              <div className="w-16 h-1 bg-primary mt-8"></div>
            </div>
            <div className="md:col-span-7 space-y-6">
              <p className="text-[20px] text-on-surface-variant leading-relaxed">
                Across SECR Signal &amp; Telecom operations, cable-related information was spread across separate workflows—route plans were maintained independently, Meggering and OTDR test records lived in isolated logs, and patrolling or fault updates lacked centralized tracking.
              </p>
              <p className="text-[20px] text-on-surface-variant leading-relaxed">
                Without a unified data model linking physical route geography to testing history and daily field activity, engineering teams lacked end-to-end visibility into the complete cable lifecycle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE & 5 INTEGRATED MODULES */}
      <section className="bg-surface-container-lowest py-32">
        <div className="max-w-container-max mx-auto px-margin-page">
          <div className="relative mb-24">
            <div className="aspect-[16/7] bg-secondary-container overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center grayscale opacity-85"
                style={{ backgroundImage: "url('/prahari-hero.jpg')" }}
              ></div>
            </div>
            <div className="md:absolute md:bottom-0 md:right-0 md:translate-y-12 md:-translate-x-12 bg-on-background text-on-primary p-6 md:p-12 max-w-2xl shadow-2xl">
              <span className="text-label-caps font-label-caps text-on-tertiary-container tracking-[0.2em] mb-4 block">
                UNIFIED ECOSYSTEM
              </span>
              <h3 className="text-[24px] md:text-[32px] font-headline-md mb-6 leading-tight">
                Five Operational Modules Connected Around Cable Span
              </h3>
              <p className="text-body-md text-surface-variant leading-relaxed">
                Prahari bridges GIS route mapping, electrical/optical testing, external operational feeds, field patrolling, and daily reporting into a single lifecycle platform.
              </p>
            </div>
          </div>

          {/* 5 Integrated Modules Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12 pt-16">
            <div className="flex gap-5">
              <span className="text-[32px] font-headline-md text-on-tertiary-container opacity-80">01</span>
              <div>
                <h4 className="text-[20px] font-bold mb-3">Cable Route Plan</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  GIS-based digital cable route mapping and centralized cable asset details organized by Cable Span.
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <span className="text-[32px] font-headline-md text-on-tertiary-container opacity-80">02</span>
              <div>
                <h4 className="text-[20px] font-bold mb-3">Meggering &amp; OTDR</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  Structured insulation resistance (Meggering) and optical fiber (OTDR) testing records tied directly to cable health visibility.
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <span className="text-[32px] font-headline-md text-on-tertiary-container opacity-80">03</span>
              <div>
                <h4 className="text-[20px] font-bold mb-3">CPMS / TrackSafe</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  Integration of existing cable-related operational data to eliminate duplicate entry and preserve continuity.
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <span className="text-[32px] font-headline-md text-on-tertiary-container opacity-80">04</span>
              <div>
                <h4 className="text-[20px] font-bold mb-3">Patrolling Management</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  Field inspections, patrol team assignments, and geo-tagged field evidence tracking through connected workflows.
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <span className="text-[32px] font-headline-md text-on-tertiary-container opacity-80">05</span>
              <div>
                <h4 className="text-[20px] font-bold mb-3">Daily Position</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  Centralized operational status, fault tracking, and daily cable-related reporting across divisions.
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
                Connecting Fragmented Workflows
              </h3>
              <ul className="space-y-4 text-[18px] text-on-surface-variant leading-relaxed">
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">check_circle</span>
                  <span>Studied existing railway cable management processes across route planning, testing, and field patrolling.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">check_circle</span>
                  <span>Translated operational requirements into structured product workflows and feature specifications.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">check_circle</span>
                  <span>Helped structure the integrated 5-module user journey around a unified Cable Span reference.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">check_circle</span>
                  <span>Coordinated business requirements, documentation, and product alignment across teams.</span>
                </li>
              </ul>
            </div>

            <div>
              <span className="text-label-caps font-label-caps text-on-surface-variant tracking-[0.2em] mb-4 block">
                PRODUCT IMPACT
              </span>
              <h3 className="text-[24px] md:text-[32px] font-headline-md mb-8 leading-tight">
                Lifecycle Visibility &amp; Foundation
              </h3>
              <ul className="space-y-4 text-[18px] text-on-surface-variant leading-relaxed">
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">trending_up</span>
                  <span>Establishes a centralized view of cable routes, health tests, faults, and daily positions.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">trending_up</span>
                  <span>Connects previously siloed operational workflows into one unified web and Android architecture.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">trending_up</span>
                  <span>Improves visibility into patrolling assignments, field evidence, and maintenance history.</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0 mt-1">trending_up</span>
                  <span>Creates a scalable foundation for integrated cable lifecycle management (Android physical field testing pending).</span>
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
            ARCHITECTURE HIGHLIGHTS
          </span>
          <h2 className="text-[28px] sm:text-[40px] md:text-[56px] font-headline-md mb-20 leading-tight">
            Unified Cable Lifecycle Management
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center gap-4">
              <span className="material-symbols-outlined text-[48px] md:text-[56px] text-red-500">hub</span>
              <span className="text-[24px] sm:text-[32px] md:text-[40px] font-headline-md text-surface leading-none">5</span>
              <span className="text-label-caps font-label-caps text-surface-variant tracking-[0.15em]">
                INTEGRATED MODULES
              </span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <span className="material-symbols-outlined text-[48px] md:text-[56px] text-red-500">map</span>
              <span className="text-[18px] sm:text-[20px] md:text-[24px] font-headline-md text-surface leading-tight">GIS Route Mapping</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <span className="material-symbols-outlined text-[48px] md:text-[56px] text-red-500">cable</span>
              <span className="text-[18px] sm:text-[20px] md:text-[24px] font-headline-md text-surface leading-tight">Cable Span Model</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <span className="material-symbols-outlined text-[48px] md:text-[56px] text-red-500">devices</span>
              <span className="text-[18px] sm:text-[20px] md:text-[24px] font-headline-md text-surface leading-tight">Web + Android Build</span>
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
              Coach Guidance &amp; Train Display System: Cost-Optimized Boarding UX
            </h2>
          </div>
          <Link
            href="/project-coach-guidance"
            className="w-20 h-20 bg-on-background text-on-primary flex items-center justify-center hover:bg-red-600 hover:scale-105 transition-all duration-300 shrink-0"
          >
            <span className="material-symbols-outlined scale-150">arrow_forward</span>
          </Link>
        </div>
      </section>
    </>
  );
}
