/* Generated: step-by-step walkthroughs with screenshots, per case slug. */
window.SITE_WALK = {
 "ui-blockchain-student-portal": {
  "intro": "A working demo of a university portal where students pay school fees and every payment is written to a tamper-proof ledger (a simple blockchain). It has three separate portals: student, lecturer and bursary (admin). These screenshots follow one student paying their fees from start to finish, then show what the bursary and lecturers see.",
  "steps": [
   {
    "title": "Sign in and choose a role",
    "text": "One sign-in page for all three portals. You pick Student, Lecturer or Admin. A demo button fills in a test account so visitors can try it without registering.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/01-sign-in.jpg"
    ]
   },
   {
    "title": "Student dashboard",
    "text": "After signing in, the student sees everything at a glance: fees owed, upcoming classes, assignments due, recent results and announcements.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/02-student-dashboard.jpg"
    ]
   },
   {
    "title": "My courses",
    "text": "Every course the student is registered for this semester, with the lecturer, units and progress.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/03-my-courses.jpg"
    ]
   },
   {
    "title": "Course registration",
    "text": "Students add or drop courses for the semester. The page checks the unit limit before it lets them submit.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/04-course-registration.jpg"
    ]
   },
   {
    "title": "Class schedule",
    "text": "A weekly timetable built from the registered courses.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/05-class-schedule.jpg"
    ]
   },
   {
    "title": "Assignments",
    "text": "Open and submitted assignments, with due dates and grades once marked.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/06-assignments.jpg"
    ]
   },
   {
    "title": "Academic calendar",
    "text": "Key dates for the session: registration, exams, holidays and fee deadlines.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/07-academic-calendar.jpg"
    ]
   },
   {
    "title": "Results",
    "text": "Semester results with grade points and the running CGPA.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/08-results.jpg"
    ]
   },
   {
    "title": "Step 1 of paying fees: see what is owed",
    "text": "The Tuition & Fees page shows total billed, paid, outstanding and clearance status, plus a warning when invoices are overdue. Each fee is listed separately.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/20-tuition-fees.jpg"
    ]
   },
   {
    "title": "Step 2: tick the fees to pay",
    "text": "The student ticks the invoices they want to pay now. The payment summary on the right adds them up as they go.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/21-invoices-selected.jpg"
    ]
   },
   {
    "title": "Step 3: checkout",
    "text": "Checkout shows the order summary and the payment options: card, bank transfer, USSD or cryptocurrency.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/22-checkout.jpg"
    ]
   },
   {
    "title": "Step 4: choose cryptocurrency",
    "text": "Selecting cryptocurrency explains what happens next: the payment is approved, sealed into a new block on the fees ledger, and a receipt is issued with that block's ID.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/23-crypto-option.jpg"
    ]
   },
   {
    "title": "Step 5: pick a coin",
    "text": "The student picks BTC, ETH or USDT. The app converts the naira amount at a simulated rate. It runs on a test network, so no real money moves.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/24b-coin-selected.jpg"
    ]
   },
   {
    "title": "Step 6: wallet address and QR code",
    "text": "A QR code and wallet address to pay to, the exact amount to send, and a countdown before the address refreshes.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/25-wallet-address-qr.jpg"
    ]
   },
   {
    "title": "Step 7: confirm the transfer",
    "text": "A safety check asks the student to confirm they have actually sent the coins before the receipt is released.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/26-confirm-sent.jpg"
    ]
   },
   {
    "title": "Step 8: payment written to the ledger",
    "text": "The app 'mines' a new block, links it to the previous block and saves the payment. The confirmation pops up when the block is written.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/27-writing-to-ledger.jpg"
    ]
   },
   {
    "title": "Step 9: the receipt",
    "text": "Payment successful. The receipt shows a receipt code, reference, matric number, method, date and status, plus the ledger record: block number and block hash.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/28-receipt.jpg"
    ]
   },
   {
    "title": "Receipt QR for verification",
    "text": "The bottom of the receipt has a QR code the bursary can scan to prove the receipt is genuine. The student can print it or copy the code.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/29-receipt-details.jpg"
    ]
   },
   {
    "title": "Admin charges",
    "text": "Other charges, such as ID cards and late registration, are kept separate from tuition.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/11-admin-charges.jpg"
    ]
   },
   {
    "title": "Payment history",
    "text": "Every past payment, filterable by method (card, transfer, crypto), each linked to its receipt.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/12-payment-history.jpg"
    ]
   },
   {
    "title": "Financial aid",
    "text": "Scholarships and aid applied to the student's account.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/13-financial-aid.jpg"
    ]
   },
   {
    "title": "Documents",
    "text": "Admission letter, ID card and other official documents to download.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/14-documents.jpg"
    ]
   },
   {
    "title": "Grades & transcript",
    "text": "The full academic record across semesters.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/15-grades-transcript.jpg"
    ]
   },
   {
    "title": "Verify a result",
    "text": "Anyone can check that a result or certificate is genuine using its code.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/16-verify-result.jpg"
    ]
   },
   {
    "title": "Certificates",
    "text": "Certificates issued to the student.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/17-certificates.jpg"
    ]
   },
   {
    "title": "Student profile",
    "text": "Personal and academic details. Contact details are blurred in these screenshots.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/18-profile.jpg"
    ]
   },
   {
    "title": "Bursary (admin) sign-in",
    "text": "Staff sign in to the administration portal with the Admin role.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/30-admin-sign-in.jpg"
    ]
   },
   {
    "title": "Bursary dashboard",
    "text": "Every figure on this page is read straight from the ledger, not a separate table: money collected, money outstanding, students, blocks written, collections by month and collection rate.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/31-admin-dashboard.jpg"
    ]
   },
   {
    "title": "Ledger explorer",
    "text": "Every block on the chain: who paid, what for, how much, and the block's hash linking it to the one before. Admins can inspect any block or verify its receipt.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/31-admin-ledger-explorer.jpg"
    ]
   },
   {
    "title": "Verify a receipt",
    "text": "Type or scan a receipt code. The system looks it up on the chain and recomputes the hash to prove it hasn't been edited.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/32-admin-verify-receipt.jpg"
    ]
   },
   {
    "title": "Chain integrity check",
    "text": "One button walks the whole ledger and checks that every block still matches the one before it. If anything was edited, it shows exactly where the chain breaks.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/33-admin-chain-integrity.jpg"
    ]
   },
   {
    "title": "Tamper demonstration",
    "text": "For teaching, the admin can deliberately change an old payment. The integrity check then shows the chain breaking at that block: the point of using a ledger.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/33-admin-tamper-demo.jpg"
    ]
   },
   {
    "title": "All payments",
    "text": "Every payment across all students, searchable and filterable.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/36-admin-all-payments.jpg"
    ]
   },
   {
    "title": "Invoices",
    "text": "Invoices issued to students, with paid and unpaid status.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/37-admin-invoices.jpg"
    ]
   },
   {
    "title": "Fee structure",
    "text": "The bursary sets the fees for each level and faculty here.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/38-admin-fee-structure.jpg"
    ]
   },
   {
    "title": "Reports",
    "text": "Collection reports for the bursary and management.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/39-admin-reports.jpg"
    ]
   },
   {
    "title": "Students",
    "text": "The student directory, with fee status for each student.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/40-admin-students.jpg"
    ]
   },
   {
    "title": "Lecturers",
    "text": "The staff directory, with courses assigned.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/41-admin-lecturers.jpg"
    ]
   },
   {
    "title": "Results approval",
    "text": "Lecturers upload results and admins approve them before students can see them.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/42-admin-results-approval.jpg"
    ]
   },
   {
    "title": "Master timetable",
    "text": "The whole university timetable in one place.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/43-admin-master-timetable.jpg"
    ]
   },
   {
    "title": "Announcements",
    "text": "Announcements to students and staff.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/44-admin-announcements.jpg"
    ]
   },
   {
    "title": "Lecturer dashboard",
    "text": "Lecturers sign in to their own portal: today's classes, courses, grading to do and messages.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/50-lecturer-dashboard.jpg"
    ]
   },
   {
    "title": "Lecturer: my courses",
    "text": "The courses they teach, with student numbers.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/51-lecturer-my-courses.jpg"
    ]
   },
   {
    "title": "Class roster",
    "text": "Everyone registered on each course.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/52-lecturer-class-roster.jpg"
    ]
   },
   {
    "title": "Attendance",
    "text": "Take a register for each class session.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/53-lecturer-attendance.jpg"
    ]
   },
   {
    "title": "Lecturer timetable",
    "text": "Their weekly teaching schedule.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/54-lecturer-my-timetable.jpg"
    ]
   },
   {
    "title": "Set assignments",
    "text": "Create assignments and see who has submitted.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/55-lecturer-assignments.jpg"
    ]
   },
   {
    "title": "Grading",
    "text": "Mark submissions and give feedback.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/56-lecturer-grading.jpg"
    ]
   },
   {
    "title": "Upload results",
    "text": "Upload semester results, which go to the admin for approval.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/57-lecturer-upload-results.jpg"
    ]
   },
   {
    "title": "Course materials",
    "text": "Share notes and slides with the class.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/58-lecturer-materials.jpg"
    ]
   },
   {
    "title": "Lecturer announcements",
    "text": "Post notices to a class.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/59-lecturer-announcements.jpg"
    ]
   },
   {
    "title": "Reschedule requests",
    "text": "Ask to move a class, which the admin approves.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/60-lecturer-reschedule-requests.jpg"
    ]
   },
   {
    "title": "Lecturer profile",
    "text": "Staff details and teaching load. Email and phone are blurred.",
    "imgs": [
     "assets/img/projects/ui-blockchain-student-portal/61-lecturer-profile.jpg"
    ]
   }
  ]
 },
 "ng-whot": {
  "intro": "Whot is a card game played all over Nigeria. I built an online version where people play real opponents in real time, join tournaments, represent their tribe and climb the rankings. Here is the journey a new player takes.",
  "steps": [
   {
    "title": "Landing page",
    "text": "The public home page explains the platform: cash tournaments, tribe communities and chess-style game clocks, with buttons to play a free practice game or create an account.",
    "imgs": [
     "assets/img/projects/ng-whot/01-home-a.jpg",
     "assets/img/projects/ng-whot/01-home-b.jpg"
    ]
   },
   {
    "title": "Live tournaments",
    "text": "Tournaments running right now. Visitors can watch live matches without signing in.",
    "imgs": [
     "assets/img/projects/ng-whot/02-tournaments.jpg"
    ]
   },
   {
    "title": "Tribe competitions",
    "text": "Players join an Igbo, Yoruba, Hausa or Efik tribe room and play for their tribe in weekly rankings. They can also create private rooms for friends.",
    "imgs": [
     "assets/img/projects/ng-whot/03-competitions.jpg"
    ]
   },
   {
    "title": "Global rankings",
    "text": "Daily, weekly and monthly leaderboards.",
    "imgs": [
     "assets/img/projects/ng-whot/04-rankings.jpg"
    ]
   },
   {
    "title": "Sign in",
    "text": "Sign in with Google or email, or play straight away as a guest.",
    "imgs": [
     "assets/img/projects/ng-whot/05-login.jpg"
    ]
   },
   {
    "title": "Game lobby",
    "text": "Choose to play against the computer or find a real opponent online.",
    "imgs": [
     "assets/img/projects/ng-whot/06-guest-setup.jpg"
    ]
   },
   {
    "title": "Player dashboard",
    "text": "The player's home: start a match, follow requests, followers and rivals, and their tribe room.",
    "imgs": [
     "assets/img/projects/ng-whot/08-dashboard.jpg"
    ]
   },
   {
    "title": "Wallet",
    "text": "Players fund a wallet to enter paid competitions and withdraw winnings. Every transaction is listed.",
    "imgs": [
     "assets/img/projects/ng-whot/12-wallet.jpg"
    ]
   },
   {
    "title": "Offline play",
    "text": "Play friends nearby with no internet, over Bluetooth or a phone hotspot.",
    "imgs": [
     "assets/img/projects/ng-whot/13-offline-play.jpg"
    ]
   },
   {
    "title": "Match setup",
    "text": "Pick the number of players, the turn timer and the house rules (such as 'Whot 20 ends the game').",
    "imgs": [
     "assets/img/projects/ng-whot/14-bot-setup.jpg"
    ]
   },
   {
    "title": "Rules before the match",
    "text": "Before the first card, players confirm the game rules: timeouts, special cards and penalties.",
    "imgs": [
     "assets/img/projects/ng-whot/15-game-board.jpg"
    ]
   },
   {
    "title": "Match in progress",
    "text": "The game board during play. Every move is synced between players in real time.",
    "imgs": [
     "assets/img/projects/ng-whot/16-game-in-play.jpg"
    ]
   }
  ]
 },
 "bestplace-ng": {
  "intro": "A site that helps people decide where to live in Nigeria. It compares 1,000+ cities and towns on cost of living, safety, power supply, schools and more, then links straight to homes for rent. Here is a visit from start to finish.",
  "steps": [
   {
    "title": "Home page",
    "text": "Search any city, state or ZIP code. Then explore a clickable map of all 36 states, see the headline numbers, and follow the 'where to moved-in' journey.",
    "imgs": [
     "assets/img/projects/bestplace-ng/01-home-a.jpg",
     "assets/img/projects/bestplace-ng/01-home-b.jpg",
     "assets/img/projects/bestplace-ng/01-home-c.jpg",
     "assets/img/projects/bestplace-ng/01-home-d.jpg"
    ]
   },
   {
    "title": "Search",
    "text": "Search by city name, state or ZIP. When several towns share a name, it asks which one you mean.",
    "imgs": [
     "assets/img/projects/bestplace-ng/02-search.jpg"
    ]
   },
   {
    "title": "City page (Lagos example)",
    "text": "Each city has its own page: location details, cost of living, safety score, the minimum income needed, rankings, pros and cons, a detailed guide to living there, and reviews from residents.",
    "imgs": [
     "assets/img/projects/bestplace-ng/03-city-a.jpg",
     "assets/img/projects/bestplace-ng/03-city-b.jpg",
     "assets/img/projects/bestplace-ng/03-city-c.jpg",
     "assets/img/projects/bestplace-ng/03-city-d.jpg"
    ]
   },
   {
    "title": "Compare two cities",
    "text": "Pick any two cities and see them side by side: cost, safety, schools, climate and more.",
    "imgs": [
     "assets/img/projects/bestplace-ng/04-compare.jpg"
    ]
   },
   {
    "title": "City rankings",
    "text": "Ranked lists: largest population, most affordable, safest, best schools.",
    "imgs": [
     "assets/img/projects/bestplace-ng/05-rankings-a.jpg",
     "assets/img/projects/bestplace-ng/05-rankings-b.jpg"
    ]
   },
   {
    "title": "Where should I move?",
    "text": "Move the sliders for what matters to you (cost, safety, schools, power, internet, commute) and it ranks the best-matching cities for you.",
    "imgs": [
     "assets/img/projects/bestplace-ng/06-where-to-move.jpg"
    ]
   },
   {
    "title": "Apartments & properties",
    "text": "Homes for rent and sale from landlords, searchable by city.",
    "imgs": [
     "assets/img/projects/bestplace-ng/07-apartments-a.jpg",
     "assets/img/projects/bestplace-ng/07-apartments-b.jpg"
    ]
   },
   {
    "title": "Hotels & shortlets",
    "text": "Short stays, for visiting a city before you move.",
    "imgs": [
     "assets/img/projects/bestplace-ng/08-shortlets.jpg"
    ]
   },
   {
    "title": "Learn (guides & blog)",
    "text": "Guides and articles about living in Nigerian cities. AI research agents keep these and the city data up to date.",
    "imgs": [
     "assets/img/projects/bestplace-ng/09-learn.jpg"
    ]
   },
   {
    "title": "List a property",
    "text": "Landlords and agents create an account to list homes.",
    "imgs": [
     "assets/img/projects/bestplace-ng/10-list-property.jpg"
    ]
   },
   {
    "title": "Create an account",
    "text": "Separate sign-up for tenants and home seekers, landlords or agents, and businesses.",
    "imgs": [
     "assets/img/projects/bestplace-ng/11-signup.jpg"
    ]
   }
  ]
 },
 "montrose-investor-landing": {
  "intro": "A landing page for a real-estate investment offering. Visitors learn about the property, register for the webinar, and every lead goes straight into the CRM. Behind it is a private analytics dashboard I built so the team can see what visitors actually do.",
  "steps": [
   {
    "title": "The investor page, top to bottom",
    "text": "The opportunity, the sponsor, the value-add plan, a photo gallery, the CEO, testimonials, press and the path to invest. The buttons open the webinar registration and the CRM form.",
    "imgs": [
     "assets/img/projects/montrose-investor-landing/01-page-a.jpg",
     "assets/img/projects/montrose-investor-landing/01-page-b.jpg",
     "assets/img/projects/montrose-investor-landing/01-page-c.jpg",
     "assets/img/projects/montrose-investor-landing/01-page-d.jpg",
     "assets/img/projects/montrose-investor-landing/01-page-e.jpg",
     "assets/img/projects/montrose-investor-landing/01-page-f.jpg",
     "assets/img/projects/montrose-investor-landing/01-page-g.jpg",
     "assets/img/projects/montrose-investor-landing/01-page-h.jpg",
     "assets/img/projects/montrose-investor-landing/01-page-i.jpg"
    ]
   },
   {
    "title": "Webinar replay page",
    "text": "People who missed the live webinar can watch the recording.",
    "imgs": [
     "assets/img/projects/montrose-investor-landing/02-replay-a.jpg",
     "assets/img/projects/montrose-investor-landing/02-replay-b.jpg"
    ]
   },
   {
    "title": "Registered-viewer gate",
    "text": "The full recording is only for registered viewers. Anyone else is asked to register first, so every viewer becomes a lead.",
    "imgs": [
     "assets/img/projects/montrose-investor-landing/03-watch.jpg"
    ]
   },
   {
    "title": "Private analytics dashboard (behind a password)",
    "text": "A password-protected admin page shows visits, unique visitors, which sections people scrolled to, which buttons they clicked and where they came from. It is cookie-free and privacy-friendly. The same click events also go to the Meta Pixel for ad tracking. (Not shown: it needs the team's password.)",
    "imgs": []
   }
  ]
 },
 "outside-the-grind-newsletter": {
  "intro": "A one-page sign-up site for a LinkedIn newsletter and its free ebook. The whole page has one job: get the visitor to subscribe.",
  "steps": [
   {
    "title": "The full landing page, scrolled top to bottom",
    "text": "A hero with the headline and sign-up, who the newsletter is for, the five themes it covers, how every edition is structured, reader testimonials, and the author's story. Then the final sign-up.",
    "imgs": [
     "assets/img/projects/outside-the-grind-newsletter/01-page-a.jpg",
     "assets/img/projects/outside-the-grind-newsletter/01-page-b.jpg",
     "assets/img/projects/outside-the-grind-newsletter/01-page-c.jpg",
     "assets/img/projects/outside-the-grind-newsletter/01-page-d.jpg",
     "assets/img/projects/outside-the-grind-newsletter/01-page-e.jpg",
     "assets/img/projects/outside-the-grind-newsletter/01-page-f.jpg",
     "assets/img/projects/outside-the-grind-newsletter/01-page-g.jpg",
     "assets/img/projects/outside-the-grind-newsletter/01-page-h.jpg",
     "assets/img/projects/outside-the-grind-newsletter/01-page-i.jpg",
     "assets/img/projects/outside-the-grind-newsletter/01-page-j.jpg"
    ]
   }
  ]
 },
 "pepvella-app": {
  "intro": "An installable phone app (it works from the browser and installs to the home screen) that guides people through peptides: a dose calculator, a library, a schedule and log, and daily reminders.",
  "steps": [
   {
    "title": "Welcome",
    "text": "The first screen introduces Pip, the app's guide character.",
    "imgs": [
     "assets/img/projects/pepvella-app/01-welcome.jpg"
    ]
   },
   {
    "title": "What it does",
    "text": "Short onboarding screens explain the calculator, the library and the daily routine.",
    "imgs": [
     "assets/img/projects/pepvella-app/02-onboarding.jpg"
    ]
   },
   {
    "title": "Build a routine",
    "text": "Set a schedule, get reminders and keep a log.",
    "imgs": [
     "assets/img/projects/pepvella-app/03-onboarding.jpg"
    ]
   },
   {
    "title": "Create an account",
    "text": "Sign up with email or Google. After that: calculator, library, schedule, log and community. An admin panel shows anonymous usage stats.",
    "imgs": [
     "assets/img/projects/pepvella-app/04-sign-up.jpg"
    ]
   }
  ]
 },
 "her-consulting-website": {
  "intro": "A multi-page website for a public-health and program-evaluation consultancy. Each service and each sector they work in has its own page.",
  "steps": [
   {
    "title": "Home page",
    "text": "Who they are, the services they offer, the sectors they serve and how to get in touch.",
    "imgs": [
     "assets/img/projects/her-consulting-website/01-home-a.jpg",
     "assets/img/projects/her-consulting-website/01-home-b.jpg",
     "assets/img/projects/her-consulting-website/01-home-c.jpg",
     "assets/img/projects/her-consulting-website/01-home-d.jpg",
     "assets/img/projects/her-consulting-website/01-home-e.jpg",
     "assets/img/projects/her-consulting-website/01-home-f.jpg"
    ]
   },
   {
    "title": "About us",
    "text": "The founder, the team and their approach.",
    "imgs": [
     "assets/img/projects/her-consulting-website/02-about-a.jpg",
     "assets/img/projects/her-consulting-website/02-about-b.jpg"
    ]
   },
   {
    "title": "Services overview",
    "text": "All services on one page, each linking to its own page.",
    "imgs": [
     "assets/img/projects/her-consulting-website/03-services-a.jpg",
     "assets/img/projects/her-consulting-website/03-services-b.jpg"
    ]
   },
   {
    "title": "Portfolio",
    "text": "Past work, grouped by sector: global organisations, federal agencies, local government and non-profits.",
    "imgs": [
     "assets/img/projects/her-consulting-website/04-portfolio-a.jpg",
     "assets/img/projects/her-consulting-website/04-portfolio-b.jpg"
    ]
   },
   {
    "title": "Portfolio: federal agencies",
    "text": "Projects delivered for federal agencies.",
    "imgs": [
     "assets/img/projects/her-consulting-website/05-portfolio-federal-agencies-a.jpg",
     "assets/img/projects/her-consulting-website/05-portfolio-federal-agencies-b.jpg"
    ]
   },
   {
    "title": "Portfolio: local government",
    "text": "Projects for local government agencies.",
    "imgs": [
     "assets/img/projects/her-consulting-website/06-portfolio-local-government-a.jpg",
     "assets/img/projects/her-consulting-website/06-portfolio-local-government-b.jpg"
    ]
   },
   {
    "title": "Portfolio: non-profits",
    "text": "Projects for non-profit organisations.",
    "imgs": [
     "assets/img/projects/her-consulting-website/07-portfolio-nonprofits-a.jpg",
     "assets/img/projects/her-consulting-website/07-portfolio-nonprofits-b.jpg"
    ]
   },
   {
    "title": "Federal contracting",
    "text": "Helping organisations win and deliver federal contracts.",
    "imgs": [
     "assets/img/projects/her-consulting-website/08-federal-contracting-a.jpg",
     "assets/img/projects/her-consulting-website/08-federal-contracting-b.jpg"
    ]
   },
   {
    "title": "State contracting",
    "text": "The same for state contracts.",
    "imgs": [
     "assets/img/projects/her-consulting-website/09-state-contracting-a.jpg",
     "assets/img/projects/her-consulting-website/09-state-contracting-b.jpg"
    ]
   },
   {
    "title": "Getting grant ready",
    "text": "Preparing organisations to apply for grants.",
    "imgs": [
     "assets/img/projects/her-consulting-website/10-grant-readiness-a.jpg",
     "assets/img/projects/her-consulting-website/10-grant-readiness-b.jpg"
    ]
   },
   {
    "title": "Program planning & management",
    "text": "Designing and running programs.",
    "imgs": [
     "assets/img/projects/her-consulting-website/11-program-planning-a.jpg",
     "assets/img/projects/her-consulting-website/11-program-planning-b.jpg"
    ]
   },
   {
    "title": "Program evaluation & impact",
    "text": "Measuring whether programs work.",
    "imgs": [
     "assets/img/projects/her-consulting-website/12-program-evaluation-a.jpg",
     "assets/img/projects/her-consulting-website/12-program-evaluation-b.jpg"
    ]
   },
   {
    "title": "Speaking engagements",
    "text": "Booking the founder to speak.",
    "imgs": [
     "assets/img/projects/her-consulting-website/13-speaking-engagement-a.jpg",
     "assets/img/projects/her-consulting-website/13-speaking-engagement-b.jpg"
    ]
   },
   {
    "title": "Contact",
    "text": "The enquiry form.",
    "imgs": [
     "assets/img/projects/her-consulting-website/14-contact-a.jpg",
     "assets/img/projects/her-consulting-website/14-contact-b.jpg"
    ]
   }
  ]
 },
 "my-expansive-life-website": {
  "intro": "A brand site with a blog, an online course, a community and an affiliate programme. An AI assistant on every page answers visitors' questions. Behind it is a private admin area for writing posts and tracking results.",
  "steps": [
   {
    "title": "Home page",
    "text": "The headline, six ways the brand helps people grow, the course, the community, upcoming webinars and testimonials.",
    "imgs": [
     "assets/img/projects/my-expansive-life-website/01-home-a.jpg",
     "assets/img/projects/my-expansive-life-website/01-home-b.jpg",
     "assets/img/projects/my-expansive-life-website/01-home-c.jpg",
     "assets/img/projects/my-expansive-life-website/01-home-d.jpg",
     "assets/img/projects/my-expansive-life-website/01-home-e.jpg",
     "assets/img/projects/my-expansive-life-website/01-home-f.jpg"
    ]
   },
   {
    "title": "Blog",
    "text": "All articles. Each new post publishes itself: the site rebuilds automatically so the post gets its own page that search engines can find.",
    "imgs": [
     "assets/img/projects/my-expansive-life-website/02-blog-a.jpg",
     "assets/img/projects/my-expansive-life-website/02-blog-b.jpg"
    ]
   },
   {
    "title": "An article",
    "text": "A full blog post, written and scheduled in the site's own admin editor.",
    "imgs": [
     "assets/img/projects/my-expansive-life-website/03-article-a.jpg",
     "assets/img/projects/my-expansive-life-website/03-article-b.jpg"
    ]
   },
   {
    "title": "Course page (LinkedIn Unlocked)",
    "text": "What the course covers, who it's for and how to enrol.",
    "imgs": [
     "assets/img/projects/my-expansive-life-website/04-course-a.jpg",
     "assets/img/projects/my-expansive-life-website/04-course-b.jpg",
     "assets/img/projects/my-expansive-life-website/04-course-c.jpg"
    ]
   },
   {
    "title": "Community (The Circle)",
    "text": "The paid membership community.",
    "imgs": [
     "assets/img/projects/my-expansive-life-website/05-community-a.jpg",
     "assets/img/projects/my-expansive-life-website/05-community-b.jpg",
     "assets/img/projects/my-expansive-life-website/05-community-c.jpg"
    ]
   },
   {
    "title": "Affiliate programme",
    "text": "People sign up to promote the course and earn commission.",
    "imgs": [
     "assets/img/projects/my-expansive-life-website/06-affiliate-a.jpg",
     "assets/img/projects/my-expansive-life-website/06-affiliate-b.jpg",
     "assets/img/projects/my-expansive-life-website/06-affiliate-c.jpg"
    ]
   },
   {
    "title": "AI assistant",
    "text": "A chat assistant on every page that answers questions about the course, community and events. The AI keys stay on the server, so they are never exposed to visitors.",
    "imgs": [
     "assets/img/projects/my-expansive-life-website/07-ai-assistant.jpg"
    ]
   },
   {
    "title": "Private admin area (not shown)",
    "text": "Behind a login: a rich-text editor for posts, scheduling, an editorial calendar, an inbox, analytics and revenue pages.",
    "imgs": []
   }
  ]
 },
 "pheenyx-capital-website": {
  "intro": "The company's main website, which I designed and built from scratch in Framer. I keep it up to date with an AI workflow that edits pages directly, using saved reference pages so every edit stays on brand.",
  "steps": [
   {
    "title": "Home page",
    "text": "The full home page, scrolled top to bottom.",
    "imgs": [
     "assets/img/projects/pheenyx-capital-website/01-home-a.jpg",
     "assets/img/projects/pheenyx-capital-website/01-home-b.jpg",
     "assets/img/projects/pheenyx-capital-website/01-home-c.jpg",
     "assets/img/projects/pheenyx-capital-website/01-home-d.jpg",
     "assets/img/projects/pheenyx-capital-website/01-home-e.jpg",
     "assets/img/projects/pheenyx-capital-website/01-home-f.jpg",
     "assets/img/projects/pheenyx-capital-website/01-home-g.jpg"
    ]
   },
   {
    "title": "Our properties",
    "text": "The investment property portfolio.",
    "imgs": [
     "assets/img/projects/pheenyx-capital-website/02-our-properties-a.jpg",
     "assets/img/projects/pheenyx-capital-website/02-our-properties-b.jpg"
    ]
   },
   {
    "title": "A property page",
    "text": "Each property has its own page with photos and details.",
    "imgs": [
     "assets/img/projects/pheenyx-capital-website/03-our-properties-the-part-at-arlington-a.jpg",
     "assets/img/projects/pheenyx-capital-website/03-our-properties-the-part-at-arlington-b.jpg"
    ]
   },
   {
    "title": "Events",
    "text": "Upcoming investor events.",
    "imgs": [
     "assets/img/projects/pheenyx-capital-website/04-events-a.jpg",
     "assets/img/projects/pheenyx-capital-website/04-events-b.jpg"
    ]
   },
   {
    "title": "Webinars",
    "text": "Webinar sign-ups, which feed into the CRM.",
    "imgs": [
     "assets/img/projects/pheenyx-capital-website/05-webinars-a.jpg",
     "assets/img/projects/pheenyx-capital-website/05-webinars-b.jpg"
    ]
   },
   {
    "title": "Deals",
    "text": "Current investment opportunities.",
    "imgs": [
     "assets/img/projects/pheenyx-capital-website/06-deals-a.jpg",
     "assets/img/projects/pheenyx-capital-website/06-deals-b.jpg"
    ]
   },
   {
    "title": "Passive income",
    "text": "The education page for new investors.",
    "imgs": [
     "assets/img/projects/pheenyx-capital-website/07-passiveincome-a.jpg",
     "assets/img/projects/pheenyx-capital-website/07-passiveincome-b.jpg"
    ]
   },
   {
    "title": "Testimonials",
    "text": "Investor stories.",
    "imgs": [
     "assets/img/projects/pheenyx-capital-website/08-testimonial-a.jpg",
     "assets/img/projects/pheenyx-capital-website/08-testimonial-b.jpg"
    ]
   },
   {
    "title": "About",
    "text": "The company story and team.",
    "imgs": [
     "assets/img/projects/pheenyx-capital-website/09-about-a.jpg",
     "assets/img/projects/pheenyx-capital-website/09-about-b.jpg"
    ]
   },
   {
    "title": "Blog",
    "text": "Articles and updates.",
    "imgs": [
     "assets/img/projects/pheenyx-capital-website/10-blog-a.jpg",
     "assets/img/projects/pheenyx-capital-website/10-blog-b.jpg"
    ]
   },
   {
    "title": "Contact",
    "text": "The contact page.",
    "imgs": [
     "assets/img/projects/pheenyx-capital-website/11-contact-a.jpg",
     "assets/img/projects/pheenyx-capital-website/11-contact-b.jpg"
    ]
   }
  ]
 },
 "sayso-style-shopify-theme": {
  "intro": "A complete custom Shopify theme for a clothing brand. Because a Shopify theme only runs inside Shopify, I also built a clickable preview of all 15 page types so it can be reviewed anywhere.",
  "steps": [
   {
    "title": "Home page",
    "text": "Editorial hero, campaign cards, collections, product rows, the brand story, testimonials and the newsletter sign-up.",
    "imgs": [
     "assets/img/projects/sayso-style-shopify-theme/01-index-a.jpg",
     "assets/img/projects/sayso-style-shopify-theme/01-index-b.jpg",
     "assets/img/projects/sayso-style-shopify-theme/01-index-c.jpg"
    ]
   },
   {
    "title": "All collections",
    "text": "Every collection in the store.",
    "imgs": [
     "assets/img/projects/sayso-style-shopify-theme/02-collections-a.jpg",
     "assets/img/projects/sayso-style-shopify-theme/02-collections-b.jpg"
    ]
   },
   {
    "title": "Collection page",
    "text": "Products in a collection, with filters and sorting.",
    "imgs": [
     "assets/img/projects/sayso-style-shopify-theme/03-collection-a.jpg",
     "assets/img/projects/sayso-style-shopify-theme/03-collection-b.jpg",
     "assets/img/projects/sayso-style-shopify-theme/03-collection-c.jpg"
    ]
   },
   {
    "title": "Product page",
    "text": "Photos, price, colour and size options, stock warning, add to bag and buy now, plus the size guide.",
    "imgs": [
     "assets/img/projects/sayso-style-shopify-theme/04-product-a.jpg",
     "assets/img/projects/sayso-style-shopify-theme/04-product-b.jpg",
     "assets/img/projects/sayso-style-shopify-theme/04-product-c.jpg"
    ]
   },
   {
    "title": "Cart",
    "text": "The shopping bag with quantities and totals.",
    "imgs": [
     "assets/img/projects/sayso-style-shopify-theme/05-cart-a.jpg",
     "assets/img/projects/sayso-style-shopify-theme/05-cart-b.jpg"
    ]
   },
   {
    "title": "Search",
    "text": "Search results, with instant suggestions as you type.",
    "imgs": [
     "assets/img/projects/sayso-style-shopify-theme/06-search-a.jpg",
     "assets/img/projects/sayso-style-shopify-theme/06-search-b.jpg"
    ]
   },
   {
    "title": "About",
    "text": "The brand's story.",
    "imgs": [
     "assets/img/projects/sayso-style-shopify-theme/07-about-a.jpg",
     "assets/img/projects/sayso-style-shopify-theme/07-about-b.jpg"
    ]
   },
   {
    "title": "FAQ",
    "text": "Common questions.",
    "imgs": [
     "assets/img/projects/sayso-style-shopify-theme/08-faq-a.jpg",
     "assets/img/projects/sayso-style-shopify-theme/08-faq-b.jpg"
    ]
   },
   {
    "title": "Contact",
    "text": "The contact form.",
    "imgs": [
     "assets/img/projects/sayso-style-shopify-theme/09-contact-a.jpg",
     "assets/img/projects/sayso-style-shopify-theme/09-contact-b.jpg"
    ]
   },
   {
    "title": "Journal (blog)",
    "text": "Articles.",
    "imgs": [
     "assets/img/projects/sayso-style-shopify-theme/10-blog-a.jpg",
     "assets/img/projects/sayso-style-shopify-theme/10-blog-b.jpg"
    ]
   },
   {
    "title": "Article",
    "text": "A single post.",
    "imgs": [
     "assets/img/projects/sayso-style-shopify-theme/11-article-a.jpg",
     "assets/img/projects/sayso-style-shopify-theme/11-article-b.jpg"
    ]
   },
   {
    "title": "Customer login",
    "text": "Customer accounts.",
    "imgs": [
     "assets/img/projects/sayso-style-shopify-theme/12-login-a.jpg",
     "assets/img/projects/sayso-style-shopify-theme/12-login-b.jpg"
    ]
   },
   {
    "title": "Customer account",
    "text": "Orders and addresses.",
    "imgs": [
     "assets/img/projects/sayso-style-shopify-theme/13-account-a.jpg",
     "assets/img/projects/sayso-style-shopify-theme/13-account-b.jpg"
    ]
   },
   {
    "title": "Coming-soon page",
    "text": "Shown while the store is locked before launch.",
    "imgs": [
     "assets/img/projects/sayso-style-shopify-theme/14-password-a.jpg",
     "assets/img/projects/sayso-style-shopify-theme/14-password-b.jpg"
    ]
   },
   {
    "title": "Page not found",
    "text": "A styled 404 page.",
    "imgs": [
     "assets/img/projects/sayso-style-shopify-theme/15-404-a.jpg",
     "assets/img/projects/sayso-style-shopify-theme/15-404-b.jpg"
    ]
   }
  ]
 },
 "voice-content-creator": {
  "intro": "An Android app that floats a small bubble over whatever you're doing. When it hears someone talking (a video, a podcast, a meeting), it asks whether to record. It then writes the speech out and turns it into two ready-to-post tweets.",
  "steps": [
   {
    "title": "The web version",
    "text": "The iPhone-friendly fallback: tap Start listening and it waits for speech. The Android version floats over other apps.",
    "imgs": [
     "assets/img/projects/voice-content-creator/01-web-app.jpg"
    ]
   },
   {
    "title": "How it works",
    "text": "1. Sound detected: 'Record it?'  2. It records and turns the speech into text.  3. AI writes two posts for X/Twitter.  4. Copy and post. The Android installer (APK) is built automatically online, so no Android Studio is needed.",
    "imgs": []
   }
  ]
 },
 "financial-freedom-calculator": {
  "intro": "A free planning tool that shows people when they could be financially free, comparing ordinary saving with investing in real estate. Each result is saved to the user's account and sent to the CRM, which emails them their plan.",
  "steps": [
   {
    "title": "Landing page",
    "text": "Explains the tool, how it works and what you get. 'Build my free plan' starts it.",
    "imgs": [
     "assets/img/projects/financial-freedom-calculator/01-landing-a.jpg",
     "assets/img/projects/financial-freedom-calculator/01-landing-b.jpg",
     "assets/img/projects/financial-freedom-calculator/01-landing-c.jpg",
     "assets/img/projects/financial-freedom-calculator/01-landing-d.jpg",
     "assets/img/projects/financial-freedom-calculator/01-landing-e.jpg"
    ]
   },
   {
    "title": "Log in",
    "text": "Saved plans live in each user's private account.",
    "imgs": [
     "assets/img/projects/financial-freedom-calculator/02-login.jpg"
    ]
   },
   {
    "title": "Sign up",
    "text": "Creating an account saves the plan and adds the person to the CRM. The CRM then sends the results email automatically.",
    "imgs": [
     "assets/img/projects/financial-freedom-calculator/03-signup.jpg"
    ]
   },
   {
    "title": "Behind the scenes",
    "text": "The planner asks plain-English questions, then shows your freedom number, a growth chart and the two routes side by side. I also built an Excel version and a plain-English explanation of the formulas for the team.",
    "imgs": []
   }
  ]
 },
 "fintech-wallet-ui": {
  "intro": "A practice project: a mobile banking app screen built in React, to learn fintech interface patterns. It is a learning recreation, not a real product.",
  "steps": [
   {
    "title": "Home screen",
    "text": "A balance card with show and hide, quick transfer actions, a services grid, recent transactions and a bottom navigation bar.",
    "imgs": [
     "assets/img/projects/fintech-wallet-ui/01-home.jpg"
    ]
   },
   {
    "title": "Services and transactions",
    "text": "Scrolled view.",
    "imgs": [
     "assets/img/projects/fintech-wallet-ui/02-home-services.jpg"
    ]
   },
   {
    "title": "Profile",
    "text": "The account profile screen. Personal details are blurred.",
    "imgs": [
     "assets/img/projects/fintech-wallet-ui/03-profile.jpg"
    ]
   }
  ]
 },
 "tech-they-dont-explain": {
  "intro": "An explainer channel where every video is made with an AI production system I built: it writes the script, breaks it into 40 scenes, creates the image prompts and renders the animated scenes automatically. Below are the animation styles I produce.",
  "steps": [
   {
    "title": "Animated brand intro",
    "text": "A short animated logo intro for the channel.",
    "imgs": [
     "assets/img/projects/tech-they-dont-explain/01-brand-intro-animation.jpg"
    ]
   },
   {
    "title": "Logo reveal",
    "text": "The end of the intro: the logo reveal.",
    "imgs": [
     "assets/img/projects/tech-they-dont-explain/02-brand-intro-logo-reveal.jpg"
    ]
   },
   {
    "title": "Documentary style ('Data Noir')",
    "text": "Dark, cinematic, investigative scenes with grain and bokeh, for evening videos.",
    "imgs": [
     "assets/img/projects/tech-they-dont-explain/03-documentary-style-opening.jpg"
    ]
   },
   {
    "title": "Documentary data screen",
    "text": "On-screen data shown as part of the story.",
    "imgs": [
     "assets/img/projects/tech-they-dont-explain/04-documentary-style-data-screen.jpg"
    ]
   },
   {
    "title": "Doodle overlay with presenter",
    "text": "Animated hand-drawn illustrations pop in above the presenter as he explains.",
    "imgs": [
     "assets/img/projects/tech-they-dont-explain/05-doodle-overlay-with-presenter.jpg"
    ]
   },
   {
    "title": "Illustrated explainer scenes",
    "text": "Flat illustrated scenes that show each idea in the script.",
    "imgs": [
     "assets/img/projects/tech-they-dont-explain/06-illustrated-explainer-scene.jpg"
    ]
   },
   {
    "title": "Illustrated explainer scene",
    "text": "Another illustrated scene.",
    "imgs": [
     "assets/img/projects/tech-they-dont-explain/07-illustrated-explainer-scene.jpg"
    ]
   },
   {
    "title": "Illustrated explainer scene",
    "text": "Another illustrated scene.",
    "imgs": [
     "assets/img/projects/tech-they-dont-explain/08-illustrated-explainer-scene.jpg"
    ]
   },
   {
    "title": "Kinetic typography",
    "text": "Bold text that appears word by word as each word is spoken.",
    "imgs": [
     "assets/img/projects/tech-they-dont-explain/09-kinetic-text-scene.jpg"
    ]
   },
   {
    "title": "Motion graphics",
    "text": "Simple animated diagrams.",
    "imgs": [
     "assets/img/projects/tech-they-dont-explain/10-motion-graphic-scene.jpg"
    ]
   },
   {
    "title": "Whiteboard doodle style (VideoScribe look)",
    "text": "A white board with a realistic hand drawing everything, for morning videos. Thumbnails are generated in the same style.",
    "imgs": [
     "assets/img/projects/tech-they-dont-explain/11-thumbnail-whiteboard-doodle.jpg"
    ]
   },
   {
    "title": "Doodle thumbnail",
    "text": "A doodle-style thumbnail.",
    "imgs": [
     "assets/img/projects/tech-they-dont-explain/12-thumbnail-doodle.jpg"
    ]
   },
   {
    "title": "Documentary thumbnail",
    "text": "A documentary-style thumbnail.",
    "imgs": [
     "assets/img/projects/tech-they-dont-explain/13-thumbnail-documentary.jpg"
    ]
   },
   {
    "title": "Documentary thumbnail",
    "text": "Another documentary-style thumbnail.",
    "imgs": [
     "assets/img/projects/tech-they-dont-explain/14-thumbnail-documentary.jpg"
    ]
   }
  ]
 },
 "ai-website-tutorial-videos": {
  "intro": "Short tutorials showing a website being transformed with a single AI prompt: screen recording, voice-over and on-screen captions.",
  "steps": [
   {
    "title": "Screen-recorded walkthrough",
    "text": "The website builder, with the presenter in the corner.",
    "imgs": [
     "assets/img/projects/ai-website-tutorial-videos/01-tutorial-screen-recording.jpg"
    ]
   },
   {
    "title": "Captions",
    "text": "Word-by-word captions so it works on mute.",
    "imgs": [
     "assets/img/projects/ai-website-tutorial-videos/02-tutorial-captions-and-walkthrough.jpg"
    ]
   },
   {
    "title": "Presenter segments",
    "text": "Talking-to-camera sections between demos.",
    "imgs": [
     "assets/img/projects/ai-website-tutorial-videos/03-tutorial-presenter.jpg"
    ]
   },
   {
    "title": "Second tutorial",
    "text": "'Is this AI website builder really free?'",
    "imgs": [
     "assets/img/projects/ai-website-tutorial-videos/04-second-tutorial.jpg"
    ]
   }
  ]
 },
 "onda-pressure-football": {
  "intro": "A football content brand: an animated intro and a transfer-analysis slide deck that was generated by script rather than designed by hand.",
  "steps": [
   {
    "title": "Animated intro: the stadium",
    "text": "Cinematic animated intro: smoke over the pitch.",
    "imgs": [
     "assets/img/projects/onda-pressure-football/01-intro-animation-stadium.jpg"
    ]
   },
   {
    "title": "Animated intro: the ball",
    "text": "The ball flies at the camera.",
    "imgs": [
     "assets/img/projects/onda-pressure-football/02-intro-animation-ball.jpg"
    ]
   },
   {
    "title": "Logo reveal",
    "text": "The Onda Pressure logo.",
    "imgs": [
     "assets/img/projects/onda-pressure-football/03-intro-logo-reveal.jpg"
    ]
   },
   {
    "title": "Analysis deck, slide 1",
    "text": "A transfer-analysis deck generated by script, with custom tactical-pitch and player graphics.",
    "imgs": [
     "assets/img/projects/onda-pressure-football/04-carousel-slide-1.jpg"
    ]
   },
   {
    "title": "Slide 2",
    "text": "",
    "imgs": [
     "assets/img/projects/onda-pressure-football/05-carousel-slide-2.jpg"
    ]
   },
   {
    "title": "Slide 3",
    "text": "",
    "imgs": [
     "assets/img/projects/onda-pressure-football/06-carousel-slide-3.jpg"
    ]
   },
   {
    "title": "Slide 4",
    "text": "",
    "imgs": [
     "assets/img/projects/onda-pressure-football/07-carousel-slide-4.jpg"
    ]
   },
   {
    "title": "Slide 5",
    "text": "",
    "imgs": [
     "assets/img/projects/onda-pressure-football/08-carousel-slide-5.jpg"
    ]
   },
   {
    "title": "Video thumbnail",
    "text": "A thumbnail for the brand's videos.",
    "imgs": [
     "assets/img/projects/onda-pressure-football/09-thumbnail.jpg"
    ]
   }
  ]
 },
 "pheenyx-lead-tracker": {
  "intro": "The team's lead tracker. Screenshots aren't shown because it holds real client data behind a login. Here is what it does, step by step.",
  "steps": [
   {
    "title": "A lead fills in a form",
    "text": "Someone fills in a form on the website or in GoHighLevel (the CRM).",
    "imgs": []
   },
   {
    "title": "The lead arrives in the tracker instantly",
    "text": "The CRM sends the lead to the tracker the moment it's submitted. No one copies anything by hand.",
    "imgs": []
   },
   {
    "title": "Three things are created automatically",
    "text": "A contact, a card in the right pipeline stage, and a follow-up task with a due date for the right team member.",
    "imgs": []
   },
   {
    "title": "Dashboard",
    "text": "The team sees today's tasks, new leads and pipeline counts in one place.",
    "imgs": []
   },
   {
    "title": "Webinars page",
    "text": "Pulls in every webinar: who registered, who attended, first-timers, where they came from, and a map.",
    "imgs": []
   },
   {
    "title": "Calendly calls page",
    "text": "Every booked call, plus cancellations, reschedules, no-shows and the AI notetaker's summary. Updated daily.",
    "imgs": []
   },
   {
    "title": "Email campaigns page",
    "text": "Opens, clicks and replies for every CRM email campaign. Updated daily.",
    "imgs": []
   },
   {
    "title": "Pipelines, forms and contacts",
    "text": "Drag cards through stages, build new forms and change where leads go, all without a developer.",
    "imgs": []
   }
  ]
 },
 "hospital-inventory-powerbi": {
  "intro": "A Power BI report for hospital supply stock across 5 hospitals and 30 items. It shows what is running low and what is about to expire.",
  "steps": [
   {
    "title": "Page 1: Overview",
    "text": "Headline numbers: total stock value, items below the reorder level, items expiring soon, and open orders.",
    "imgs": []
   },
   {
    "title": "Page 2: Stock",
    "text": "Stock on hand against the target level for each hospital, a restock list ranked by urgency, and overstock by category.",
    "imgs": []
   },
   {
    "title": "Page 3: Expiry",
    "text": "What expires in the next 30, 60 and 90 days, by hospital and category, with an expiry calendar and a risk table.",
    "imgs": []
   },
   {
    "title": "Checked and documented",
    "text": "All 30 calculations were checked against the source spreadsheet and explained in a plain-English guide.",
    "imgs": []
   }
  ]
 },
 "underwriting-ai-skill-suite": {
  "intro": "AI tools that do the slow parts of analysing an apartment-building deal. The documents are confidential, so this shows the steps rather than screenshots.",
  "steps": [
   {
    "title": "Drop in the documents",
    "text": "The broker's offering memo, rent roll, 12-month income statement, tax bill and market report.",
    "imgs": []
   },
   {
    "title": "AI reads and extracts",
    "text": "Each tool pulls out the numbers: units and rents from the rent roll, income and expenses from the statement, tax values, and rent comparables from the market report.",
    "imgs": []
   },
   {
    "title": "It fills in the spreadsheet model",
    "text": "The figures go straight into the right cells of the underwriting model.",
    "imgs": []
   },
   {
    "title": "Analyst reviews",
    "text": "The analyst checks the result instead of typing it all in, so hours of data entry become minutes.",
    "imgs": []
   }
  ]
 },
 "ghl-email-reporting-automation": {
  "intro": "An automatic report on every email campaign sent from the CRM. It runs every day without anyone touching it.",
  "steps": [
   {
    "title": "Every day, automatically",
    "text": "A scheduled job wakes up each morning.",
    "imgs": []
   },
   {
    "title": "Pulls the email results",
    "text": "It fetches every campaign's sends, opens, clicks, replies and bounces from GoHighLevel.",
    "imgs": []
   },
   {
    "title": "Publishes the report",
    "text": "The results go to the team's tracker and a shared sheet, so anyone can see what's working.",
    "imgs": []
   }
  ]
 }
};
