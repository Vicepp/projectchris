/* =============================================================
   SITE CONTENT — single source of truth.
   Edit ONLY this file to add Cases, News articles, or YouTube videos.
   See README.md for the 30-second "how to add" guide.
   ============================================================= */

const SITE = {
  /* ---------- identity ---------- */
  name: "Paul Phillip Christopher",
  shortName: "Paul Christopher",
  initials: "PC",
  role: "Developer · AI Automation & Integrations Builder",
  tagline: "I build the software, AI agents and integrations that run a business.",
  location: "Nashville, TN, United States",
  email: "paulchristopherphillip@gmail.com",
  phone: "+234 813 022 1281",
  company: "Pheenyx Capital Investment",
  linkedin: "https://linkedin.com/in/christopherpaulphillip/",
  youtube: "https://www.youtube.com/@yourchannel",   /* <-- paste your channel URL */
  resume: "CHRIS%207.30%20resume.pdf",

  heroLead:
    "Full-stack web apps, AI agents, API and webhook integrations, automated reporting and video pipelines: 36 projects, 10 of them live. I connect the tools a team already uses and remove the manual work between them.",

  intro:
    "I'm a developer and automation builder. I build websites and web apps (React, Next.js, Firebase, Supabase, Vercel), AI agents and Claude skills, integrations between CRMs and SaaS tools through APIs and webhooks, and the dashboards and reports that sit on top of them.",

  intro2:
    "My background is analytics: five-plus years across procurement, supply chain and business intelligence, and today underwriting and operations in commercial real estate. That's why my builds start from the business problem and the data. Each one is tested against real data and documented so the team can run it without me.",

  /* ---------- navigation ---------- */
  nav: [
    { label: "Home",     href: "index.html" },
    { label: "About",    href: "about.html" },
    { label: "Services", href: "services.html" },
    { label: "Cases",    href: "cases.html" },
    { label: "Projects", href: "projects.html", mega: true },
    { label: "AI & Automation", href: "answers.html" },
    { label: "Knowledge Center", href: "news.html" },
    { label: "Contact",  href: "contact.html" }
  ],

  /* ---------- hero rotating words ---------- */
  rotator: ["Web Apps", "AI Agents", "Integrations", "Automation", "Dashboards", "Video Pipelines"],

  /* ---------- industries marquee ---------- */
  industries: [
    "Web & App Development", "AI Agents", "CRM Automation", "API & Webhook Integrations",
    "Automated Reporting", "Real Estate & Investment", "Marketing Operations",
    "Video Production", "Business Intelligence"
  ],

  /* ---------- headline stats ---------- */
  stats: [
    { value: 36,  suffix: "",  label: "Projects documented" },
    { value: 10,  suffix: "",  label: "Live sites and apps" },
    { value: 4,   suffix: "",  label: "Business systems integrated by API & webhook" },
    { value: 5,   suffix: "+", label: "Years in analytics & operations" }
  ],

  /* ---------- tools marquee ---------- */
  tools: [
    "Excel", "Power BI", "Tableau", "SQL", "Python", "SPSS", "SAP",
    "Generative AI", "AI Agents", "CRM Systems", "Workflow Automation",
    "CoStar", "T12 Analysis", "Rent Roll Analysis", "HTML & CSS", "Figma",
    "GoHighLevel", "Calendly API", "ClickMeeting API", "Webhooks", "Make.com", "Google Apps Script",
    "Claude Skills & Agents", "Firebase", "Supabase", "Next.js", "React", "Vercel", "Framer", "Shopify"
  ],

  /* ---------- benefits ("Why should you work with me?") ---------- */
  benefits: [
    {
      icon: "layers",
      title: "Builder with a business brain",
      text: "I come from analytics and operations, so I build from the business problem first: the lead that goes cold, the report rebuilt every week, the deal re-typed into a model. The code serves that."
    },
    {
      icon: "flow",
      title: "Connects the tools you already pay for",
      text: "GoHighLevel, Calendly, ClickMeeting, SalesMessage, Firebase, Supabase, Shopify, Framer: I wire them together with APIs and webhooks instead of asking you to switch."
    },
    {
      icon: "bolt",
      title: "AI applied where it actually pays",
      text: "Agents and skills aimed at the manual layer (document intake, sourcing, sorting, drafting), with a human check on anything client-facing."
    },
    {
      icon: "handover",
      title: "Tested, shipped and handed over",
      text: "Real payloads, unit tests, validation against the source system, then documentation. A system only its builder can maintain is a dependency, not an asset."
    }
  ],

  /* ---------- services ---------- */
  services: [
    {
      icon: "grid",
      title: "Websites & Web Apps",
      price: "Project-based",
      summary: "Marketing sites, landing pages, CMSs and full-stack web apps, built to convert and to be edited by your team.",
      points: [
        "React, Next.js and static sites deployed on Vercel or Netlify",
        "Firebase and Supabase for auth, databases and security rules",
        "Blog CMSs, admin panels, analytics and lead capture",
        "Shopify themes and Framer sites",
        "SEO basics, Meta Pixel and first-party analytics"
      ]
    },
    {
      icon: "bolt",
      title: "AI Agents & Workflow Automation",
      price: "Build & handover",
      summary: "AI agents and automated workflows that remove the manual layer sitting on top of your real work.",
      points: [
        "AI agents for document intake, summarization and deal triage",
        "Automated handoffs across underwriting, reporting and CRM",
        "Generative-AI assisted research and market note drafting",
        "Integration between the tools you already pay for",
        "Documentation and handover so the system outlives the builder"
      ]
    },
    {
      icon: "flow",
      title: "CRM, API & Webhook Integrations",
      price: "Engagement-based",
      summary: "The operating layer: how work enters, moves, gets decided on and gets reported — designed once, repeatable forever.",
      points: [
        "CRM setup, pipeline stages and lifecycle automation",
        "Standard operating procedures and deal review processes",
        "Investor communication and webinar tracking systems",
        "Affiliate and paywall systems tied to commission structures",
        "Team coordination, accountability and execution tracking"
      ]
    },
    {
      icon: "grid",
      title: "Business Intelligence & Dashboards",
      price: "Per dashboard suite",
      summary: "Centralized dashboards that replace ad-hoc, manually rebuilt reporting with one live source of truth.",
      points: [
        "Power BI and Tableau dashboard design and build",
        "SQL data modeling and multi-source consolidation",
        "Advanced Excel models built to be maintained, not admired",
        "Portfolio, pipeline and investor reporting frameworks",
        "DAX measures, drill-throughs and executive summary views"
      ]
    },
    {
      icon: "building",
      title: "Real Estate Underwriting & Analysis",
      price: "Deal-based",
      summary: "Full financial underwriting of prospective multifamily acquisitions, from first-look screen to investment-committee-ready package.",
      points: [
        "Cash flow modeling with Conservative / Moderate / Aggressive scenarios",
        "T12 normalization, rent roll analysis and property tax review",
        "Rent and sales comparables, cap rate and submarket validation",
        "Value-add opportunities translated into defensible assumptions",
        "Sensitivity testing that quantifies downside before you commit"
      ]
    },
    {
      icon: "chain",
      title: "Supply Chain & Process Optimization",
      price: "Project-based",
      summary: "Inventory, procurement and process work grounded in five years of hands-on operational analytics.",
      points: [
        "Inventory management and reorder-point systems",
        "Safety stock, coverage and consumption trend modeling",
        "Expiry and obsolescence flagging before write-offs happen",
        "SAP reporting, audits and end-user enablement",
        "Procurement workflow mapping and bottleneck removal"
      ]
    }
  ],

  /* ---------- process ---------- */
  process: [
    { n: "01", title: "Diagnose",  text: "I map how the work actually flows today — the spreadsheets, the handoffs, the decisions nobody documented — before proposing anything." },
    { n: "02", title: "Model",     text: "Assumptions get written down and tested. Whether it's a deal or a workflow, the model has to survive its own worst case." },
    { n: "03", title: "Build",     text: "Dashboards, agents, CRM logic, underwriting templates — built to be used by the team, not just by me." },
    { n: "04", title: "Hand over", text: "Documentation, training and a system your team owns. Scalability means it keeps running when I'm not in the room." }
  ],

  /* ---------- experience ---------- */
  experience: [
    {
      company: "Pheenyx Capital Investment",
      role: "Underwriter & Optimization Specialist",
      place: "Nashville, TN, USA",
      period: "Apr 2025 — Present",
      current: true,
      summary: "Own the underwriting of prospective multifamily acquisitions while building the operational and reporting infrastructure that supports deal flow, investor relations and capital raising.",
      groups: [
        {
          label: "Underwriting & Acquisitions",
          points: [
            "Lead detailed financial underwriting of prospective multifamily deals — cash flow modeling, sensitivity analysis and Conservative / Moderate / Aggressive return scenarios supporting disciplined go/no-go decisions.",
            "Evaluate rent comparables, submarket and metro forecasts (rent growth, vacancy, supply, absorption), sales comparables and cap rates to validate assumptions and set achievable rent and expense projections.",
            "Analyze T12 income statements, rent rolls and property tax records to normalize financials, assess asset performance potential and quantify downside risk.",
            "Identify value-add opportunities and translate them into underwriting assumptions aligned with portfolio objectives, risk tolerance and long-term growth targets.",
            "Communicate directly with brokers, sellers and market contacts to source opportunities, request deal documentation, gather market insight and support acquisition due diligence.",
            "Developed a structured underwriting and deal review process that standardized how opportunities are screened, documented and presented to decision-makers."
          ]
        },
        {
          label: "Operations, Systems & Automation",
          points: [
            "Built operational workflows and reporting systems that improved team coordination, execution and accountability across concurrent projects.",
            "Improved operational visibility through centralized dashboards and organized business processes, replacing manual, ad-hoc reporting.",
            "Built tracking and reporting frameworks using Excel, Power BI, SQL and AI-enhanced workflows for underwriting, portfolio and investor reporting.",
            "Implemented automation, AI agents and AI tools that reduced manual operational tasks across underwriting, reporting and CRM workflows.",
            "Streamlined investor communication and webinar tracking systems, improving follow-up consistency and investor-facing operations.",
            "Created affiliate and paywall systems tied to commission structures to support marketing initiatives and revenue tracking.",
            "Supported LinkedIn growth and capital raising systems through content organization, pipeline management and workflow support."
          ]
        }
      ]
    },
    {
      company: "Virtual Assistance",
      role: "Remote Data Analyst — Buying / Purchasing / Procurement",
      place: "Spencer, IN, USA",
      period: "May 2023 — Mar 2025",
      summary: "Owned procurement analytics and the reporting layer behind purchasing decisions.",
      groups: [
        {
          label: "",
          points: [
            "Developed and implemented an advanced Inventory Management System supporting purchasing, buying and procurement decisions.",
            "Built an Inventory Reorder Tool enabling the procurement team to make fast, informed decisions on reorder quantities and safety stock levels.",
            "Monitored and reported on 320 material parts, proactively flagging items approaching expiration to prevent wastage and expediting open orders for materials nearing full consumption.",
            "Leveraged Excel, Tableau, Power BI, SQL and SAP to report on consumption trends and inventory coverage, integrating multiple sources into one cohesive system."
          ]
        }
      ]
    },
    {
      company: "Virtual Assistance",
      role: "Remote Data Analyst",
      place: "Spencer, IN, USA",
      period: "Mar 2022 — Jun 2023",
      summary: "Reporting, audits and SAP enablement across cross-functional operations teams.",
      groups: [
        {
          label: "",
          points: [
            "Collected and exported data on inventory levels, material consumption and purchasing activity to support monitoring and audits within SAP.",
            "Gathered requirements, analyzed data and generated reports using Excel, Tableau, Power BI, SQL and SAP.",
            "Collaborated with cross-functional teams and trained end-users through SAP implementations.",
            "Conducted audits, troubleshot issues and supported system upgrades while managing multiple priorities."
          ]
        }
      ]
    },
    {
      company: "Daplomart Superstore",
      role: "Amazon Product Research VA",
      place: "Avon, IN, USA",
      period: "Feb 2022 — Nov 2022",
      summary: "Ran the analytics and P&L behind a multi-account Amazon retail operation.",
      groups: [
        {
          label: "",
          points: [
            "Managed multiple Amazon Seller Central accounts, listings, inventory and compliance — generating $7,000/month in revenue at 25% ROI and 15–20% profit margins.",
            "Conducted in-depth product research, implemented online arbitrage strategies and recommended replenishment plans across 70+ active products monthly.",
            "Built and maintained detailed Excel models on product performance with actionable pricing, inventory and profitability recommendations."
          ]
        }
      ]
    }
  ],

  education: {
    school: "University of Uyo",
    degree: "Bachelor of Science, Mathematics",
    place: "Uyo, Nigeria",
    date: "March 2023"
  },

  certifications: [
    "Power BI Certified — Pragmatic Works DAX Function Workshop",
    "Young Africa Works / Jobberman Soft Skills Training",
    "DACI Certified Computer Engineer (CompTIA+)",
    "DACI Certified Computer Appreciation (Microsoft Office, CorelDRAW, Adobe Photoshop)"
  ],

  skillGroups: [
    { label: "Development",          items: ["JavaScript / TypeScript", "React", "Next.js", "Node.js", "Python", "Firebase", "Supabase", "Vercel & Netlify", "REST APIs & Webhooks", "Google Apps Script", "Shopify Liquid", "Framer", "Android (Kotlin)"] },
    { label: "AI & Automation",      items: ["Claude Skills & Agents", "Claude Code", "OpenRouter / LLM APIs", "Make.com", "GoHighLevel Workflows", "Calendly & ClickMeeting APIs", "Scheduled sync jobs"] },
    { label: "Real Estate",          items: ["Multifamily Underwriting", "Cash Flow Modeling", "Sensitivity Analysis", "T12 & Rent Roll Analysis", "Rent & Sales Comps", "Property Tax Review", "CoStar Market Reports", "Due Diligence"] },
    { label: "Analytics & BI",       items: ["Microsoft Excel (advanced modeling)", "Power BI", "Tableau", "SQL", "Python", "SPSS", "DAX", "Data Modeling"] },
    { label: "Systems & Automation", items: ["AI Agents", "Generative AI", "Workflow Automation", "CRM Systems", "SAP", "Web App Development", "HTML & CSS", "Figma"] },
    { label: "Operations",           items: ["Operations & Process Management", "Investor Operations Support", "Business Intelligence Reporting", "Supply Chain Optimization", "Procurement Analytics", "Process Optimization"] }
  ],

  /* =============================================================
     CASES  (your portfolio)
     Add one by copying a block. "slug" must be unique — it becomes
     case.html?id=slug
     ============================================================= */
  cases: [

    /* ===================== INTEGRATIONS & AUTOMATION ===================== */
    {
      slug: "pheenyx-lead-tracker",
      title: "Lead Tracker: GoHighLevel, ClickMeeting & Calendly in One Pipeline",
      category: "Integrations",
      featured: true,
      year: "2026",
      client: "Pheenyx Capital Investment",
      role: "Sole developer: design, build, testing, deployment",
      tagline: "A team pipeline app that receives GoHighLevel webhooks, pulls webinar and call data through three APIs, and turns every lead into a contact, a pipeline card and a follow-up task.",
      tools: ["JavaScript", "Node.js", "Vercel Serverless", "Firebase Auth", "Cloud Firestore", "GoHighLevel API v2 & Webhooks", "ClickMeeting API", "Calendly API", "Google Apps Script"],
      links: [
        { label: "Live app (team login)", url: "https://leadtracker-rose.vercel.app" }
      ],
      metrics: [
        { value: "4",  label: "Systems connected: GHL, ClickMeeting, Calendly, Firestore" },
        { value: "47", label: "Commits from first build to production" },
        { value: "9",  label: "Team accounts with their own task queues" }
      ],
      challenge: "Leads reached the company from GoHighLevel forms, ClickMeeting webinars and Calendly bookings, and each system held a different part of the picture. Nobody could see in one place who had registered, who had attended, who had booked a call and who still needed a follow-up, so outreach depended on people checking three dashboards and remembering what they had seen.",
      approach: [
        "Built a form-to-pipeline web app on Firebase Auth and Cloud Firestore, hosted on Vercel. Every submission creates three records: a contact, a card in the chosen pipeline stage, and a dated follow-up task for a named team member.",
        "Wrote a serverless webhook receiver (/api/ghl-inbound). A GoHighLevel workflow (Form Submitted trigger + Webhook action) posts each lead to it the moment it arrives. The routing (pipeline, stage, tags, assignee) lives in the app, so changing a dropdown re-routes GHL leads with no redeploy.",
        "Chose a webhook over polling the GHL API on purpose: no token to manage, no rate limits, near-instant delivery, and GHL retries on its own if the endpoint is briefly down.",
        "Wrote a payload normaliser that flattens whatever GHL sends (first_name/last_name, full_name, customData, customFields[{name,value}], snake_case keys) and matches it to the form's question labels. Unmatched fields are kept under ghlExtras and the raw payload is stored, so no data is lost.",
        "Built a server-side proxy for the ClickMeeting API. It keeps the API key out of the browser, works around ClickMeeting's missing CORS headers, and is gated on a verified Firebase ID token plus a team allow-list. It powers a Webinars page with attendance history, first-timers, sources, cities and a map view.",
        "Wrote Node.js sync jobs for Calendly (bookings, cancellations, reschedules, no-shows, Notetaker recaps and transcripts) and for GoHighLevel email history. They run daily through Windows Task Scheduler and a Google Apps Script, and publish to Firestore for the Calendly Calls and Email Campaigns pages."
      ],
      testing: [
        "Added an ?echo=1 mode to the webhook so a real GHL payload can be inspected without saving a lead. I used it to tighten the field mapping against live submissions instead of guessing.",
        "Bug: a GHL custom field called 'Email' or 'Name' could overwrite the contact's real fields. Fixed by giving the contact's own fields priority and keeping custom fields separate.",
        "Bug: GHL re-fires webhooks on failure, which created duplicate cards. Fixed by treating the same person on the same form within 5 minutes as a retry. Genuine repeat submissions are still accepted and labelled.",
        "Bug: the email sync hit GHL's ~200k calls/day limit, and every parallel worker waited separately. Fixed so the job publishes what it has, waits out the limit once, and resumes from a local cache.",
        "Bug: the env-builder script (make-env.js) deleted variables it had not written. Fixed so it only touches its own keys, and taught it to detect a web config pasted where the service account belongs.",
        "Ran a validation pass on the Calendly metrics against Calendly itself, which found and fixed miscounted metrics. Calls that never happened are now counted as missed.",
        "Unit tests (node test/) cover the payload normaliser, the webinar reconciliation logic and the ClickMeeting authentication gate. A config health-check endpoint shows at a glance whether each integration's credentials are set."
      ],
      outcome: [
        "Leads from GHL forms, webinars and call bookings land in one shared pipeline in real time, already assigned and dated.",
        "The team sees attendance, bookings, call outcomes and email engagement (opens, clicks, bounces, unsubscribes, bot-flagged clicks) on pages they open daily, without logging into three tools.",
        "Each person signs in to their own queue of overdue and due-today follow-ups, so follow-up no longer depends on memory."
      ],
      note: "The live app is login-protected because it holds real lead data, so the public link opens the sign-in screen. A walkthrough is available on request."
    },
    {
      slug: "ghl-email-reporting-automation",
      title: "Automated Email Campaign Reporting from GoHighLevel",
      category: "Business Intelligence",
      featured: false,
      year: "2025–2026",
      client: "Pheenyx Capital Investment",
      role: "Builder",
      tagline: "Replaced hand-built email marketing spreadsheets with scheduled syncs that pull every campaign, recipient, open and click out of GoHighLevel.",
      tools: ["Python", "Node.js", "GoHighLevel API v2", "openpyxl / Excel", "Cloud Firestore", "Windows Task Scheduler"],
      metrics: [
        { value: "Daily", label: "Automatic refresh, no manual export" },
        { value: "90",    label: "Days of opens and clicks re-checked each run" },
        { value: "~30",   label: "Firestore docs instead of 270k (one fast page load)" }
      ],
      challenge: "Email marketing performance was tracked in Excel workbooks (Email Marketing ANALYSIS, GHL Pipeline Analysis) filled in by hand from GoHighLevel screens. That was slow, and it was always out of date: opens and clicks keep arriving for weeks after a send. GHL's own export also shows stale delivery status.",
      approach: [
        "Version 1, a Python agent (ghl-campaigns): a reusable GHL API client pulls every Bulk Action campaign into a formatted Excel workbook with a Summary sheet. A sync-state file makes later runs incremental (only new or updated campaigns), with filters for status, date range and name.",
        "Version 2, a Node.js job inside the Lead Tracker: walks GHL's message export (500 per page), calls the live status endpoint for each email (delivered, opened, clicked, failed split into hard, soft and blocked), and looks up contacts for names and unsubscribe reasons.",
        "Caches everything locally so a stopped run resumes where it left off, and packs the results into about 30 Firestore documents so the dashboard loads in one read.",
        "Scheduled it to run daily, with a light '--days=3' mode, and to re-check engagement for 90 days so late opens are counted.",
        "Flagged clicks made by email security scanners and shows the evidence (time-to-click), so bot clicks do not inflate engagement."
      ],
      testing: [
        "Found that GHL's export reports stale statuses, so I switched to the per-email live status endpoint and compared the results against the GHL UI on sample sends.",
        "Fixed a text-encoding issue in the exported subject lines with a dedicated fix_encoding step.",
        "Handled the GHL daily API allowance: the job publishes partial results, waits, and continues instead of failing."
      ],
      outcome: [
        "Campaign reporting went from a manual, after-the-fact spreadsheet to a daily automatic refresh.",
        "The team can compare campaigns on real delivery, open, click, bounce and unsubscribe data, with bot clicks separated out.",
        "The Excel output still exists for anyone who prefers a workbook, built from the same API data."
      ]
    },
    {
      slug: "calendly-salesmessage-sms",
      title: "Calendly to SalesMessage Booking Texts",
      category: "Integrations",
      featured: false,
      year: "2026",
      client: "Pheenyx Capital Investment",
      role: "Builder",
      tagline: "Every Calendly booking triggers an SMS confirmation and reminders through SalesMessage. Cancellations and reschedules clean up after themselves.",
      tools: ["Google Apps Script", "Calendly API & Webhooks", "SalesMessage API", "Google Sheets"],
      metrics: [
        { value: "3", label: "Booking paths covered: lead, team, AI booking agent" },
        { value: "2", label: "Reminders queued per call (24h and 1h)" },
        { value: "0", label: "Verification codes sent to leads" }
      ],
      challenge: "Calendly's own SMS reminders asked leads for a verification code, and bookings made by the team or by the SalesMessage AI booking agent did not reliably trigger texts at all.",
      approach: [
        "Turned off Calendly SMS and built a Google Apps Script that receives Calendly booking webhooks and sends the confirmation through the SalesMessage API.",
        "Queued 24-hour and 1-hour reminders. On cancellation the queued reminders are deleted and the lead gets a 'want to rebook?' text; on reschedule the old reminders are replaced.",
        "Phone lookup with a fallback: use the number from the booking form if present, otherwise find the SalesMessage contact with the same email.",
        "Tokens are stored in Script Properties, never in code."
      ],
      testing: [
        "Every booking and every error is logged to a Google Sheet, and failures are emailed, so silent failures are impossible.",
        "Tested each path (self-booked, team-booked on behalf, rescheduled, cancelled) and wrote team rules for the one edge case (a new lead with no SalesMessage record)."
      ],
      outcome: [
        "Leads get an immediate text with the time and join link, whoever booked the call.",
        "No more verification-code friction, and no stale reminders after a cancellation."
      ]
    },
    {
      slug: "calendly-ghl-call-outcomes",
      title: "Call Outcome Automation: Calendly to GoHighLevel",
      category: "Integrations",
      featured: false,
      year: "2026",
      client: "Pheenyx Capital Investment",
      role: "Solution designer",
      tagline: "Booked calls move themselves through a GHL pipeline to Completed or Missed, and the right follow-up email fires.",
      tools: ["Make.com", "GoHighLevel Workflows", "Calendly", "Zoom"],
      metrics: [
        { value: "3", label: "Pipeline stages moved automatically" },
        { value: "1", label: "Human click (no-show) in the whole flow" },
        { value: "2", label: "Designs: Make.com, then GHL-native" }
      ],
      challenge: "After every sales call someone had to move the contact in GoHighLevel and send the right email by hand. The client asked for it to be decided automatically by time, but time alone cannot tell a completed call from a no-show.",
      approach: [
        "Designed an 'assume completed unless flagged' model: after the scheduled end time the contact moves to Call Completed, unless it was marked as a no-show or cancelled in Calendly, in which case it moves to Missed Call.",
        "Built it first as two Make.com scenarios (instant booking webhook to a GHL contact and opportunity; a daily outcome sweep), with the emails kept in GHL workflows for deliverability and unsubscribe handling.",
        "When GoHighLevel released a native Calendly integration in June 2026, I rewrote the build guide around it, which removed Make.com and one system to maintain. The Make version stays as a documented fallback.",
        "Documented a phase-2 upgrade using Zoom participant reports, including its 85–90% accuracy limit and why it should wait."
      ],
      outcome: [
        "Call follow-up runs without manual pipeline updates.",
        "Lower running cost and fewer moving parts after the switch to the native integration."
      ]
    },
    {
      slug: "linkedin-webinar-pipeline",
      title: "LinkedIn Webinar to Pipeline Agent",
      category: "AI & Automation",
      featured: false,
      year: "2026",
      client: "Pheenyx Capital Investment",
      role: "Builder",
      tagline: "One command finds the latest LinkedIn webinar, pulls every registrant and sorts them into Attended and Not Attended stages in GoHighLevel.",
      tools: ["Claude (AI agent skill)", "ClickMeeting API", "GoHighLevel API", "Scheduled tasks"],
      metrics: [
        { value: "1", label: "Command per webinar" },
        { value: "2", label: "Stages sorted automatically" },
        { value: "7", label: "Day auto-cleanup back to New Lead" }
      ],
      challenge: "After each LinkedIn webinar, registrants had to be exported from ClickMeeting and moved into the 'LINKEDIN UNLOCKED: Prospect Portal' pipeline by hand, and contacts nobody followed up on were never cleaned up.",
      approach: [
        "Built an AI agent skill that finds the most recent ClickMeeting webinar with 'LinkedIn' in the title and pulls all registrants and their attendance.",
        "Creates or updates each person in GoHighLevel and places them in the Attended or Not Attended stage.",
        "Schedules a 7-day cleanup that moves untouched contacts back to New Lead, so the board reflects real follow-up."
      ],
      outcome: [
        "Post-webinar pipeline work dropped from a manual export-and-sort to one instruction.",
        "Follow-up starts the same day, and stale contacts no longer clutter the active stages."
      ]
    },

    /* ===================== UNDERWRITING (UW) & ACQUISITIONS ===================== */
    {
      slug: "underwriting-agent-msa",
      title: "Underwriting Agent: Auto-Populating the MSA Model",
      category: "Underwriting",
      featured: false,
      year: "2026",
      client: "Pheenyx Capital Investment",
      role: "Underwriter & builder",
      tagline: "An agent that reads a deal's rent roll and T12 and fills the 21-sheet MSA underwriting template, so underwriting starts at analysis instead of data entry.",
      tools: ["Python", "openpyxl", "Claude Code", "Excel (MSA v2)"],
      metrics: [
        { value: "21", label: "Sheets in the MSA model it understands" },
        { value: "2",  label: "Raw inputs mapped: rent roll and T12" },
        { value: "5",  label: "States with rule-of-thumb benchmarks (GA, NC, SC, TN, TX)" }
      ],
      challenge: "Every deal starts with copying a fresh MSA v2 template and pasting a property manager's rent roll and trailing-12 statement into it by hand. Exports from Yardi, RealPage, AppFolio and others all look different, so this step was slow and easy to get wrong.",
      approach: [
        "Mapped the MSA v2 template field by field (Summary, _RR_, _T12_, Unit_Mix, ProForma, Renovation, Debt, SOFR_FC, ACQ_Costs and more) and documented it in a plan the team can read.",
        "Wrote a Python agent that copies the master template for a deal, reads the raw rent roll and T12 exports, and writes them into the right sheets and columns.",
        "Ran it on a live deal folder (rent roll, 12-month income statement and offering memo) and checked the populated model against the source documents.",
        "Organised the acquisition folders (current deals by month, past deals, rule-of-thumb numbers per state) so the agent and the team find the same files."
      ],
      outcome: [
        "A new deal's model is populated in minutes, not hand-keyed.",
        "Less transcription risk in the numbers that drive the go or no-go decision.",
        "The documented field map makes the model easier for new analysts to learn."
      ]
    },
    {
      slug: "underwriting-ai-skill-suite",
      title: "AI Underwriting Skill Suite: CoStar, Rent Roll, T12 & Tax",
      category: "AI & Automation",
      featured: true,
      year: "2026",
      client: "Pheenyx Capital Investment",
      role: "Builder",
      tagline: "Five reusable AI skills that turn the PDFs every deal arrives with into underwriting-ready Excel and summaries.",
      tools: ["Claude Skills", "Python", "PDF extraction", "Excel", "Web research"],
      metrics: [
        { value: "5", label: "Skills in daily underwriting use" },
        { value: "3", label: "Scenarios produced (Conservative / Moderate / Aggressive)" },
        { value: "9", label: "Standard rent roll columns extracted" }
      ],
      challenge: "Each deal comes with a CoStar report, a rent roll PDF, a T12 PDF and property tax documents. Reading them and re-typing the numbers took hours per deal before any real analysis began.",
      approach: [
        "CoStar Multifamily Underwriting skill: extracts rent comps by bedroom, submarket and metro forecasts (rent growth, vacancy, supply, absorption), sales comps and cap rates. Outputs comp tables, a rent-increase recommendation per unit type, and Conservative, Moderate and Aggressive underwriting metrics.",
        "Rent Roll to Excel skill: pulls unit, unit type, square feet, tenant, market rent, effective rent, move-in, lease start and lease end from Yardi, RealPage, OneSite, AppFolio, Entrata and MRI reports.",
        "T12 to Excel skill: converts trailing-12 income statements into formatted spreadsheets.",
        "Tax Assistant skill: extracts property-tax fields and fills gaps (county, assessment cycle, taxable value %) with web research.",
        "Excel Rent Comp Filler skill: writes the CoStar comps straight into the Unit Mix tab of the open underwriting model."
      ],
      outcome: [
        "Document intake that took hours per deal now takes one instruction per document.",
        "Every deal is screened against the same three scenarios, which makes deals comparable.",
        "The skills are packaged files, so any team member can run them."
      ]
    },
    {
      slug: "deal-sourcing-agent",
      title: "Multifamily Deal Sourcing Agent",
      category: "AI & Automation",
      featured: false,
      year: "2026",
      client: "Pheenyx Capital Investment",
      role: "Builder",
      tagline: "Sweeps broker inventories, filters to the buy box, enriches with area data and writes only new deals into the acquisition tracker.",
      tools: ["Claude Code skill", "Python", "Broker JSON APIs (Buildout)", "Excel"],
      metrics: [
        { value: "1", label: "Command for a full sweep" },
        { value: "0", label: "Duplicate rows (deduped by address)" },
        { value: "Dry-run", label: "Preview mode before writing" }
      ],
      challenge: "Sourcing meant visiting broker websites one by one, copying listings into the 'Deals Screened' tracker, and checking by hand whether each property was already there.",
      approach: [
        "Read broker inventories through their JSON APIs instead of scraping pages, which avoids bot walls and broken selectors.",
        "Filtered to multifamily in the target states, enriched each candidate with area data, and deduplicated against existing tracker rows by street address.",
        "Added --dry-run, --limit and --no-cache options, plus a second mode that ingests candidates pasted from broker links.",
        "Kept a sourcing-sites list and the acquisition tracker as the single destination."
      ],
      outcome: [
        "New opportunities reach the tracker in one run, already filtered and deduplicated.",
        "The analyst's time goes to screening deals, not copying listings."
      ]
    },
    {
      slug: "multifamily-underwriting-engine",
      title: "Multifamily Underwriting Engine",
      category: "Underwriting",
      featured: false,
      year: "2025–2026",
      client: "Pheenyx Capital Investment",
      role: "Underwriter",
      tagline: "One standard model that takes a deal from broker email to investment-committee decision, with the downside already priced in.",
      tools: ["Excel (MSA v2)", "CoStar", "Power BI", "SQL"],
      metrics: [
        { value: "3",   label: "Return scenarios per deal" },
        { value: "T12", label: "Normalised before any assumption" },
        { value: "5",   label: "Target states underwritten" }
      ],
      challenge: "Deals arrived in different shapes: one broker's OM, another's rent roll export, a third's back-of-envelope pro forma. Without one method, two deals could not be compared fairly and optimistic assumptions slipped through.",
      approach: [
        "Normalise T12 income statements and rent rolls into one comparable structure before applying assumptions.",
        "Present every deal as Conservative, Moderate and Aggressive scenarios, never a single number.",
        "Validate assumptions with rent and sales comps, cap rates and submarket forecasts.",
        "Run sensitivity tests on exit cap, rent growth and expense inflation to find the variable that breaks the deal.",
        "Support due diligence with broker communication, LOIs and buyer questionnaires."
      ],
      outcome: [
        "Every acquisition is underwritten the same way, so go/no-go decisions are comparable.",
        "Downside risk is quantified before diligence, not discovered during it."
      ]
    },
    {
      slug: "bi-dashboard-suite",
      title: "Investor Metrics & Pipeline Reporting Suite",
      category: "Business Intelligence",
      featured: false,
      year: "2025–2026",
      client: "Pheenyx Capital Investment",
      role: "BI developer",
      tagline: "Power BI and Excel reporting across investors, pipeline, email marketing and Calendly calls.",
      tools: ["Power BI", "DAX", "Excel", "SQL"],
      metrics: [
        { value: "1", label: "Investor Metrics Power BI dashboard" },
        { value: "4", label: "Reporting areas: investors, pipeline, email, calls" },
        { value: "↓", label: "Reports rebuilt by hand" }
      ],
      challenge: "Investor data, CRM pipeline exports, email campaign results and Calendly call logs each lived in their own workbook and were rebuilt by hand every cycle.",
      approach: [
        "Built an Investor Metrics Dashboard in Power BI over the cash-flow investor data.",
        "Built analysis workbooks for the GHL pipeline, email marketing, Calendly calls and team performance.",
        "Moved the most-used reports to the automated syncs (see the Lead Tracker and Email Reporting cases), so they refresh instead of being rebuilt."
      ],
      outcome: [
        "One set of numbers across investor, pipeline and marketing reporting.",
        "Report preparation shifted from manual rebuilding to refreshing."
      ]
    },
    {
      slug: "deal-screening-review-process",
      title: "Structured Deal Review Process",
      category: "Operations",
      featured: false,
      year: "2025",
      client: "Pheenyx Capital Investment",
      role: "Process designer",
      tagline: "A standard way to screen, document and present opportunities, with acquisition and broker-relations trackers behind it.",
      tools: ["Excel", "CRM", "SOPs"],
      metrics: [
        { value: "1", label: "Acquisition deal tracker" },
        { value: "1", label: "Broker relations tracker" },
        { value: "↑", label: "Consistency of screening" }
      ],
      challenge: "Sourcing produced opportunities, but screening depth depended on who picked a deal up and how busy that week was.",
      approach: [
        "Mapped the real path from first contact to committee, including undocumented steps.",
        "Defined screening stages with entry and exit criteria.",
        "Built the acquisition deal tracker, broker relations tracker, LOI templates and track-record booklet used in outreach.",
        "Wrote SOPs for contact activity tracking so investor and broker touchpoints are recorded the same way."
      ],
      outcome: [
        "Decision-makers see every deal in the same reviewable format.",
        "Due diligence starts from an organised record."
      ]
    },

    /* ===================== WEBSITES ===================== */
    {
      slug: "montrose-investor-landing",
      title: "Montrose Berkeley Lake Investor Landing Page + Analytics",
      category: "Web Development",
      featured: true,
      year: "2026",
      client: "Pheenyx Capital Investment",
      role: "Developer",
      tagline: "Investor landing page for a live offering, with its own privacy-friendly analytics dashboard, Meta Pixel events and webinar registration built in.",
      tools: ["HTML/CSS/JS", "Serverless functions", "Meta Pixel", "ClickMeeting embed", "LeadConnector (GHL) forms", "Vercel / Netlify"],
      links: [
        { label: "Live site", url: "https://montrose.phcinvest.com/" }
      ],
      metrics: [
        { value: "53", label: "Commits" },
        { value: "2",  label: "Analytics systems kept in sync" },
        { value: "0",  label: "Build steps (fast, static)" }
      ],
      challenge: "The capital raise needed one page that explains the deal, takes webinar registrations and investor interest, and shows the team which calls to action actually work.",
      approach: [
        "Built a static single-page site with gallery, press and replay/watch pages.",
        "Embedded ClickMeeting webinar registration and GoHighLevel (LeadConnector) forms so leads flow straight into the CRM.",
        "Wrote a first-party collector (/api/track) and a password-protected /admin dashboard (/api/stats) using a salted visitor hash instead of cookies.",
        "Mirrored the named CTA events into the Meta Pixel from one event layer, so the two analytics systems never drift apart."
      ],
      testing: [
        "Kept the analytics logic in pure modules unit-tested without the hosting runtime.",
        "Built a mock server that runs the same modules locally, with a SEED option that fills the dashboard with synthetic traffic for testing charts."
      ],
      outcome: [
        "Live on the company's domain and used for the offering's webinars.",
        "The team can see which CTAs convert, without third-party cookies on the page."
      ]
    },
    {
      slug: "my-expansive-life-website",
      title: "My Expansive Life: Website, Blog CMS & AI Assistant",
      category: "Web Development",
      featured: true,
      year: "2026",
      client: "My Expansive Life (MXL)",
      role: "Full-stack developer",
      tagline: "A marketing site with its own blog CMS, course, community and affiliate pages, and an AI assistant on every public page.",
      tools: ["React 19", "Vite", "Tailwind v4", "Firebase Auth & Firestore", "Cloudinary", "TipTap", "OpenRouter AI", "Vercel"],
      links: [
        { label: "Live site", url: "https://www.myexpansivelife.com/" }
      ],
      metrics: [
        { value: "84", label: "Commits" },
        { value: "9",  label: "Admin CMS pages" },
        { value: "6",  label: "Public sections" }
      ],
      challenge: "The brand needed a site built from its Figma designs that non-technical staff could publish to, while still ranking in search and capturing leads.",
      approach: [
        "Built the public site (home, blogs, LinkedIn Unlocked course, The Circle community, affiliate programme, webinars) from the Figma board.",
        "Built a private admin CMS: rich-text editor, scheduling, analytics, inbox, editorial calendar and revenue pages.",
        "Added an AI chat assistant through a serverless endpoint, so the AI keys stay on the server and never reach the public bundle.",
        "Wrote a rebuild endpoint that redeploys on publish so each post gets a prerendered page, sitemap entry and search-engine ping.",
        "Added Meta Pixel with SPA page views and a Playbook lead event."
      ],
      outcome: [
        "Staff publish and schedule articles themselves.",
        "Lead capture and ad attribution are built into the site."
      ]
    },
    {
      slug: "affiliate-paywall-system",
      title: "Affiliate & Paywall Commission System",
      category: "Systems",
      featured: false,
      year: "2025–2026",
      client: "Pheenyx Capital / My Expansive Life",
      role: "Systems builder",
      tagline: "Affiliate tracking and paid access connected to commission and revenue reporting.",
      tools: ["Web development", "CRM", "Workflow automation", "Excel"],
      links: [
        { label: "Live affiliate page", url: "https://www.myexpansivelife.com/affiliate" }
      ],
      metrics: [
        { value: "2", label: "Revenue mechanisms: affiliate and paywall" },
        { value: "1", label: "Commission ledger" },
        { value: "↑", label: "Attribution clarity" }
      ],
      challenge: "Marketing produced activity, but who drove which sale and what commission it earned was reconciled by hand, if at all.",
      approach: [
        "Built affiliate tracking tied to the commission structure, captured at the moment of conversion.",
        "Connected paid course access to the same customer record.",
        "Built revenue and commission reporting from one ledger."
      ],
      outcome: [
        "Commissions and revenue are visible without manual reconciliation.",
        "Campaigns are judged on tracked revenue."
      ]
    },
    {
      slug: "pheenyx-capital-website",
      title: "Pheenyx Capital Company Website (Framer)",
      category: "Web Development",
      featured: true,
      year: "2026",
      client: "Pheenyx Capital Investment",
      role: "Designer & developer: built it end to end",
      tagline: "I designed and built the firm's full website in Framer: 11 sections, property pages, events, webinars and investor education. I still run and update it.",
      tools: ["Framer", "Framer CMS", "Responsive design", "Copywriting", "Claude + Framer connector"],
      links: [
        { label: "Live site", url: "https://phcinvest.com" }
      ],
      metrics: [
        { value: "11", label: "Sections designed and built" },
        { value: "100%", label: "Built by me in Framer" },
        { value: "AI", label: "Assisted page edits" }
      ],
      challenge: "The firm needed one place where investors could see its properties, current deals, events and webinars, learn how passive investing works, and get in touch. It also had to be easy to keep current, because dates and offers change every week.",
      approach: [
        "Designed and built the whole site myself in Framer, from a blank project to the live phcinvest.com.",
        "Built the home page, Our Properties, a page for each property, Events, Webinars, Deals, Passive Income education, Testimonials, About, Blog and Contact.",
        "Used Framer's content system so new properties, events and blog posts are added from a form, without redesigning anything.",
        "Made every page work on phones, tablets and desktops.",
        "Connected the webinar and contact forms to the company's CRM so every sign-up lands with the sales team.",
        "Set up an AI editing workflow through the Framer connector, so routine edits keep the site's style."
      ],
      outcome: [
        "A complete, professional website the firm uses every day to win and inform investors.",
        "New webinars, events and deals go live the same day, without waiting for a designer.",
        "Sign-ups from the site go straight into the CRM, so no lead is lost."
      ]
    },
    {
      slug: "outside-the-grind-newsletter",
      title: "Outside the Grind: Newsletter Landing Page",
      category: "Web Development",
      featured: false,
      year: "2026",
      client: "Pheenyx Capital Investment",
      role: "Developer",
      tagline: "A focused sign-up page for the company's LinkedIn newsletter and lead-magnet ebook.",
      tools: ["HTML", "CSS", "JavaScript", "Vercel"],
      links: [
        { label: "Live site", url: "https://pheenyx-newsletter-landing-page.vercel.app" }
      ],
      metrics: [
        { value: "1", label: "Conversion goal" },
        { value: "0", label: "Build steps" },
        { value: "↑", label: "Newsletter sign-ups" }
      ],
      challenge: "The newsletter needed a page that does one thing: get a subscriber.",
      approach: [
        "Built a single-purpose landing page with ebook artwork and animated hero copy.",
        "Iterated on the hero (flat colour vs animated text) based on feedback."
      ],
      outcome: ["A live, fast landing page for newsletter growth."]
    },
    {
      slug: "her-consulting-website",
      title: "H.E.R Consulting Website",
      category: "Web Development",
      featured: false,
      year: "2026",
      client: "H.E.R Consulting",
      role: "Web developer",
      tagline: "A multi-page site for a public-health and program-evaluation consultancy, covering federal and state contracting, grant readiness and a portfolio by sector.",
      tools: ["HTML", "CSS", "JavaScript", "SEO (sitemap, robots, structured data)", "Vercel"],
      links: [
        { label: "Live site", url: "https://herconsultingbiz.com" }
      ],
      metrics: [
        { value: "15", label: "Pages" },
        { value: "4",  label: "Sector portfolios: federal, global, local, nonprofit" },
        { value: "1",  label: "Custom domain" }
      ],
      challenge: "The consultancy needed a credible site that explains several service lines to government and nonprofit buyers.",
      approach: [
        "Built pages for each service: federal and state contracting, grant readiness, program planning, evaluation and impact, and speaking.",
        "Added portfolio pages by sector and SME profiles.",
        "Set up SEO basics (sitemap, robots, canonical tags) and deployed on a custom domain."
      ],
      outcome: ["Live on the client's own domain."]
    },
    {
      slug: "sayso-style-shopify-theme",
      title: "Sayso Style: Shopify Clothing Theme",
      category: "Web Development",
      featured: false,
      year: "2026",
      client: "Sayso Style",
      role: "Theme developer",
      tagline: "A custom Online Store 2.0 Shopify theme for a clothing brand, with automated theme checks.",
      tools: ["Shopify Liquid", "Online Store 2.0", "JavaScript", "GitHub Actions (Theme Check)"],
      metrics: [
        { value: "15", label: "Page types with local preview" },
        { value: "CI", label: "Theme Check on every push" },
        { value: "1",  label: "Theme ready to import" }
      ],
      challenge: "The brand wanted its own storefront design that still imports and edits cleanly in Shopify.",
      approach: [
        "Built the theme (cart, product, search, collections, blog, newsletter).",
        "Added a clickable local preview for all 15 page types, kept out of the Shopify sync.",
        "Set up Theme Check in GitHub Actions and normalised line endings for the Shopify GitHub integration."
      ],
      testing: [
        "Fixed font CSS rendering as visible text and missing-translation headings.",
        "Fixed settings_data.json so it matches the documented schema, which is what Shopify needs to import the theme."
      ],
      outcome: ["A theme that passes Shopify's checks and imports cleanly."]
    },

    /* ===================== APPS & GAMES ===================== */
    {
      slug: "bestplace-ng",
      title: "BestPlaceNG: Find the Best Place to Live in Nigeria",
      category: "Apps & Games",
      featured: false,
      year: "2026",
      client: "Personal product",
      role: "Product builder",
      tagline: "Compare Nigerian cities by cost of living, safety, climate, schools and more, with an AI assistant and research agents that keep the city data current.",
      tools: ["Next.js", "TypeScript", "Tailwind v4", "Framer Motion", "Claude agents & skills", "Vercel"],
      links: [
        { label: "Live site", url: "https://best-place-ng.vercel.app" }
      ],
      metrics: [
        { value: "67", label: "Commits" },
        { value: "~49", label: "Cities in the curated dataset" },
        { value: "37", label: "States + FCT researched by agent" }
      ],
      challenge: "There was no BestPlaces-style comparison tool for Nigerian cities, and the data is scattered across many sources.",
      approach: [
        "Built an interactive Nigeria map, city search by name, state or ZIP (with same-name disambiguation) and city overview pages.",
        "Added a floating assistant with chat and browser voice input that recommends cities.",
        "Built AI research tooling: a city-data researcher agent and skills to update city data and write trending blog posts, organised by state and LGA.",
        "Added robots.txt, sitemap and a rate-limited API proxy."
      ],
      outcome: ["Phase 1 is live; listings and accounts are planned for phase 2."]
    },
    {
      slug: "ng-whot",
      title: "NG Whot: Online Multiplayer Card Game",
      category: "Apps & Games",
      featured: false,
      year: "2026",
      client: "Personal product",
      role: "Developer",
      tagline: "The Nigerian Whot card game with real-time online matches, matchmaking, tournaments and an admin portal.",
      tools: ["JavaScript", "Supabase (Postgres, Realtime, RLS)", "pg_cron", "Vercel"],
      links: [
        { label: "Live game", url: "https://ng-whot.vercel.app" }
      ],
      metrics: [
        { value: "Real-time", label: "State-synced multiplayer" },
        { value: "90s", label: "Heartbeat TTL for ghost players" },
        { value: "16", label: "Commits" }
      ],
      challenge: "Turn a popular local card game into an online game where strangers can be matched, play fairly and chat in real time.",
      approach: [
        "Built state-synced online multiplayer on Supabase, replacing an earlier bot fallback.",
        "Built matchmaking with automatic tournament pairing via pg_cron, invites, share links and a 1-hour search countdown.",
        "Designed a production architecture (wallets, escrowed wagers, platform commission, offline peer-to-peer play) and an admin portal."
      ],
      testing: [
        "Fixed ghost players blocking matchmaking with a heartbeat and a 90-second TTL, plus a fallback so a dropped host can't freeze 'Match Found'.",
        "Ran a full audit that fixed a double-fire race in the 'checkup' rule, a two-player tie-break, AI suit-calling and stale writes (sequence guard).",
        "Made every database security policy idempotent so the SQL can be re-run safely."
      ],
      outcome: ["Playable online today on desktop and mobile."]
    },
    {
      slug: "pepvella-app",
      title: "PepVella: Peptide Guide & Tracker App",
      category: "Apps & Games",
      featured: false,
      year: "2026",
      client: "Personal product",
      role: "Full-stack developer",
      tagline: "An installable web app with a dosage calculator, peptide library, schedule and log, community, daily push reminders and an admin analytics panel.",
      tools: ["React", "Vite (PWA)", "Firebase Auth & Firestore", "Firebase Cloud Messaging", "Vercel cron"],
      links: [
        { label: "Live app", url: "https://pepvella.vercel.app" }
      ],
      metrics: [
        { value: "17", label: "App screens" },
        { value: "Daily", label: "Push reminders" },
        { value: "PWA", label: "Installable on phones" }
      ],
      challenge: "People following peptide protocols tracked doses in notes apps, with no reminders and no trustworthy reference.",
      approach: [
        "Built a calculator, a peptide library and detail pages, learning articles, a schedule, a log and a community feed.",
        "Added push notifications with a daily reminder job, plus privacy, terms, support and account deletion.",
        "Built an admin panel with login location, daily time in app, page visits and reading per user."
      ],
      testing: [
        "Required verified email for password accounts and admins.",
        "Added token refresh and retry on admin permission errors, with clearer messages."
      ],
      outcome: ["Live and installable as an app."]
    },
    {
      slug: "ui-blockchain-student-portal",
      title: "Blockchain Student Fees Portal (University of Ibadan)",
      category: "Apps & Games",
      featured: false,
      year: "2026",
      client: "CSC302 Group A52, University of Ibadan",
      role: "Developer of the implementation",
      tagline: "Student, lecturer and bursary portals that simulate fee payment on a blockchain ledger, with verifiable receipts and tamper detection.",
      tools: ["JavaScript", "Node.js", "Firebase Firestore", "Vercel"],
      links: [
        { label: "Live demo", url: "https://cryptosimulationa52-ui-portal.vercel.app" }
      ],
      metrics: [
        { value: "3", label: "Portals: student, lecturer, bursary" },
        { value: "3", label: "Checks per receipt verification" },
        { value: "5", label: "Minute guided demo" }
      ],
      challenge: "Show, for a research project, how a blockchain ledger could make university fee payments transparent and tamper-evident.",
      approach: [
        "Built fee selection, checkout and a visible block-mining step that writes payments to a ledger.",
        "Built receipts with code, block hash and QR, a bursary ledger explorer and receipt verification.",
        "Added a 'demonstrate tampering' mode that shows the chain breaking at the altered block."
      ],
      testing: ["Included a Firestore smoke test and a static build check before deploy."],
      outcome: ["Presented with a research report and deck, with demo sign-ins for each portal."]
    },
    {
      slug: "voice-content-creator",
      title: "Voice Content Creator (Android)",
      category: "AI & Automation",
      featured: false,
      year: "2026",
      client: "Personal tool",
      role: "Developer",
      tagline: "A floating bubble that detects speech, records and transcribes it, then drafts two ready-to-post X/Twitter posts with AI.",
      tools: ["Android (Kotlin)", "Node.js", "Anthropic API", "GitHub Actions (APK build)"],
      metrics: [
        { value: "2", label: "Versions: native Android and web" },
        { value: "2", label: "Posts drafted per recording" },
        { value: "CI", label: "APK built by GitHub Actions" }
      ],
      challenge: "Good content ideas come up in conversation and get lost before they are written down.",
      approach: [
        "Built a native Android app with an overlay bubble that asks 'Sound detected, record it?' and can capture internal audio.",
        "Sends the transcript to an AI model that writes two posts.",
        "Set up a GitHub Actions workflow that builds the APK without Android Studio; kept a web version as the iPhone fallback."
      ],
      outcome: ["Ideas captured in the moment become ready-to-post drafts."]
    },
    {
      slug: "financial-freedom-calculator",
      title: "Financial Freedom Calculator",
      category: "Apps & Games",
      featured: false,
      year: "2026",
      client: "Pheenyx Capital Investment",
      role: "Developer",
      tagline: "A lead-generating retirement calculator comparing a traditional savings path with multifamily investing, which sends results to GoHighLevel.",
      tools: ["Next.js", "TypeScript", "Tailwind", "Supabase Auth & Postgres (RLS)", "Recharts", "GoHighLevel webhook"],
      metrics: [
        { value: "2", label: "Paths compared" },
        { value: "3 min", label: "Delayed results email via GHL" },
        { value: "RLS", label: "Each user sees only their own data" }
      ],
      challenge: "Investor education needed an interactive tool that shows the numbers and captures the lead.",
      approach: [
        "Built the calculator, results dashboard with growth charts, and 401(k)/IRA planner storytelling.",
        "Saved every submission per user in Supabase with row-level security.",
        "Posted name, email, inputs and results to a GoHighLevel inbound webhook, which sends the results email and adds the contact to the CRM.",
        "Wrote an Excel version and a plain-English formulas document for the team."
      ],
      outcome: ["Every calculation becomes a CRM contact with context for follow-up."],
      note: "Demo available on request."
    },
    {
      slug: "fintech-wallet-ui",
      title: "Mobile Wallet UI (React)",
      category: "Apps & Games",
      featured: false,
      year: "2026",
      client: "UI study",
      role: "Front-end developer",
      tagline: "A mobile banking home and profile screen built in React to practise fintech UI patterns.",
      tools: ["React", "Vite", "Tailwind", "Lucide icons"],
      metrics: [
        { value: "2", label: "Screens" },
        { value: "1", label: "Bottom navigation" },
        { value: "UI", label: "Study project" }
      ],
      challenge: "Practise building a dense, mobile-first fintech interface.",
      approach: ["Built a balance card with show/hide, quick actions and bottom navigation."],
      outcome: ["A reusable mobile UI starter."]
    },

    /* ===================== VIDEO & CONTENT ===================== */
    {
      slug: "tech-they-dont-explain",
      title: "The Tech They Don't Explain: AI Video Production Pipeline",
      category: "Video & Content",
      featured: true,
      year: "2026",
      client: "YouTube channel (own)",
      role: "Writer, producer, automation builder",
      tagline: "Animated explainer videos in several styles (whiteboard doodle, documentary, kinetic text, illustrated scenes and brand intros), made with an AI production system I built.",
      tools: ["Claude skills", "Python video rendering", "ChatGPT images", "ElevenLabs voice", "DaVinci Resolve", "VideoScribe"],
      metrics: [
        { value: "180", label: "Scripts written (3 volumes of 60)" },
        { value: "11", label: "Finished videos" },
        { value: "40",  label: "Scenes rendered per video (15 s each)" }
      ],
      challenge: "Making 6 to 8 minute animated explainers on a schedule means writing, storyboarding, creating images and animating every scene. That is far too much manual work for one person.",
      approach: [
        "Whiteboard doodle animation (VideoScribe style): a white board where a realistic hand draws each idea as it is explained.",
        "Documentary style ('Data Noir'): dark, cinematic, investigative scenes with film grain and soft bokeh.",
        "Kinetic typography: bold text that appears word by word, in time with the voice-over, for vertical shorts.",
        "Illustrated explainer scenes and doodle overlays that animate above a presenter while they talk.",
        "Animated brand intros and logo reveals, plus matching thumbnails and channel banners.",
        "Behind it all, an AI system I built turns a script into a 40-scene storyboard with image prompts, renders each scene as HD video and checks every file before editing."
      ],
      outcome: [
        "A finished explainer can be produced from a script in a fraction of the manual time.",
        "Every video follows the same structure and quality checks, whichever style it uses."
      ],
      note: "Add the YouTube channel link in data.js (youtube:) to link it here."
    },
    {
      slug: "ai-website-tutorial-videos",
      title: "AI Website Builder Tutorial Videos",
      category: "Video & Content",
      featured: false,
      year: "2026",
      client: "Own content",
      role: "Creator",
      tagline: "Screen-recorded tutorials showing websites transformed with a single AI prompt, published with captions.",
      tools: ["Screen recording", "Video editing", "SRT captions", "Framer", "AI website builders"],
      metrics: [
        { value: "3", label: "Tutorials" },
        { value: "SRT", label: "Captions on each" },
        { value: "1", label: "Framer template walkthrough" }
      ],
      challenge: "Show non-developers what AI website tools can really do.",
      approach: [
        "Screen-recorded tutorials with a picture-in-picture presenter.",
        "Word-by-word on-screen captions so the videos work with the sound off, plus caption files and audio versions.",
        "Fast-paced editing for short-form platforms, with a longer walkthrough of editing a website template."
      ],
      outcome: ["A ready library of tutorial content for YouTube and social."]
    },
    {
      slug: "onda-pressure-football",
      title: "Onda Pressure: Football Analysis Deck & Intro Animation",
      category: "Video & Content",
      featured: false,
      year: "2026",
      client: "Onda Pressure",
      role: "Designer & animator",
      tagline: "A transfer-analysis presentation generated by script, with an animated intro for a football content brand.",
      tools: ["PowerPoint", "PowerShell automation", "AI image generation", "Video animation"],
      metrics: [
        { value: "2", label: "Animated intros" },
        { value: "5", label: "Slides rendered by script" },
        { value: "2", label: "Deck versions" }
      ],
      challenge: "Produce a branded transfer-analysis deck and video intro quickly.",
      approach: [
        "Generated and rendered the deck with PowerShell scripts, using custom tactical-pitch and player visuals.",
        "Produced two animated football intros for the brand."
      ],
      outcome: ["A branded deck and intro delivered together."]
    },
    {
      slug: "linkedin-unlocked-course",
      title: "LinkedIn Unlocked: Playbook, Course & Content Agent",
      category: "Operations",
      featured: false,
      year: "2026",
      client: "Pheenyx Capital / My Expansive Life",
      role: "Course builder",
      tagline: "A LinkedIn capital-raising playbook and a 5-module course, with the modules generated from structured data by script.",
      tools: ["Python", "python-docx", "Claude", "Word / PDF"],
      links: [
        { label: "Course page", url: "https://www.myexpansivelife.com/courses/linkedin-unlocked" }
      ],
      metrics: [
        { value: "5", label: "Course modules" },
        { value: "1", label: "Playbook ebook" },
        { value: "JSON", label: "Modules built from data" }
      ],
      challenge: "Teaching material for the LinkedIn course was being rewritten by hand for every revision.",
      approach: [
        "Stored each module's content as JSON and wrote build_module.py to generate formatted Word modules from it.",
        "Wrote the LinkedIn Unlocked Playbook, messaging playbook, post templates, quizzes and cohort agendas.",
        "Built a LinkedIn content agent seeded with success stories."
      ],
      outcome: ["Course revisions are a data edit and a rebuild, not a rewrite."]
    },
    {
      slug: "conference-speaking-tracker",
      title: "Conference, Podcast & Paid Speaking Tracker",
      category: "Analytics",
      featured: false,
      year: "2026",
      client: "Speaker sourcing",
      role: "Builder",
      tagline: "A research pipeline that builds a 2027 conference, podcast and paid-speaking tracker in Excel from JSON data.",
      tools: ["Python", "openpyxl", "JSON", "Excel"],
      metrics: [
        { value: "3", label: "Trackers: conferences, podcasts, paid speaking" },
        { value: "3", label: "Research batches merged" },
        { value: "Live", label: "Deadline countdown formulas" }
      ],
      challenge: "Speaking opportunities were scattered across sites, with deadlines easy to miss.",
      approach: [
        "Collected opportunities in batches into JSON, filtered by audience.",
        "Generated the workbook with colour-coded audiences, validation dropdowns and countdown formulas, rebuilt in full on each run."
      ],
      outcome: ["One sortable tracker with deadlines that update themselves."]
    },

    /* ===================== DATA SCIENCE, BI & EARLIER WORK ===================== */
    {
      slug: "hospital-inventory-powerbi",
      title: "Hospital Supply Inventory Dashboard (Power BI)",
      category: "Business Intelligence",
      featured: false,
      year: "2026",
      client: "Portfolio project",
      role: "BI developer",
      tagline: "A star-schema Power BI model across 5 hospitals and 30 supply items, with 30 documented DAX measures.",
      tools: ["Power BI (PBIP)", "DAX", "TMDL", "Python", "Excel"],
      metrics: [
        { value: "30", label: "DAX measures" },
        { value: "5",  label: "Facilities modelled" },
        { value: "4",  label: "Tables in the star schema" }
      ],
      challenge: "Show stock against PAR levels, open orders and expiry risk across several facilities in one report.",
      approach: [
        "Built a star schema (Facilities, Items, Inventory, OpenOrders) saved as a Power BI project file so it can be version-controlled.",
        "Wrote 30 measures, all checked against the source workbook, with fixed snapshot-date logic so expiry windows don't drift.",
        "Scripted the report theme and formatting, and wrote a plain-English DAX guide."
      ],
      outcome: ["A documented, version-controlled dashboard that others can read and maintain."]
    },
    {
      slug: "ptcg-ai-battle-agent",
      title: "Card Game AI Battle Agent (Kaggle Competition)",
      category: "Data Science",
      featured: false,
      year: "2026",
      client: "Kaggle competition",
      role: "Competitor",
      tagline: "Strategy research and agent design for an AI card-battle competition: card-pool analysis, search-based play and a fair evaluation harness.",
      tools: ["Python", "Data analysis", "Monte Carlo tree search (ISMCTS)", "HTML reports"],
      metrics: [
        { value: "3", label: "Stage agent design" },
        { value: "Paired", label: "Seed evaluation protocol" },
        { value: "6", label: "Planned figures tied to the rubric" }
      ],
      challenge: "Win on more than leaderboard rank: the rubric also scores consistency, originality and robustness to lucky starts.",
      approach: [
        "Wrote ingestion and analysis scripts that turn the card data into a sortable, self-contained HTML report.",
        "Designed a heuristic, then ISMCTS, then distilled-evaluation agent.",
        "Built a paired-seed evaluation harness and an append-only experiment log."
      ],
      outcome: ["A rubric-driven plan and evidence base for the write-up."]
    },
    {
      slug: "machine-learning-projects",
      title: "Machine Learning & Analytics Projects",
      category: "Data Science",
      featured: false,
      year: "2022–2024",
      client: "Personal / study",
      role: "Data analyst",
      tagline: "Customer segmentation, price prediction, visualisation and web scraping projects.",
      tools: ["Python", "scikit-learn", "Pandas", "Tableau", "Web scraping"],
      metrics: [
        { value: "6", label: "Projects" },
        { value: "ML", label: "Supervised and unsupervised models" },
        { value: "BI", label: "Tableau visualisations" }
      ],
      challenge: "Build practical skills in modelling, prediction and data collection.",
      approach: [
        "Segmented customers with K-means clustering.",
        "Built regression models for real estate, market and television prices, with visualisations.",
        "Built a web scraper for data collection and Tableau dashboards."
      ],
      outcome: ["A foundation for the analytics and automation work in later cases."]
    },
    {
      slug: "pii-review-skill",
      title: "PII Review Skill for AI Data Labelling",
      category: "AI & Automation",
      featured: false,
      year: "2026",
      client: "AI training-data contract",
      role: "Reviewer & skill builder",
      tagline: "An AI skill that checks PII/BII transformation tasks against the project's guidelines and tag list.",
      tools: ["Claude Skills", "Quality assurance"],
      metrics: [
        { value: "25+", label: "PII categories handled" },
        { value: "3", label: "Issue types classified" },
        { value: "QA", label: "Consistent review" }
      ],
      challenge: "Reviewing many tasks against long, changing guidelines invites inconsistency.",
      approach: [
        "Encoded the guidelines, later clarifications and tag options in a skill that compares original and transformed values.",
        "Classifies each issue as missed PII, wrong transformation or false positive, and separates confirmed issues from uncertain ones."
      ],
      outcome: ["Faster, more consistent reviews."]
    },
    {
      slug: "inventory-reorder-tool",
      title: "Inventory Reorder & Coverage Tool",
      category: "Supply Chain",
      featured: false,
      year: "2023–2025",
      client: "Procurement operations, Spencer, IN",
      role: "Data analyst",
      tagline: "320 material parts in one system: reorder quantities, safety stock and expiry risk in a single view.",
      tools: ["Excel", "Tableau", "Power BI", "SQL", "SAP"],
      metrics: [
        { value: "320", label: "Material parts monitored" },
        { value: "5",   label: "Data sources unified" },
        { value: "↓",   label: "Wastage from expiry" }
      ],
      challenge: "Procurement decisions were made from SAP exports and separate spreadsheets, and expiring materials were noticed too late.",
      approach: [
        "Built an inventory management system for purchasing decisions.",
        "Built a reorder tool for quantities and safety stock from consumption trends.",
        "Flagged parts approaching expiry and expedited materials nearing full consumption.",
        "Combined Excel, Tableau, Power BI, SQL and SAP into one reporting system."
      ],
      outcome: [
        "All 320 parts covered by continuous reporting.",
        "Expiry wastage prevented by flagging in advance."
      ]
    },
    {
      slug: "amazon-retail-analytics",
      title: "Amazon Retail P&L Analytics",
      category: "Analytics",
      featured: false,
      year: "2022",
      client: "Daplomart Superstore",
      role: "Product research & analytics VA",
      tagline: "$7,000/month in revenue at 25% ROI, run from Excel models and disciplined product research.",
      tools: ["Excel", "Amazon Seller Central"],
      metrics: [
        { value: "$7k", label: "Monthly revenue managed" },
        { value: "25%", label: "ROI achieved" },
        { value: "70+", label: "Active products monthly" }
      ],
      challenge: "Multiple seller accounts, 70+ products and thin margins that punish bad sourcing.",
      approach: [
        "Managed accounts, listings, inventory and compliance.",
        "Researched products with defined margin thresholds.",
        "Built Excel models that drove replenishment across 70+ products a month."
      ],
      outcome: ["$7,000/month at 25% ROI and 15–20% margins."]
    }
  ],

  /* =============================================================
     PROJECTS PAGE (projects.html) — every case, grouped.
     Each slug must exist in cases above.
     ============================================================= */
  projectGroups: [
    { id: "phc", title: "CRM, integrations & automation",
      intro: "GoHighLevel CRM, webhooks, Calendly, ClickMeeting, SalesMessage and automated reporting for the firm's investor and marketing operations.",
      slugs: ["pheenyx-lead-tracker", "ghl-email-reporting-automation", "calendly-salesmessage-sms", "calendly-ghl-call-outcomes", "linkedin-webinar-pipeline", "bi-dashboard-suite", "affiliate-paywall-system", "linkedin-unlocked-course"] },
    { id: "web", title: "Websites",
      intro: "Company, investor, brand, client and e-commerce sites: most are live on their own domains.",
      slugs: ["pheenyx-capital-website", "montrose-investor-landing", "my-expansive-life-website", "outside-the-grind-newsletter", "her-consulting-website", "sayso-style-shopify-theme"] },
    { id: "apps", title: "Apps & games",
      intro: "Full-stack web apps, a multiplayer game, an Android app and a university research portal.",
      slugs: ["bestplace-ng", "ng-whot", "pepvella-app", "ui-blockchain-student-portal", "voice-content-creator", "fintech-wallet-ui"] },
    { id: "video", title: "Video animation & content",
      intro: "Animation styles I produce: whiteboard doodle (VideoScribe style), documentary, kinetic typography, illustrated explainers, screen-recorded tutorials and branded intros.",
      slugs: ["tech-they-dont-explain", "ai-website-tutorial-videos", "onda-pressure-football"] },
    { id: "uw", title: "Underwriting (UW) & acquisitions",
      intro: "Multifamily underwriting models, AI underwriting agents and the deal sourcing and review process behind them.",
      slugs: ["underwriting-agent-msa", "underwriting-ai-skill-suite", "deal-sourcing-agent", "multifamily-underwriting-engine", "deal-screening-review-process", "financial-freedom-calculator"] },
    { id: "data", title: "Data, BI, research & earlier work",
      intro: "Power BI, machine learning, competition research, AI data-labelling QA, and the supply chain and retail analytics roles that came first.",
      slugs: ["hospital-inventory-powerbi", "ptcg-ai-battle-agent", "machine-learning-projects", "conference-speaking-tracker", "pii-review-skill", "inventory-reorder-tool", "amazon-retail-analytics"] }
  ],

  /* =============================================================
     AI & AUTOMATION PAGE  (answers.html)
     Four write-ups, each linking to the cases behind it.
     ============================================================= */
  automations: [
    {
      "title": "Leads & CRM",
      "intro": "Getting every lead to the right person without anyone copying and pasting.",
      "items": [
        {
          "title": "New leads go straight into the pipeline",
          "before": "Copying form entries into a tracker by hand.",
          "after": "Every form submission becomes a contact, a pipeline card and a follow-up task for the right person, within seconds.",
          "slug": "pheenyx-lead-tracker"
        },
        {
          "title": "Webinar guests sorted automatically",
          "before": "Exporting the registrant list and marking who attended, one by one.",
          "after": "One command pulls the latest webinar's registrants and sorts them into 'Attended' and 'Not attended' in the CRM. People nobody followed up go back to 'New lead' after 7 days.",
          "slug": "linkedin-webinar-pipeline"
        },
        {
          "title": "Booking confirmation texts",
          "before": "Texting people by hand to confirm and remind them about calls.",
          "after": "Each booked call sends a confirmation text and reminders on its own. If it's cancelled or moved, the texts update too.",
          "slug": "calendly-salesmessage-sms"
        },
        {
          "title": "Call outcomes and follow-up emails",
          "before": "Checking each call and sending the follow-up by hand.",
          "after": "Calls move themselves to 'Completed' or 'Missed', and the right follow-up email goes out.",
          "slug": "calendly-ghl-call-outcomes"
        },
        {
          "title": "Calculator results sent to the CRM",
          "before": "Leads from the website calculator had to be added by hand.",
          "after": "When someone finishes the calculator, their results are emailed to them and they're added to the CRM automatically.",
          "slug": "financial-freedom-calculator"
        },
        {
          "title": "Investor page activity tracked",
          "before": "No idea what visitors did on the page.",
          "after": "Every visit, scroll and button click is recorded in a private dashboard and sent to the ad platform, cookie-free.",
          "slug": "montrose-investor-landing"
        }
      ]
    },
    {
      "title": "Reports & dashboards",
      "intro": "Reports that build and refresh themselves.",
      "items": [
        {
          "title": "Daily email campaign report",
          "before": "Building email marketing spreadsheets by hand.",
          "after": "Every morning it pulls opens, clicks and replies for every campaign and publishes the report.",
          "slug": "ghl-email-reporting-automation"
        },
        {
          "title": "Daily call report",
          "before": "Counting bookings, no-shows and reschedules by hand.",
          "after": "Every booking, cancellation, no-show and AI meeting summary syncs daily into the team's dashboard.",
          "slug": "pheenyx-lead-tracker"
        },
        {
          "title": "Business dashboards",
          "before": "Numbers scattered across spreadsheets.",
          "after": "Power BI and Excel dashboards for investors, pipeline, email and calls, refreshed from the source data.",
          "slug": "bi-dashboard-suite"
        },
        {
          "title": "Hospital stock alerts",
          "before": "Finding low or expiring stock by scrolling spreadsheets.",
          "after": "A report that flags what to reorder and what expires in the next 30, 60 or 90 days.",
          "slug": "hospital-inventory-powerbi"
        },
        {
          "title": "Reorder quantities worked out",
          "before": "Guessing when to reorder 320 parts.",
          "after": "Reorder points, safety stock and expiry risk calculated in one view.",
          "slug": "inventory-reorder-tool"
        }
      ]
    },
    {
      "title": "AI agents that do the paperwork",
      "intro": "AI that reads documents and fills in the work.",
      "items": [
        {
          "title": "Deal documents read and entered",
          "before": "Hours typing rent rolls and income statements into a spreadsheet.",
          "after": "An AI agent reads the documents and fills in the 21-sheet analysis template. The analyst starts at the review step.",
          "slug": "underwriting-agent-msa"
        },
        {
          "title": "A set of AI document tools",
          "before": "Pulling numbers out of tax bills, market reports and statements by hand.",
          "after": "Separate AI skills for each document type, which extract the figures and drop them into the model.",
          "slug": "underwriting-ai-skill-suite"
        },
        {
          "title": "New deals found automatically",
          "before": "Checking broker websites one by one.",
          "after": "An agent checks broker listings, keeps only deals that fit the criteria, adds area data and writes just the new ones into the tracker.",
          "slug": "deal-sourcing-agent"
        },
        {
          "title": "City data kept up to date",
          "before": "Researching facts for 1,000+ cities by hand.",
          "after": "AI research agents update city data and write blog posts on trending topics.",
          "slug": "bestplace-ng"
        },
        {
          "title": "Website questions answered",
          "before": "Visitors emailing the same questions.",
          "after": "An AI assistant on every page answers questions about the course, community and events.",
          "slug": "my-expansive-life-website"
        },
        {
          "title": "Data reviews checked against the rules",
          "before": "Checking every task against a long guideline document.",
          "after": "An AI skill checks each task against the project's rules and tag list.",
          "slug": "pii-review-skill"
        },
        {
          "title": "Speaking-opportunity tracker built",
          "before": "Researching conferences and podcasts by hand.",
          "after": "A research pipeline builds the full tracker in Excel from collected data.",
          "slug": "conference-speaking-tracker"
        }
      ]
    },
    {
      "title": "Content & video",
      "intro": "Turning a script or a recording into finished content.",
      "items": [
        {
          "title": "Script to finished animated video",
          "before": "Storyboarding and animating every scene by hand.",
          "after": "An AI system turns a script into a 40-scene storyboard with image prompts, then renders every scene as video and checks each file.",
          "slug": "tech-they-dont-explain"
        },
        {
          "title": "Text videos with voice-over",
          "before": "Timing every caption by hand.",
          "after": "Short vertical videos with an AI voice-over, captions timed to each word, and generated music.",
          "slug": "tech-they-dont-explain"
        },
        {
          "title": "Speech turned into social posts",
          "before": "Rewatching videos to write posts.",
          "after": "A phone app hears speech, records it, writes it out and drafts two ready-to-post tweets.",
          "slug": "voice-content-creator"
        },
        {
          "title": "Course modules generated",
          "before": "Formatting each module by hand.",
          "after": "The 5-module course is generated from structured content by a script.",
          "slug": "linkedin-unlocked-course"
        },
        {
          "title": "Slide decks generated",
          "before": "Designing each slide by hand.",
          "after": "The football analysis deck is built and rendered by script.",
          "slug": "onda-pressure-football"
        }
      ]
    },
    {
      "title": "Websites & apps that run themselves",
      "intro": "The behind-the-scenes jobs that keep products running.",
      "items": [
        {
          "title": "Blog posts publish themselves",
          "before": "Redeploying the site by hand after each post.",
          "after": "Publishing a post rebuilds the site, adds it to the sitemap and tells search engines.",
          "slug": "my-expansive-life-website"
        },
        {
          "title": "Daily app reminders",
          "before": "Users forgetting their routine.",
          "after": "A daily job sends push reminders to each user.",
          "slug": "pepvella-app"
        },
        {
          "title": "Tournament matches paired",
          "before": "Pairing players manually.",
          "after": "Tournaments pair players automatically on a schedule.",
          "slug": "ng-whot"
        },
        {
          "title": "Android app built online",
          "before": "Needing Android Studio to build the app.",
          "after": "Each code change builds the Android installer automatically.",
          "slug": "voice-content-creator"
        },
        {
          "title": "Shopify theme checked",
          "before": "Spotting theme errors after upload.",
          "after": "Every change is checked automatically before it reaches the store.",
          "slug": "sayso-style-shopify-theme"
        },
        {
          "title": "Fee payments recorded and verified",
          "before": "Paper receipts that could be faked.",
          "after": "Each payment is sealed onto a tamper-proof ledger with a receipt that can be verified.",
          "slug": "ui-blockchain-student-portal"
        }
      ]
    }
  ],

  answers: [
    {
      id: "overview", short: "What I build",
      q: "What I build, my role, and the technology behind it",
      a: [
        "Portfolio: the Projects page on this site lists all 36 projects with links to the live sites; each case study covers the problem, what I built, how I tested it and the outcome.",
        "On the projects below I designed, coded, tested, deployed and documented the work myself (the university portal was a group project where I built the implementation), using AI coding assistants such as Claude Code as part of my toolkit.",
        "AI agents & internal tools: an underwriting agent that populates our 21-sheet MSA model from rent rolls and T12s; a suite of five AI skills that turn CoStar, rent roll, T12 and tax PDFs into underwriting-ready Excel; a deal-sourcing agent that sweeps broker APIs into our acquisition tracker; a LinkedIn webinar agent that sorts ClickMeeting registrants into GoHighLevel stages. Built with Claude skills, Python, openpyxl and REST APIs.",
        "Workflow automation & API integrations: a lead-tracker web app (live at leadtracker-rose.vercel.app) that receives GoHighLevel webhooks and pulls ClickMeeting, Calendly and GHL email data into one Firestore-backed pipeline; a Calendly to SalesMessage SMS integration in Google Apps Script; Calendly to GHL call-outcome automation (Make.com, then GHL-native). Built with JavaScript/Node.js, Vercel serverless functions, Firebase, GoHighLevel API v2, Calendly and ClickMeeting APIs.",
        "Automated reporting: a daily GoHighLevel email-campaign sync (delivery, opens, clicks, bounces, unsubscribes, bot-click detection), a Python agent that exports GHL bulk campaigns to Excel with incremental sync, a Calendly call archive with transcripts, and Power BI dashboards.",
        "Websites & apps: 10 live, including phcinvest.com, montrose.phcinvest.com (investor landing page with its own analytics), myexpansivelife.com (React CMS with AI assistant), herconsultingbiz.com, BestPlaceNG, NG Whot and PepVella."
      ],
      cases: ["pheenyx-lead-tracker", "underwriting-ai-skill-suite", "ghl-email-reporting-automation", "montrose-investor-landing", "my-expansive-life-website", "bestplace-ng", "machine-learning-projects"]
    },
    {
      id: "ai-agents", short: "AI agents & internal tools",
      q: "AI agents and internal tools for business and marketing operations",
      a: [
        "Tools: Claude (custom skills and Claude Code agents), Python, openpyxl, the ClickMeeting and GoHighLevel APIs, broker JSON APIs, Excel.",
        "Problem: at Pheenyx Capital, every multifamily deal arrives as a stack of PDFs (CoStar report, rent roll, T12, tax bills), and every new deal starts with copying a blank MSA underwriting template and re-typing those numbers. Deal sourcing meant visiting broker sites one by one, and after each LinkedIn webinar someone had to export registrants and sort them in the CRM by hand.",
        "What I built: (1) an Underwriting Agent that copies the master MSA template for a deal, reads the raw rent roll and T12 exports and writes them into the right sheets. (2) Five AI skills: CoStar analysis with rent comps, market forecasts and Conservative/Moderate/Aggressive scenarios; Rent Roll to Excel; T12 to Excel; Tax Assistant; and a comp filler that writes into the open model. (3) A Sourcing Agent that pulls broker inventories through their APIs, filters to our buy box, enriches with area data, deduplicates by address and writes only new deals into the tracker, with a dry-run mode. (4) On the marketing side, a LinkedIn webinar agent that finds the latest LinkedIn webinar in ClickMeeting, places every registrant in the Attended or Not Attended stage of our GoHighLevel pipeline, and schedules a 7-day cleanup.",
        "Results: document intake that used to take hours per deal is now one instruction per document; every deal is screened against the same three scenarios, so deals are comparable; new listings reach the tracker already filtered and deduplicated; and post-webinar follow-up starts the same day instead of after a manual export. Because each tool is a packaged, documented skill, other team members run them too."
      ],
      cases: ["underwriting-agent-msa", "underwriting-ai-skill-suite", "deal-sourcing-agent", "linkedin-webinar-pipeline", "voice-content-creator", "tech-they-dont-explain", "pii-review-skill"]
    },
    {
      id: "integrations", short: "APIs & webhooks",
      q: "Connecting systems with APIs and webhooks, and how I test them",
      a: [
        "Example: the Pheenyx Lead Tracker (live app). It connects GoHighLevel, ClickMeeting, Calendly and Cloud Firestore.",
        "Webhook: a GoHighLevel workflow (Form Submitted trigger + Webhook action) POSTs each lead to my Vercel serverless endpoint, /api/ghl-inbound, authenticated with a shared secret. The endpoint looks up the receiving form in Firestore and creates a contact, a pipeline card in the configured stage and a dated follow-up task. I chose a webhook over polling because GHL pushes instantly, needs no API token or rate-limit handling, and retries on failure.",
        "APIs: a server-side ClickMeeting proxy (keeps the key out of the browser, works around ClickMeeting's missing CORS headers, gated by a verified Firebase ID token); Node.js sync jobs for the Calendly API (bookings, no-shows, transcripts) and the GoHighLevel v2 API (message export plus live per-email status).",
        "Testing: I added an ?echo=1 mode so a real GHL payload can be inspected without saving a lead, and used real submissions to tune the field mapping. Unit tests cover the payload normaliser, webinar reconciliation and the ClickMeeting auth gate, and a health-check endpoint reports which integration credentials are configured. I validated dashboard metrics against the source system (Calendly) before trusting them.",
        "Bugs I found and fixed: GHL retries created duplicate cards, so I treat the same person on the same form within 5 minutes as a retry; a GHL custom field named like 'Email' could overwrite the contact's real email, so the contact's own fields now take priority; the email sync hit GHL's daily API limit with every worker waiting separately, so it now publishes partial results, waits once and resumes from a cache; and an env-builder script was deleting variables it hadn't written, so it now only touches its own keys."
      ],
      cases: ["pheenyx-lead-tracker", "calendly-salesmessage-sms", "calendly-ghl-call-outcomes", "financial-freedom-calculator", "montrose-investor-landing", "my-expansive-life-website", "ng-whot"]
    },
    {
      id: "reporting", short: "Automated reporting",
      q: "Automating reporting and marketing workflows",
      a: [
        "Workflow: email campaign and sales-call reporting at Pheenyx Capital. Before, results were copied from GoHighLevel and Calendly screens into Excel workbooks (Email Marketing Analysis, GHL Pipeline Analysis, Calendly call trackers) by hand, so they were slow to build and quickly out of date.",
        "Data collection: a Node.js job walks GoHighLevel's message export (500 messages per page), calls the live status endpoint for each email (delivered, opened, clicked, and failures split into hard, soft and blocked), and looks up contacts for names and unsubscribe reasons. A second job pulls every Calendly booking, cancellation, reschedule, no-show and Notetaker transcript, and keeps a permanent archive because Calendly only returns about a year of history.",
        "Consolidation: both jobs publish to Cloud Firestore in compact chunks (about 30 documents instead of 270,000 rows) that feed the Email Campaigns and Calendly Calls pages of the team's Lead Tracker, next to ClickMeeting webinar attendance and form leads. An earlier Python version exports GHL bulk campaigns to a formatted Excel workbook with incremental sync, for anyone who prefers a spreadsheet.",
        "Tools: GoHighLevel API v2, Calendly API, Node.js, Python, openpyxl, Firebase, Windows Task Scheduler and Google Apps Script for daily runs.",
        "Impact: reporting changed from manual monthly rebuilding to an automatic daily refresh. Opens and clicks are re-checked for 90 days so late engagement is counted, security-scanner clicks are flagged so engagement isn't inflated, and the team reads one set of numbers instead of reconciling three tools."
      ],
      cases: ["ghl-email-reporting-automation", "pheenyx-lead-tracker", "bi-dashboard-suite", "linkedin-webinar-pipeline", "conference-speaking-tracker", "hospital-inventory-powerbi", "inventory-reorder-tool"]
    }
  ],

  /* =============================================================
     NEWS  (your blog + YouTube videos in one feed)
     type:   "article" | "video"
     length: "short" | "long"      (short = quick read / YouTube Short)
     Videos: paste the ID from the URL
       https://www.youtube.com/watch?v=ABC123xyz  ->  youtubeId: "ABC123xyz"
     Articles: fill "body" with blocks — see README.md
     ============================================================= */
  posts: [
    {
      slug: "three-scenarios-not-one-number",
      type: "article",
      length: "long",
      title: "Underwrite three scenarios, not one number",
      date: "2026-08-18",
      readTime: "6 min read",
      category: "Underwriting",
      excerpt: "A single IRR is a claim about the future stated with false confidence. Conservative, Moderate and Aggressive is not extra work — it is the actual answer.",
      body: [
        { t: "p",  v: "Every pro forma I receive arrives with one number attached to it. A projected IRR, usually flattering, usually presented as though it were measured rather than assumed. It is not a measurement. It is the output of thirty assumptions stacked on top of each other, and if any one of them is wrong the number is wrong." },
        { t: "h2", v: "Why one number fails" },
        { t: "p",  v: "The problem is not that the projection is optimistic. Optimism is easy to discount. The problem is that a single figure hides which assumption is carrying the deal. Two properties can show the same projected return, where one depends on modest rent growth in a stable submarket and the other depends on exit cap compression that has to go your way. Those are not the same deal, and one number cannot tell you which is which." },
        { t: "h2", v: "What the three scenarios actually do" },
        { t: "p",  v: "I underwrite every deal at Conservative, Moderate and Aggressive. Not to produce a wider range for its own sake, but because the spread between them is diagnostic." },
        { t: "list", v: [
          "A narrow spread means the deal is resilient — it works across a range of futures.",
          "A wide spread means the return is being manufactured by assumptions, and you should know exactly which ones.",
          "A Conservative case that still clears your hurdle is the strongest signal in the entire model."
        ]},
        { t: "quote", v: "The Conservative case is not pessimism. It is the version of the deal you can defend to an investor eighteen months from now." },
        { t: "h2", v: "Sensitivity is where the real answer lives" },
        { t: "p",  v: "Once the three scenarios exist, sensitivity testing tells you which single variable breaks the deal. Move exit cap by fifty basis points. Cut rent growth by a point. Push expense inflation up. In most deals one variable dominates, and the entire investment decision reduces to whether you believe that one thing." },
        { t: "p",  v: "That is a far better conversation to have with a decision-maker than defending a point estimate. It moves the discussion from 'do you trust this number' to 'do we believe this specific assumption about this specific submarket' — which is a question the room can actually answer." },
        { t: "h2", v: "Normalize before you assume" },
        { t: "p",  v: "None of this works if the inputs are inconsistent. Before any assumption gets applied, the T12 has to be normalized and the rent roll read properly — actual occupancy versus economic occupancy, concessions, loss to lease, non-recurring items sitting in operating expenses. Assumptions applied to unnormalized financials produce confident nonsense." },
        { t: "p",  v: "Get the base right, model three futures, then find the variable that matters. That sequence is the whole method." }
      ]
    },
    {
      slug: "ai-agents-that-survive-handover",
      type: "article",
      length: "long",
      title: "Most AI agents die at handover. Here's what survives.",
      date: "2026-07-29",
      readTime: "5 min read",
      category: "AI & Automation",
      excerpt: "The automation that lasts isn't the cleverest one. It's the one someone else can fix on a Tuesday without calling you.",
      body: [
        { t: "p",  v: "The failure mode of operational automation is rarely technical. The workflow runs, the agent does its job, the hours come back. Then the person who built it moves on, something upstream changes, and within two months the team has quietly gone back to doing it by hand." },
        { t: "h2", v: "Audit before you automate" },
        { t: "p",  v: "Before automating anything I map where the hours actually go. Not where people think they go — where they measurably go. Almost every time, the expensive work is not the analysis. It is re-keying data between systems, chasing documents, reformatting the same report, and updating records after the decision has already been made." },
        { t: "p",  v: "That work is worth automating precisely because it scales linearly with deal flow. Which means, left alone, it eventually caps deal flow." },
        { t: "h2", v: "Where agents earn their place" },
        { t: "list", v: [
          "Document intake and summarization — surfacing what matters in a package instead of reading every page cold.",
          "First-pass triage — sorting what deserves an analyst's attention from what does not.",
          "Handoffs between systems — a status change in one place propagating everywhere it should.",
          "Research support and drafting, with a human review step retained on anything investor-facing."
        ]},
        { t: "quote", v: "Keep the human review step on anything that leaves the building. The agent drafts; a person signs." },
        { t: "h2", v: "The part everyone skips" },
        { t: "p",  v: "Documentation. What the workflow does, what it assumes, what breaks it, and how to change it. Not a diagram — instructions written for the person who will inherit it and does not share your context." },
        { t: "p",  v: "A system that only its builder can maintain is not an asset. It is a dependency wearing an asset's clothing. Scalability means the thing keeps running when I am not in the room, and that is a documentation problem long before it is an engineering one." }
      ]
    },
    {
      slug: "dashboards-people-actually-open",
      type: "article",
      length: "short",
      title: "The dashboard test: does anyone open it on Monday?",
      date: "2026-06-11",
      readTime: "3 min read",
      category: "Business Intelligence",
      excerpt: "A dashboard nobody opens is a report you paid for twice. Three rules that keep them in use.",
      body: [
        { t: "p",  v: "I have built dashboards that were technically excellent and commercially useless, and the difference was never the DAX. Three rules have held up." },
        { t: "h2", v: "1. One definition per metric" },
        { t: "p",  v: "When two versions of the same number exist, people stop trusting both and go back to asking around. Consolidate into a modeled layer where every report reads the same definitions, then retire the reports you replaced. Leaving both running is how you get two sources of truth and zero." },
        { t: "h2", v: "2. Start at the answer" },
        { t: "p",  v: "Leadership should land on the conclusion and drill toward detail — not assemble the conclusion from six visuals. If the executive view needs a walkthrough, it is not an executive view." },
        { t: "h2", v: "3. Build for the maintainer" },
        { t: "p",  v: "The dashboard will outlive your involvement with it. Name measures like someone else has to read them, document the source logic, and assume the person maintaining it next quarter has never met you." },
        { t: "p",  v: "Reporting stops being a recurring manual task and becomes a refresh. That is the entire return on the work." }
      ]
    },
    {
      "slug": "one-pipeline-for-every-lead",
      "type": "article",
      "length": "long",
      "title": "Your leads live in three tools. Here's how I put them in one place.",
      "date": "2026-11-24",
      "readTime": "7 min read",
      "category": "Integrations",
      "excerpt": "Forms in GoHighLevel, webinars in ClickMeeting, calls in Calendly. Each tool knows part of the story, so nobody knows all of it. This is how I joined them into one pipeline the whole team works from.",
      "related": [
        "pheenyx-lead-tracker"
      ],
      "body": [
        {
          "t": "p",
          "v": "Most growing teams don't have a lead problem. They have a 'where is that lead?' problem. Someone fills in a form, registers for a webinar, then books a call, and each of those actions lands in a different tool. To know where a person stands, someone has to open three dashboards and remember what they saw."
        },
        {
          "t": "p",
          "v": "That was the situation when I built the Lead Tracker. Here is the approach, in plain terms, and the decisions that made it hold up."
        },
        {
          "t": "h2",
          "v": "1. Decide what one lead should become"
        },
        {
          "t": "p",
          "v": "Before writing any code, I agreed with the team on what a single new lead should produce. The answer was three things: a contact record, a card in the right stage of the pipeline, and a follow-up task with a date and a named owner. If any of the three is missing, the lead can fall through the cracks."
        },
        {
          "t": "h2",
          "v": "2. Let the tools tell you, instead of asking them"
        },
        {
          "t": "p",
          "v": "There are two ways to get data out of a tool: keep asking it 'anything new?' (polling), or let it tell you the moment something happens (a webhook). For new leads I chose the webhook. GoHighLevel sends each form submission to my app instantly, it retries on its own if my app is briefly down, and there are no access tokens to expire or rate limits to hit."
        },
        {
          "t": "quote",
          "v": "Polling is like refreshing your inbox every minute. A webhook is like getting a notification. For leads, you want the notification."
        },
        {
          "t": "h2",
          "v": "3. Expect messy data, and keep all of it"
        },
        {
          "t": "p",
          "v": "Different forms send names and answers in different shapes: 'first_name', 'full_name', custom fields, nested lists. I wrote one step that tidies whatever arrives into the same format and matches it to the right questions. Anything it doesn't recognise is kept to one side instead of thrown away, and the original message is stored too. If something looks wrong later, nothing is lost."
        },
        {
          "t": "h2",
          "v": "4. Keep the rules where the team can change them"
        },
        {
          "t": "p",
          "v": "Which pipeline a lead goes to, which stage, which tags and who owns it are set inside the app, not in code. When the team changes how they work, they change a dropdown. No developer, no redeploy."
        },
        {
          "t": "h2",
          "v": "5. Bring the other tools in on a schedule"
        },
        {
          "t": "p",
          "v": "Webinar attendance and call history don't need to be instant. Those sync daily: who attended, who was new, which calls were booked, cancelled or missed, and how email campaigns performed. They appear on pages the team already opens, so nobody has to log in to ClickMeeting or Calendly to check."
        },
        {
          "t": "h2",
          "v": "What changed"
        },
        {
          "t": "list",
          "v": [
            "Every lead lands in one shared pipeline in real time, already assigned and dated.",
            "Each person signs in to their own list of follow-ups due today or overdue.",
            "Webinar, call and email activity sit next to the lead, so the next conversation starts with context."
          ]
        },
        {
          "t": "p",
          "v": "The technology here isn't exotic. What makes it work is deciding up front what a lead should become, and building every connection to serve that one outcome."
        }
      ]
    },
    {
      "slug": "webhooks-for-business-owners",
      "type": "article",
      "length": "short",
      "title": "Webhooks, explained for people who run a business",
      "date": "2026-11-12",
      "readTime": "4 min read",
      "category": "Integrations",
      "excerpt": "If you've ever heard 'we just need to connect these two tools', a webhook is usually how it happens. Here's what one is, in plain English, and when to ask for it.",
      "related": [
        "calendly-salesmessage-sms",
        "pheenyx-lead-tracker"
      ],
      "body": [
        {
          "t": "p",
          "v": "A webhook is a message one app sends to another the moment something happens. Someone books a call in Calendly, and Calendly immediately sends a short note to whatever address you gave it: 'new booking, here are the details.' Your other system receives it and does its job."
        },
        {
          "t": "h2",
          "v": "A real example"
        },
        {
          "t": "p",
          "v": "A sales team used Calendly for bookings and SalesMessage for texting leads. Calendly's built-in text reminders asked leads for a verification code, and bookings made by the team or by an AI booking assistant often didn't send any text at all."
        },
        {
          "t": "p",
          "v": "I switched off Calendly's texts and set up a webhook instead. Every booking, however it was made, now sends a message to a small script. The script texts the lead a confirmation with the time and join link, then schedules reminders 24 hours and 1 hour before the call."
        },
        {
          "t": "h2",
          "v": "The part people forget: what happens when plans change"
        },
        {
          "t": "list",
          "v": [
            "Cancelled? The scheduled reminders are deleted and the lead gets a friendly 'want to rebook?' text.",
            "Rescheduled? The old reminders are replaced with new ones for the new time.",
            "No phone number on the booking? The script finds the contact by email in SalesMessage instead."
          ]
        },
        {
          "t": "quote",
          "v": "An automation that only handles the happy path will embarrass you the first time someone cancels."
        },
        {
          "t": "h2",
          "v": "When to ask for a webhook"
        },
        {
          "t": "p",
          "v": "Ask for one whenever something should happen immediately after something else, and a person is currently doing it by hand: a booking leads to a text, a form leads to a CRM record, a payment leads to access. If the answer is 'someone checks every morning and copies it across', it's a webhook waiting to be built."
        },
        {
          "t": "p",
          "v": "One last thing: the passwords and keys that let the apps talk to each other belong in secure settings, never in the code itself. That's a small detail that separates a quick hack from something you can trust."
        }
      ]
    },
    {
      "slug": "ai-skills-that-do-the-paperwork",
      "type": "article",
      "length": "long",
      "title": "How I teach AI to do the paperwork, reliably",
      "date": "2026-11-03",
      "readTime": "6 min read",
      "category": "AI & Automation",
      "excerpt": "Asking a chatbot to 'read this PDF' gives a different answer every time. Packaging the job as a reusable AI skill gives the same structured result every time, for anyone on the team.",
      "related": [
        "underwriting-ai-skill-suite",
        "deal-sourcing-agent",
        "pii-review-skill"
      ],
      "body": [
        {
          "t": "p",
          "v": "Every business has a stack of documents that someone has to read and retype. For the investment team I work with, it was the reports that come with every property: market reports, rent rolls, income statements and tax records. Reading them and copying the numbers into Excel took hours per deal before any thinking could start."
        },
        {
          "t": "p",
          "v": "I turned each of those jobs into an AI 'skill': a packaged set of instructions, examples and small helper scripts that an AI assistant follows the same way every time. There are now five of them, plus others for sourcing deals and checking data quality."
        },
        {
          "t": "h2",
          "v": "Why a skill beats a clever prompt"
        },
        {
          "t": "list",
          "v": [
            "Consistency: the output always has the same columns, in the same order, with the same names.",
            "Shareability: it's a file. Anyone on the team can run it without knowing how it works.",
            "Improvability: when it gets something wrong, I fix the skill once and everyone gets the fix."
          ]
        },
        {
          "t": "h2",
          "v": "How I build one"
        },
        {
          "t": "p",
          "v": "First, I collect real examples, including the awkward ones: different software formats, scanned pages, missing values. Then I write down exactly what a good result looks like, column by column. The AI handles the reading and understanding. Small scripts handle the parts that must be exact, like building the spreadsheet. Finally I test it against documents it hasn't seen."
        },
        {
          "t": "quote",
          "v": "Let the AI do the reading. Let code do the arithmetic and the formatting."
        },
        {
          "t": "h2",
          "v": "Know when to stop and ask"
        },
        {
          "t": "p",
          "v": "A good skill knows its limits. When a value is missing it says so instead of guessing, and where it does look something up online it shows where it found it. My data-review skill goes further: it separates issues it's sure about from ones a person should double-check."
        },
        {
          "t": "h2",
          "v": "What it changed"
        },
        {
          "t": "p",
          "v": "Document intake that used to take hours now takes one instruction per document. More importantly, every deal now arrives in the same shape, so deals can actually be compared side by side. The time saved goes into judgment, which is the part that should never be automated."
        }
      ]
    },
    {
      "slug": "framer-or-custom-code",
      "type": "article",
      "length": "long",
      "title": "Framer or custom code? How I choose for a business website",
      "date": "2026-10-27",
      "readTime": "5 min read",
      "category": "Web Development",
      "excerpt": "I've built sites both ways: the Pheenyx Capital site in Framer, and a React site with its own blog system and AI assistant. Here's how I decide which one a project needs.",
      "related": [
        "pheenyx-capital-website",
        "my-expansive-life-website",
        "montrose-investor-landing"
      ],
      "body": [
        {
          "t": "p",
          "v": "A common first question is 'what should we build it in?' The honest answer depends less on technology than on who will update the site, how often, and what it has to do besides look good."
        },
        {
          "t": "h2",
          "v": "When I choose Framer"
        },
        {
          "t": "p",
          "v": "I designed and built the Pheenyx Capital website in Framer. The firm's site has eleven sections: properties with their own pages, events, webinars, deals, investor education, testimonials, a blog and contact. The content changes weekly, and it has to look polished on every device."
        },
        {
          "t": "list",
          "v": [
            "Design matters most, and the site is mostly pages and content.",
            "The team needs to publish new events, properties or posts without a developer.",
            "Speed to launch matters more than unusual features."
          ]
        },
        {
          "t": "h2",
          "v": "When I write custom code"
        },
        {
          "t": "p",
          "v": "For My Expansive Life I built the site in React. The brand needed things a site builder can't do well: its own publishing system with scheduling and an editorial calendar, an AI assistant on every page, and pages rebuilt automatically for search engines whenever a post goes live."
        },
        {
          "t": "list",
          "v": [
            "The site needs features of its own, like a members' area, a dashboard or an AI assistant.",
            "Data must stay private or be handled in a specific way, such as analytics without cookies.",
            "It has to connect deeply to other systems."
          ]
        },
        {
          "t": "h2",
          "v": "Sometimes it's simpler than both"
        },
        {
          "t": "p",
          "v": "The Montrose investor page is a single fast page with webinar sign-up and forms connected to the CRM, plus a small private analytics dashboard. No builder and no framework, just what the job needed."
        },
        {
          "t": "quote",
          "v": "Pick the tool that lets the people running the business keep the site current. A beautiful site that's three months out of date is a liability."
        },
        {
          "t": "h2",
          "v": "My rule of thumb"
        },
        {
          "t": "p",
          "v": "If the team needs to edit it, start with a builder like Framer. If it needs to do something, build it. Most businesses need the first; growing ones eventually need some of the second, and that's a good problem to have."
        }
      ]
    },
    {
      "slug": "landing-pages-that-do-one-job",
      "type": "article",
      "length": "short",
      "title": "A landing page should do one job. Here's how I build them.",
      "date": "2026-10-15",
      "readTime": "4 min read",
      "category": "Web Development",
      "excerpt": "The best-performing pages I've built ask for exactly one thing. What I include, what I leave out, and how I measure whether it's working.",
      "related": [
        "montrose-investor-landing",
        "outside-the-grind-newsletter"
      ],
      "body": [
        {
          "t": "p",
          "v": "A homepage has to serve everyone. A landing page only has to serve one person with one intention: the person who clicked the ad or the email. That's a freedom most landing pages waste."
        },
        {
          "t": "h2",
          "v": "Start with the single action"
        },
        {
          "t": "p",
          "v": "For the 'Outside the Grind' newsletter page, the action was 'subscribe'. For the Montrose investor page, it was 'register for the webinar'. Every section on the page exists to make that one action feel obvious and safe."
        },
        {
          "t": "h2",
          "v": "What goes on the page"
        },
        {
          "t": "list",
          "v": [
            "A headline that says what they get, not what you do.",
            "Proof: photos, press, numbers, or a replay of a past session.",
            "The sign-up form itself, placed where it's seen without hunting, and repeated further down.",
            "Answers to the two or three worries that stop people from signing up."
          ]
        },
        {
          "t": "h2",
          "v": "What I leave out"
        },
        {
          "t": "p",
          "v": "The main navigation menu, links to unrelated pages, and anything that's there 'because the other site has it'. Every exit is a lost sign-up."
        },
        {
          "t": "h2",
          "v": "Measure the buttons, not just the visits"
        },
        {
          "t": "p",
          "v": "On the Montrose page I gave every call-to-action button a name and recorded which ones people actually clicked, with a small private analytics dashboard that uses no tracking cookies. The same events feed the ad platform, so both systems always agree. After a few days you know which message is working, and you can stop guessing."
        },
        {
          "t": "quote",
          "v": "You can't improve a page you can't measure, and you can't trust two dashboards that disagree."
        }
      ]
    },
    {
      "slug": "building-a-shopify-theme",
      "type": "article",
      "length": "long",
      "title": "What building a Shopify theme from scratch taught me",
      "date": "2026-10-02",
      "readTime": "5 min read",
      "category": "Web Development",
      "excerpt": "A ready-made theme gets you 80% of the way. When a brand wants its own look, here's what goes into a custom theme that still behaves the way Shopify expects.",
      "related": [
        "sayso-style-shopify-theme"
      ],
      "body": [
        {
          "t": "p",
          "v": "For a clothing brand called Sayso Style, I built a custom Shopify theme instead of adapting a template. The brand wanted a storefront that looked like theirs, not like everyone else's, but that the owner could still edit in Shopify without calling me."
        },
        {
          "t": "h2",
          "v": "A store is more pages than you think"
        },
        {
          "t": "p",
          "v": "Customers see a home page and a product page. The theme has to handle fifteen kinds of page: collections, search results, the cart, the blog and its articles, the account pages, the password page, the 404 page and more. Each one needs to look right with real content, including empty states like 'no results'."
        },
        {
          "t": "p",
          "v": "To check them all quickly, I built a clickable local preview of every page type. It stays out of the files sent to Shopify, so it never shows up in the live store."
        },
        {
          "t": "h2",
          "v": "Build it so the owner can edit it"
        },
        {
          "t": "p",
          "v": "Shopify's modern theme system lets the owner rearrange sections, change text and swap images from the editor. A custom theme should feel just as flexible as a paid one; otherwise you've made the owner dependent on a developer for every banner change."
        },
        {
          "t": "h2",
          "v": "Let a robot check your work"
        },
        {
          "t": "p",
          "v": "Shopify has an official checker for themes. I set it to run automatically every time the code changes, so mistakes are caught before they reach the store. I also fixed a quiet problem with how line endings were saved, which otherwise makes Shopify's sync think every file has changed."
        },
        {
          "t": "quote",
          "v": "The invisible work — checks, previews, clean files — is what makes a theme safe to hand over."
        },
        {
          "t": "p",
          "v": "The result imports cleanly, passes Shopify's checks, and looks like the brand. That's the whole brief."
        }
      ]
    },
    {
      "slug": "making-a-multiplayer-card-game",
      "type": "article",
      "length": "long",
      "title": "Turning a street card game into an online multiplayer game",
      "date": "2026-09-22",
      "readTime": "6 min read",
      "category": "Apps & Games",
      "excerpt": "Whot is played across Nigeria on tables and in buses. Making strangers play it fairly online, in real time, raised problems I didn't expect.",
      "related": [
        "ng-whot"
      ],
      "body": [
        {
          "t": "p",
          "v": "NG Whot started as a simple idea: let people play the Whot card game online against each other. Getting a card game to work on one screen is easy. Getting two people on different phones, on different networks, to see exactly the same game at the same time is the real work."
        },
        {
          "t": "h2",
          "v": "One source of truth"
        },
        {
          "t": "p",
          "v": "The most important decision was that neither player's phone decides what happened. The game state lives on the server and every move is checked there. Phones only display it. That's what stops cheating and stops two players from seeing different cards."
        },
        {
          "t": "h2",
          "v": "Real time, without the chaos"
        },
        {
          "t": "p",
          "v": "I used Supabase, which can push updates to every player the instant something changes. When you play a card, your opponent sees it within moments. The tricky parts are the edges: what if someone's connection drops mid-turn, or both tap at once? Each of those needs a clear rule."
        },
        {
          "t": "h2",
          "v": "Finding someone to play with"
        },
        {
          "t": "list",
          "v": [
            "Matchmaking pairs you with another player, with a countdown so you're not waiting forever.",
            "Invites and share links let you challenge a friend directly.",
            "Tournaments pair players automatically on a schedule, run by the database itself."
          ]
        },
        {
          "t": "h2",
          "v": "Thinking ahead"
        },
        {
          "t": "p",
          "v": "I also designed the next stage on paper before building it: player wallets, wagers held safely until a game ends, a platform fee, an offline mode for poor connections and an admin portal. Planning money features early matters, because they're very hard to add safely later."
        },
        {
          "t": "quote",
          "v": "Games are the best teacher for real-time software. Users notice a half-second delay immediately."
        },
        {
          "t": "p",
          "v": "NG Whot is playable online today on desktop and mobile. Everything I learned about keeping many screens in sync applies just as much to business dashboards and team tools."
        }
      ]
    },
    {
      "slug": "blockchain-receipts-explained",
      "type": "article",
      "length": "long",
      "title": "What a blockchain fee portal taught me about trust",
      "date": "2026-09-10",
      "readTime": "5 min read",
      "category": "Apps & Games",
      "excerpt": "For a university research project I built a fee portal where every payment is written to a ledger that shows if anyone alters it. Here's the idea, without the hype.",
      "related": [
        "ui-blockchain-student-portal"
      ],
      "body": [
        {
          "t": "p",
          "v": "The question behind this project was simple: if a student pays fees, how can the student, the lecturer and the bursary all be sure the record hasn't been changed later? I built a working demonstration with three portals, one for each of them."
        },
        {
          "t": "h2",
          "v": "The idea in one paragraph"
        },
        {
          "t": "p",
          "v": "A blockchain is a list of records where each new entry includes a fingerprint of the one before it. Change any old record and its fingerprint changes, which breaks the link to everything after it. You don't need to trust whoever holds the list; you can check it."
        },
        {
          "t": "h2",
          "v": "What the student sees"
        },
        {
          "t": "p",
          "v": "The student chooses which fees to pay, checks out by card or cryptocurrency, and watches their payment being added to the ledger. They then get a receipt with a unique code, the ledger reference and a QR code anyone can use to verify it."
        },
        {
          "t": "h2",
          "v": "What the bursary sees"
        },
        {
          "t": "p",
          "v": "The bursary has a ledger explorer showing every payment and can verify any receipt. The lecturer portal shows which students are cleared."
        },
        {
          "t": "h2",
          "v": "Showing, not telling"
        },
        {
          "t": "p",
          "v": "The part that landed best in the presentation was a 'demonstrate tampering' button. It changes one old payment, and the explorer immediately shows the chain breaking at exactly that record. Ten seconds of that explains more than ten slides."
        },
        {
          "t": "quote",
          "v": "If you want people to trust a system, show them what happens when someone tries to cheat it."
        },
        {
          "t": "p",
          "v": "The same principle applies well beyond blockchain: build records that are easy to verify, and make problems visible instead of hidden."
        }
      ]
    },
    {
      "slug": "ai-video-production-styles",
      "type": "article",
      "length": "long",
      "title": "Doodle, documentary or kinetic text? Choosing an explainer video style",
      "date": "2026-08-30",
      "readTime": "5 min read",
      "category": "Video & Content",
      "excerpt": "I produce animated explainers in several styles with an AI production system I built. Each style suits a different message. Here's how I choose.",
      "related": [
        "tech-they-dont-explain",
        "ai-website-tutorial-videos"
      ],
      "body": [
        {
          "t": "p",
          "v": "For my channel, The Tech They Don't Explain, I make 6 to 8 minute animated explainers. Doing that alone on a schedule is only possible because I built a production system: it turns a script into a 40-scene storyboard, writes the image prompts, renders each scene as HD video and checks every file before editing. But the system doesn't choose the style. The message does."
        },
        {
          "t": "h2",
          "v": "Whiteboard doodle (VideoScribe style)"
        },
        {
          "t": "p",
          "v": "A hand draws each idea on a white board as it's explained. It's warm, friendly and easy to follow. I use it for 'how does this work?' topics, where viewers need to build understanding step by step."
        },
        {
          "t": "h2",
          "v": "Documentary"
        },
        {
          "t": "p",
          "v": "Dark, cinematic and investigative, with film grain and moody lighting. I use it when there's a story: a real incident, a mystery, consequences. It holds attention for longer videos."
        },
        {
          "t": "h2",
          "v": "Kinetic text"
        },
        {
          "t": "p",
          "v": "Bold words appear exactly as they're spoken, timed to the voice-over. It's perfect for vertical shorts on TikTok, Reels and X, where many people watch with the sound off."
        },
        {
          "t": "h2",
          "v": "Illustrated scenes and doodle overlays"
        },
        {
          "t": "p",
          "v": "Animated drawings that appear above a presenter while they talk, to show what they're describing. Good for tutorials and talking-head videos that need extra clarity."
        },
        {
          "t": "h2",
          "v": "Brand intros"
        },
        {
          "t": "p",
          "v": "Short animated logo reveals, plus thumbnails and banners in the same look, so every video is recognisable before it starts."
        },
        {
          "t": "quote",
          "v": "Pick the style for the viewer's question: 'how does it work?' wants a doodle, 'what happened?' wants a documentary, and 'quick, tell me' wants kinetic text."
        }
      ]
    },
    {
      "slug": "protecting-personal-data-with-ai",
      "type": "article",
      "length": "short",
      "title": "Using AI on business data without leaking people's details",
      "date": "2026-08-25",
      "readTime": "4 min read",
      "category": "AI & Automation",
      "excerpt": "AI makes document work faster, but documents are full of names, emails and phone numbers. These are the habits I build into every AI workflow.",
      "related": [
        "pii-review-skill",
        "my-expansive-life-website",
        "pheenyx-lead-tracker"
      ],
      "body": [
        {
          "t": "p",
          "v": "Personal details — names, emails, phone numbers, addresses — show up in almost every business document. I've reviewed personal-data tasks for AI training projects and built systems that handle customer data every day. A few habits do most of the protecting."
        },
        {
          "t": "h2",
          "v": "1. Keep keys and data on the server"
        },
        {
          "t": "p",
          "v": "When I added an AI assistant to the My Expansive Life website, the AI requests go through the server, so the secret keys never reach the visitor's browser. The same goes for my lead tracker: the webinar tool's key lives on the server, and only signed-in team members can use it."
        },
        {
          "t": "h2",
          "v": "2. Only send what the AI needs"
        },
        {
          "t": "p",
          "v": "If the job is to summarise a property's income, the AI doesn't need tenant names. Strip or mask personal details before sending, and add them back afterwards if needed."
        },
        {
          "t": "h2",
          "v": "3. Check consistently, against written rules"
        },
        {
          "t": "p",
          "v": "For data-labelling work I built an AI review skill that checks each task against the project's privacy guidelines. It sorts problems into missed personal data, wrong transformations and false alarms, and keeps unsure cases separate so a person decides. Written rules applied the same way every time beat memory."
        },
        {
          "t": "h2",
          "v": "4. Measure without spying"
        },
        {
          "t": "p",
          "v": "On the Montrose investor page, the analytics count visits with an anonymous scrambled ID instead of tracking cookies. You still learn which buttons work, without following anyone around the internet."
        },
        {
          "t": "quote",
          "v": "Privacy isn't a feature you add at the end. It's a set of small decisions you make at every step."
        },
        {
          "t": "p",
          "v": "Even the screenshots in this portfolio have emails and phone numbers blurred. It's a habit, and habits are what protect people."
        }
      ]
    }

    /* ---- YOUR YOUTUBE VIDEOS — delete this comment wrapper and paste real IDs ----
    ,{
      slug: "underwrite-a-deal-in-20-minutes",
      type: "video",
      length: "long",
      title: "How I Underwrite a Multifamily Deal in 20 Minutes",
      date: "2026-09-01",
      readTime: "20 min watch",
      category: "Underwriting",
      youtubeId: "PASTE_VIDEO_ID_HERE",
      excerpt: "A full walkthrough of the underwriting model, from broker package to go/no-go."
    },
    {
      slug: "loss-to-lease-60-seconds",
      type: "video",
      length: "short",
      title: "Loss to Lease, explained in 60 seconds",
      date: "2026-09-02",
      readTime: "1 min watch",
      category: "Underwriting",
      youtubeId: "PASTE_SHORT_ID_HERE",
      excerpt: "The rent roll line most people skip — and why it changes your projections."
    }
    ---- */
  ],

  /* ---------- reviews ---------- */
  reviews: [
    {
      text: "Placeholder — replace with a real quote. Ask a colleague, broker or client for two sentences on what changed after you built their system, and paste it here.",
      author: "Add a name",
      title: "Add their role",
      placeholder: true
    },
    {
      text: "Placeholder — a second slot. Testimonials work hardest when they name a specific outcome rather than praising you in general.",
      author: "Add a name",
      title: "Add their role",
      placeholder: true
    },
    {
      text: "Placeholder — a third slot. Delete any you don't fill; the section hides itself when every entry is empty.",
      author: "Add a name",
      title: "Add their role",
      placeholder: true
    }
  ],

  quote: {
    text: "Ideas are cheap and spreadsheets are everywhere. What compounds is a system: structured enough to repeat, documented enough to hand over, and visible enough to improve.",
    author: "Working principle"
  },

  faq: [
    { q: "What do you build?", a: "Websites and web apps, AI agents and skills, integrations between CRMs and SaaS tools (GoHighLevel, Calendly, ClickMeeting, SalesMessage and others) through APIs and webhooks, automated reporting and dashboards, and AI video production pipelines. The Projects page lists all 36 with live links." },
    { q: "Do you still do underwriting?", a: "Yes. Multifamily underwriting is part of my current role, and several of my AI agents were built to speed it up: CoStar, rent roll, T12 and tax extraction, and auto-populating the underwriting model." },
    { q: "Do you work with teams outside real estate?", a: "Yes. Most of my projects are outside underwriting: client websites, a Shopify theme, a multiplayer game, a health app, a university research portal and video content. Anywhere there's a repeatable process or tools that don't talk to each other is a fit." },
    { q: "How do engagements usually start?", a: "With a short call and a look at how the work flows today. I would rather understand the actual process — including the parts nobody has written down — before proposing a build. Most engagements start with one clearly scoped piece rather than a full transformation." },
    { q: "Do you hand over what you build?", a: "Always. Documentation and training are part of the work, not an add-on. A system only its builder can maintain is a dependency, not an asset." },
    { q: "What tools do you build in?", a: "Excel and Power BI for modeling and reporting, SQL for the data layer, Tableau where it is already in place, Python where scripting earns its keep, plus CRM platforms, workflow automation tools and generative AI / AI agent frameworks. I work with the stack you already pay for wherever possible." },
    { q: "Are you available for full-time roles?", a: "I am open to developer, AI automation, integrations or operations roles, as well as contract and project engagements. The fastest way to find out if there is a fit is to send the details through the contact page." }
  ]
};

if (typeof window !== "undefined") window.SITE = SITE;
