/* Single source of truth for the homepage content that repeats per item.
   `scripts/build-home.js` renders it into static HTML for both languages
   (so crawlers and AI assistants read it without running JS), and
   `js/main.js` reads it again to fill the project modal. */
export const PORTFOLIO = {
  skills: [
    {
      id: 'backend',
      tags: ['Python', 'Django', 'Flask', 'FastAPI', 'Celery', 'REST APIs', 'ETL'],
    },
    {
      id: 'frontend',
      tags: ['JavaScript', 'React', 'TypeScript', 'Tailwind', 'HTML5', 'CSS3', 'Bootstrap', 'Pages CMS'],
    },
    {
      id: 'databases',
      tags: ['SQL Server', 'MySQL', 'Redis', 'MongoDB', 'SparkSQL'],
    },
    {
      id: 'analytics',
      tags: ['Power BI', 'Advanced Excel', 'Qlik Sense', 'SAS'],
    },
    {
      id: 'devops',
      tags: ['Azure', 'Docker', 'Git', 'Cloudflare Pages', 'Power Automate'],
    },
  ],

  experience: [
    {
      company: 'Mitsis Group',
      start: '2025-01',
      end: null,
      en: {
        date: 'Jan 2025 – Present',
        title: 'Business Analytics Assistant Manager',
        bullets: [
          'Lead development of Python-based enterprise applications for financial process automation',
          'Design and deploy Django/FastAPI web applications for cross-departmental workflow optimization',
          'Architect SQL databases and data pipelines supporting business intelligence initiatives',
        ],
      },
      el: {
        date: 'Ιαν 2025 – Σήμερα',
        title: 'Business Analytics Assistant Manager',
        bullets: [
          'Επικεφαλής ανάπτυξης εταιρικών εφαρμογών σε Python για αυτοματοποίηση οικονομικών διαδικασιών',
          'Σχεδιασμός και deploy εφαρμογών Django/FastAPI που βελτιώνουν ροές εργασίας μεταξύ τμημάτων',
          'Αρχιτεκτονική βάσεων SQL και data pipelines για τις ανάγκες business intelligence',
        ],
      },
    },
    {
      company: 'Mitsis Group',
      start: '2024-03',
      end: null,
      en: {
        date: 'Mar 2024 – Present',
        title: 'Project Manager (parallel role)',
        bullets: [
          "Lead the digital transformation project of the group's construction company",
          'Run in-depth process analysis and workflow redesign',
        ],
      },
      el: {
        date: 'Μάρ 2024 – Σήμερα',
        title: 'Project Manager (παράλληλος ρόλος)',
        bullets: [
          'Επικεφαλής του έργου ψηφιακού μετασχηματισμού της κατασκευαστικής εταιρείας του ομίλου',
          'Αναλυτική χαρτογράφηση διαδικασιών και επανασχεδιασμός ροών εργασίας',
        ],
      },
    },
    {
      company: 'Mitsis Group',
      start: '2023-08',
      end: '2025-01',
      en: {
        date: 'Aug 2023 – Jan 2025',
        title: 'Senior Business Analyst',
        bullets: [
          'Built custom enterprise web apps with Python, Django, Flask and JavaScript for finance automation',
          'Developed APIs and backend services that reduced manual workload by 40%',
          'Co-led the Azure Data Warehouse implementation, including SQL optimization',
        ],
      },
      el: {
        date: 'Αύγ 2023 – Ιαν 2025',
        title: 'Senior Business Analyst',
        bullets: [
          'Ανάπτυξη εταιρικών web εφαρμογών με Python, Django, Flask και JavaScript για αυτοματοποίηση οικονομικών',
          'APIs και backend υπηρεσίες που μείωσαν τη χειροκίνητη εργασία κατά 40%',
          'Συν-επικεφαλής στην υλοποίηση του Azure Data Warehouse, με βελτιστοποίηση SQL',
        ],
      },
    },
    {
      company: 'Mitsis Group',
      start: '2022-10',
      end: '2023-08',
      en: {
        date: 'Oct 2022 – Aug 2023',
        title: 'Business Analyst',
        bullets: [
          'Built Power BI dashboards and templates that cut report generation time by 80%',
          'Automated payroll and accounting tasks with Python and Power Automate',
        ],
      },
      el: {
        date: 'Οκτ 2022 – Αύγ 2023',
        title: 'Business Analyst',
        bullets: [
          'Dashboards και templates σε Power BI που μείωσαν τον χρόνο παραγωγής αναφορών κατά 80%',
          'Αυτοματοποίηση εργασιών μισθοδοσίας και λογιστηρίου με Python και Power Automate',
        ],
      },
    },
    {
      company: 'DayTrip4U / TripGiant Ltd.',
      start: '2019-03',
      end: '2021-03',
      en: {
        date: 'Mar 2019 – Mar 2021',
        title: 'Project Coordinator',
        bullets: [
          'Negotiated with suppliers worldwide, achieving a 15% cost reduction',
          'Ran competitive analysis with Price2Spy and Google Analytics',
          'Led market expansion plans and standardized operating procedures',
        ],
      },
      el: {
        date: 'Μάρ 2019 – Μάρ 2021',
        title: 'Project Coordinator',
        bullets: [
          'Διαπραγματεύσεις με προμηθευτές διεθνώς, με μείωση κόστους 15%',
          'Ανάλυση ανταγωνισμού με Price2Spy και Google Analytics',
          'Σχέδια επέκτασης αγοράς και τυποποίηση λειτουργικών διαδικασιών',
        ],
      },
    },
  ],

  projects: {
    konxa: {
      type: 'websites',
      url: 'https://konxa.gr/',
      repo: 'https://github.com/Lefyd24/EcoTourismWebsite_v2',
      repoPublic: false,
      image: 'https://s0.wp.com/mshots/v1/https://konxa.gr?w=1200',
      en: {
        title: 'Konxa Experiences',
        summary:
          'Eco and agrotourism website for an experience business in Halkidiki. A fast React site with a Git-backed CMS the client edits directly, deployed on Cloudflare Pages.',
        tags: ['React', 'Vite', 'TypeScript', 'Tailwind', 'Pages CMS', 'Cloudflare Pages'],
        description:
          'Client website for a nature and culture experience business in Afytos, Halkidiki. Editorial design, strong SEO, and a content workflow the client owns: experiences, events and articles are updated through Pages CMS, with no developer in the loop.',
        details: [
          'Editorial, brand-led design with motion that stays out of the way',
          'Pages CMS: the client publishes content without touching code',
          'SEO-first: static HTML per route and structured data for search and AI assistants',
          'Responsive, image-heavy layouts tuned for fast mobile loads',
          'GDPR cookie consent and automated deploys to Cloudflare Pages',
        ],
      },
      el: {
        title: 'Konxa Experiences',
        summary:
          'Ιστοσελίδα οικο- και αγροτουρισμού για επιχείρηση εμπειριών στη Χαλκιδική. Γρήγορο React site με CMS πάνω σε Git που ενημερώνει απευθείας ο πελάτης, σε Cloudflare Pages.',
        tags: ['React', 'Vite', 'TypeScript', 'Tailwind', 'Pages CMS', 'Cloudflare Pages'],
        description:
          'Ιστοσελίδα για επιχείρηση εμπειριών φύσης και πολιτισμού στην Άφυτο Χαλκιδικής. Editorial σχεδιασμός, δυνατό SEO και ροή περιεχομένου που ελέγχει ο ίδιος ο πελάτης: εμπειρίες, εκδηλώσεις και άρθρα ενημερώνονται μέσα από το Pages CMS, χωρίς developer.',
        details: [
          'Editorial σχεδιασμός με κίνηση που υπηρετεί το περιεχόμενο',
          'Pages CMS: δημοσίευση περιεχομένου χωρίς κώδικα',
          'SEO-first: στατικό HTML ανά σελίδα και structured data για μηχανές αναζήτησης και AI',
          'Responsive layouts με πολλές εικόνες, βελτιστοποιημένα για κινητό',
          'Συγκατάθεση cookies (GDPR) και αυτόματα deploys σε Cloudflare Pages',
        ],
      },
    },
    karaviotis: {
      type: 'websites',
      url: 'https://karaviotislaw.gr/',
      repo: 'https://github.com/Lefyd24/Karaviotis',
      repoPublic: false,
      image: 'https://s0.wp.com/mshots/v1/https://www.karaviotislaw.gr?w=1200',
      en: {
        title: 'George Karaviotis Law Firm',
        summary:
          'Bilingual (EN/EL) website for an EU-qualified law firm in Heraklion, Crete, covering corporate, M&A, real estate, immigration, environmental and labour law. Contact form runs on Cloudflare Functions.',
        tags: ['HTML/CSS', 'JavaScript', 'Cloudflare Pages', 'Bilingual', 'Responsive'],
        description:
          'Law firm website with a bilingual structure (EN/EL), clear practice-area pages for international and local clients, and a dependable contact flow backed by serverless functions.',
        details: [
          'Bilingual content structure (English / Greek)',
          'Responsive UI and accessibility-first choices',
          'Serverless contact form flow',
          'Deployed as a static site: fast, reliable, low maintenance',
        ],
      },
      el: {
        title: 'Δικηγορικό Γραφείο Γεώργιου Καραβιώτη',
        summary:
          'Δίγλωσση (EN/EL) ιστοσελίδα για δικηγορικό γραφείο στο Ηράκλειο Κρήτης: εταιρικό δίκαιο, M&A, ακίνητα, μετανάστευση, περιβαλλοντικό και εργατικό δίκαιο. Η φόρμα επικοινωνίας τρέχει σε Cloudflare Functions.',
        tags: ['HTML/CSS', 'JavaScript', 'Cloudflare Pages', 'Bilingual', 'Responsive'],
        description:
          'Ιστοσελίδα δικηγορικού γραφείου με δίγλωσση δομή (EN/EL), σαφείς σελίδες ανά τομέα δικαίου για πελάτες από Ελλάδα και εξωτερικό, και αξιόπιστη φόρμα επικοινωνίας μέσω serverless functions.',
        details: [
          'Δίγλωσση δομή περιεχομένου (Αγγλικά / Ελληνικά)',
          'Responsive UI με έμφαση στην προσβασιμότητα',
          'Φόρμα επικοινωνίας σε serverless functions',
          'Στατικό site: γρήγορο, αξιόπιστο, με ελάχιστη συντήρηση',
        ],
      },
    },
    noni: {
      type: 'websites',
      url: 'https://noni-rizopoulou.org/',
      repo: 'https://github.com/Lefyd24/Noni',
      repoPublic: false,
      image: '/public/projects/noni-rizopoulou/home.webp',
      en: {
        title: 'Noni Rizopoulou',
        summary:
          'Website for Noni Rizopoulou and her project The Meta Ethics Tabula, an interdisciplinary archive on technology, philosophy and ethics. Its five areas are books on a shelf, and the content is managed in Sanity.',
        tags: ['React', 'Vite', 'TypeScript', 'Sanity', 'Cloudflare Pages'],
        description:
          'Website for an academic and author at the University of Crete, designed around one idea: the project as a bookshelf. Each of the five areas is a book with its own colour, and the shelf is the way into the site. Entries, projects, courses and books are managed in a dedicated Sanity Studio.',
        details: [
          'Bookshelf navigation: one book and one colour per area, carried through every page',
          'Sanity Studio set up for entries, projects, courses and books',
          'Dark and light themes, with the reader’s choice remembered',
          'Static HTML per page, structured data and llms.txt for search and AI assistants',
          'Contact form on Cloudflare Functions; embedded videos load only when asked',
        ],
      },
      el: {
        title: 'Noni Rizopoulou',
        summary:
          'Ιστοσελίδα της Noni Rizopoulou για το έργο της The Meta Ethics Tabula, ένα διεπιστημονικό αρχείο για την τεχνολογία, τη φιλοσοφία και την ηθική. Οι πέντε ενότητες είναι βιβλία σε ένα ράφι και το περιεχόμενο ενημερώνεται μέσα από το Sanity.',
        tags: ['React', 'Vite', 'TypeScript', 'Sanity', 'Cloudflare Pages'],
        description:
          'Ιστοσελίδα ακαδημαϊκού και συγγραφέα στο Πανεπιστήμιο Κρήτης, σχεδιασμένη γύρω από μία ιδέα: το έργο ως βιβλιοθήκη. Κάθε μία από τις πέντε ενότητες είναι ένα βιβλίο με δικό του χρώμα, και το ράφι είναι η είσοδος στο site. Κείμενα, έργα, μαθήματα και βιβλία ενημερώνονται μέσα από ένα Sanity Studio φτιαγμένο για το έργο.',
        details: [
          'Πλοήγηση σαν ράφι: ένα βιβλίο και ένα χρώμα ανά ενότητα, σε όλες τις σελίδες',
          'Sanity Studio για κείμενα, έργα, μαθήματα και βιβλία',
          'Σκούρο και φωτεινό θέμα, με απομνημόνευση της επιλογής του αναγνώστη',
          'Στατικό HTML ανά σελίδα, structured data και llms.txt για μηχανές αναζήτησης και AI',
          'Φόρμα επικοινωνίας σε Cloudflare Functions· τα βίντεο φορτώνουν μόνο όταν το ζητήσει ο αναγνώστης',
        ],
      },
    },
    budget: {
      type: 'saas',
      repo: 'https://github.com/MitsisDevelopment/MitsisBudget',
      repoPublic: false,
      en: {
        title: 'Mitsis Budget',
        summary:
          'Budget planning and forecasting for a hotel group with 24 properties. Replaces spreadsheets with one system for procurement, revenue, payroll and other budgets, with approvals and embedded reporting.',
        tags: ['Django', 'Azure AD', 'Azure SQL (EDW)', 'Celery', 'Redis', 'Power BI'],
        description:
          'Group-wide budget management platform for Mitsis Hotels. Centralizes the budget domains (Material, Turnover, Payroll, Other Clients, OPEX, Quality Analytics) and integrates with the Enterprise Data Warehouse on Azure SQL. Uses Microsoft SSO and asynchronous tasks for heavy operations.',
        details: [
          'Budget domains: Material, Turnover, Payroll, Other Clients, OPEX, Quality Analytics',
          'Reads ERP, turnover and payroll history straight from the group’s data warehouse',
          'Approval flow per budget domain, with role-based access through Microsoft single sign-on',
          'Heavy jobs (budget initialization, backups, notifications) run in the background',
          'Power BI dashboards embedded next to the numbers they explain',
        ],
      },
      el: {
        title: 'Mitsis Budget',
        summary:
          'Σχεδιασμός και πρόβλεψη προϋπολογισμού για όμιλο 24 ξενοδοχείων. Αντικαθιστά τα spreadsheets με ένα σύστημα για προμήθειες, έσοδα, μισθοδοσία και λοιπά budgets, με εγκρίσεις και ενσωματωμένες αναφορές.',
        tags: ['Django', 'Azure AD', 'Azure SQL (EDW)', 'Celery', 'Redis', 'Power BI'],
        description:
          'Πλατφόρμα διαχείρισης προϋπολογισμού για όλο τον όμιλο Mitsis Hotels. Συγκεντρώνει τους τομείς του budget (Material, Turnover, Payroll, Other Clients, OPEX, Quality Analytics) και συνδέεται με το Enterprise Data Warehouse σε Azure SQL. Microsoft SSO και ασύγχρονες εργασίες για τις βαριές διεργασίες.',
        details: [
          'Τομείς budget: Material, Turnover, Payroll, Other Clients, OPEX, Quality Analytics',
          'Αντλεί ιστορικά στοιχεία ERP, πωλήσεων και μισθοδοσίας απευθείας από το data warehouse του ομίλου',
          'Ροή έγκρισης ανά τομέα budget, με δικαιώματα ανά ρόλο μέσω Microsoft single sign-on',
          'Οι βαριές εργασίες (αρχικοποίηση budget, backups, ειδοποιήσεις) τρέχουν στο παρασκήνιο',
          'Dashboards Power BI ενσωματωμένα δίπλα στα νούμερα που εξηγούν',
        ],
      },
    },
    cashflow: {
      type: 'saas',
      repo: 'https://github.com/MitsisDevelopment/CashflowApp',
      repoPublic: false,
      en: {
        title: 'Cash Flow Management',
        summary:
          'Group-wide cash flow planning. Accountants submit payment and revenue plans, finance and executive leadership approve in two stages, and Power BI handles the reporting.',
        tags: ['Flask', 'SQL Server', 'Pandas/NumPy', 'Bootstrap', 'Power BI'],
        description:
          'Cash flow planning and approval system that gives the group a single source of truth for its cash programs. Accountants upload ERP exports; the app validates and transforms them into standardized schedules. Includes controlled approvals, auditability, supplemental payments and reporting views.',
        details: [
          'Guided submission for payments, revenues and inter-company transactions',
          'ERP exports are validated and reshaped automatically with Pandas/NumPy',
          'Automatic checks on submission (partner codes, missing amounts) shorten the review',
          'Two-stage approval flow (accounting leadership → executive approval) with notifications',
          'Supplementary payments can be added after a program is finalized, with full history',
          'Summary statements, intragroup views and bank balances via embedded Power BI',
        ],
      },
      el: {
        title: 'Διαχείριση Ταμειακών Ροών',
        summary:
          'Προγραμματισμός ταμειακών ροών για όλο τον όμιλο. Οι λογιστές υποβάλλουν πλάνα πληρωμών και εσόδων, η οικονομική διεύθυνση και η διοίκηση εγκρίνουν σε δύο στάδια, και οι αναφορές βγαίνουν σε Power BI.',
        tags: ['Flask', 'SQL Server', 'Pandas/NumPy', 'Bootstrap', 'Power BI'],
        description:
          'Σύστημα προγραμματισμού και έγκρισης ταμειακών ροών που δίνει στον όμιλο ενιαία εικόνα για τα ταμειακά του προγράμματα. Οι λογιστές ανεβάζουν εξαγωγές από το ERP και η εφαρμογή τις ελέγχει και τις μετατρέπει σε τυποποιημένα χρονοδιαγράμματα. Περιλαμβάνει ελεγχόμενες εγκρίσεις, ιχνηλασιμότητα, συμπληρωματικές πληρωμές και αναφορές.',
        details: [
          'Καθοδηγούμενη υποβολή πληρωμών, εσόδων και ενδοομιλικών συναλλαγών',
          'Οι εξαγωγές του ERP ελέγχονται και μετασχηματίζονται αυτόματα με Pandas/NumPy',
          'Αυτόματοι έλεγχοι κατά την υποβολή (κωδικοί συναλλασσομένων, ελλιπή ποσά) μειώνουν τον χρόνο ελέγχου',
          'Έγκριση σε δύο στάδια (οικονομική διεύθυνση → διοίκηση) με ειδοποιήσεις',
          'Συμπληρωματικές πληρωμές και μετά την οριστικοποίηση, με πλήρες ιστορικό',
          'Συγκεντρωτικές καταστάσεις, ενδοομιλικές όψεις και υπόλοιπα τραπεζών σε ενσωματωμένο Power BI',
        ],
      },
    },
    attendance: {
      type: 'saas',
      repo: 'https://github.com/MitsisDevelopment/MitsisAttendance_v2',
      repoPublic: false,
      en: {
        title: 'Attendance & Shift Planning',
        summary:
          'Daily attendance and weekly shift planning for every hotel and company in the group. Managers review attendance in a staged approval flow that ends in payroll, and staff get a passwordless self-service portal.',
        tags: ['Django', 'Django Channels', 'Celery', 'Redis', 'Microsoft Entra ID', 'Tailwind'],
        description:
          'One platform for the group’s whole attendance cycle. Daily data is pulled from the time-and-attendance system, validated, reviewed by department managers, checked by accountants and sent to payroll, with tracked corrections afterwards. A scheduling module lets hotel departments plan the week’s shifts on a Gantt view and export them to PDF, and several managers can work on the same day at once with changes saved and synced live.',
        details: [
          'Staged workflow: extraction → validation → manager review → accountant check → payroll',
          'Hotels and group companies handled in parallel, each with its own review rules',
          'Real-time collaboration over WebSockets: autosave, live sync and who-is-online',
          'Weekly shift planning per department, with a Gantt view, validation rules and PDF export',
          'Passwordless employee portal: staff sign in with a one-time code sent by email',
          'Microsoft single sign-on and role-based access for managers, accountants and payroll',
          'Excel export, light and dark theme, fully Greek interface',
        ],
      },
      el: {
        title: 'Παρουσίες & Προγραμματισμός Βαρδιών',
        summary:
          'Ημερήσιες παρουσίες και εβδομαδιαίο πρόγραμμα βαρδιών για όλα τα ξενοδοχεία και τις εταιρείες του ομίλου. Οι υπεύθυνοι εγκρίνουν σε στάδια μέχρι τη μισθοδοσία και το προσωπικό έχει δικό του portal χωρίς κωδικό πρόσβασης.',
        tags: ['Django', 'Django Channels', 'Celery', 'Redis', 'Microsoft Entra ID', 'Tailwind'],
        description:
          'Μία πλατφόρμα για όλο τον κύκλο των παρουσιών του ομίλου. Τα ημερήσια δεδομένα αντλούνται από το σύστημα ωρομέτρησης, ελέγχονται, εγκρίνονται από τους υπεύθυνους τμημάτων, ελέγχονται από το λογιστήριο και αποστέλλονται στη μισθοδοσία, με καταγεγραμμένες διορθώσεις στη συνέχεια. Η ενότητα προγραμματισμού επιτρέπει στα τμήματα των ξενοδοχείων να οργανώνουν τις βάρδιες της εβδομάδας σε διάγραμμα Gantt και να τις εξάγουν σε PDF, ενώ περισσότεροι υπεύθυνοι μπορούν να δουλεύουν ταυτόχρονα στην ίδια ημέρα με αυτόματη αποθήκευση και συγχρονισμό.',
        details: [
          'Ροή σε στάδια: άντληση → έλεγχος → έγκριση υπευθύνου → έλεγχος λογιστηρίου → μισθοδοσία',
          'Ξενοδοχεία και εταιρείες του ομίλου παράλληλα, με τους δικούς τους κανόνες έγκρισης',
          'Συνεργασία σε πραγματικό χρόνο μέσω WebSockets: αυτόματη αποθήκευση, συγχρονισμός και ποιος είναι συνδεδεμένος',
          'Εβδομαδιαίο πρόγραμμα βαρδιών ανά τμήμα, με Gantt, κανόνες ελέγχου και εξαγωγή σε PDF',
          'Portal εργαζομένων χωρίς κωδικό: σύνδεση με κωδικό μίας χρήσης μέσω email',
          'Microsoft single sign-on και δικαιώματα ανά ρόλο για υπεύθυνους, λογιστήριο και μισθοδοσία',
          'Εξαγωγή σε Excel, φωτεινό και σκοτεινό θέμα, πλήρως ελληνικό περιβάλλον',
        ],
      },
    },
    proforma: {
      type: 'saas',
      repo: 'https://github.com/MitsisDevelopment/Proforma_v2',
      repoPublic: false,
      en: {
        title: 'Proforma Invoice Generator',
        summary:
          'Builds Excel proforma invoices from hotel reservation data. Users pick hotels and dates, the documents are generated in the background, and the app notifies them when ready.',
        tags: ['FastAPI', 'Azure AD', 'Async', 'Task queue', 'Caching', 'Excel'],
        description:
          'FastAPI app that generates detailed Excel proforma invoices from the reservation data of every hotel in the group. Uses Microsoft Azure AD authentication (cookie-based OAuth2) and asynchronous processing with a concurrency-limited task queue.',
        details: [
          'Cookie-based Azure AD OAuth2 authentication and session management',
          'Async processing with real-time task status and downloads',
          'Semaphore + thread-pool task queue to control concurrency and resource usage',
          'Query caching keeps repeat requests fast without stale data',
        ],
      },
      el: {
        title: 'Δημιουργία Προτιμολογίων',
        summary:
          'Δημιουργεί προτιμολόγια σε Excel από δεδομένα κρατήσεων. Ο χρήστης επιλέγει ξενοδοχεία και ημερομηνίες, τα έγγραφα παράγονται στο παρασκήνιο και η εφαρμογή ειδοποιεί όταν είναι έτοιμα.',
        tags: ['FastAPI', 'Azure AD', 'Async', 'Task queue', 'Caching', 'Excel'],
        description:
          'Εφαρμογή FastAPI που παράγει αναλυτικά προτιμολόγια σε Excel αντλώντας δεδομένα κρατήσεων από όλα τα ξενοδοχεία. Πιστοποίηση μέσω Microsoft Azure AD (OAuth2 με cookies) και ασύγχρονη επεξεργασία με ουρά εργασιών περιορισμένης ταυτόχρονης εκτέλεσης.',
        details: [
          'Πιστοποίηση Azure AD OAuth2 με cookies και διαχείριση session',
          'Ασύγχρονη επεξεργασία με κατάσταση εργασίας σε πραγματικό χρόνο και λήψη αρχείων',
          'Ουρά εργασιών με semaphore και thread pool για έλεγχο φόρτου',
          'Caching ερωτημάτων για γρήγορες επαναλαμβανόμενες αναζητήσεις χωρίς παλιά δεδομένα',
        ],
      },
    },
    trustyou: {
      type: 'saas',
      repo: 'https://github.com/MitsisDevelopment/TrustYouAPI',
      repoPublic: false,
      en: {
        title: 'Guest Review Analytics',
        summary:
          'Reporting tool on top of the TrustYou guest review API. Scores, sentiment and review text by hotel and period, with quality and department reports exported to Excel.',
        tags: ['Flask', 'TrustYou API', 'Pandas', 'openpyxl', 'Excel reporting'],
        description:
          'Internal analytics and reporting tool built on the TrustYou Analytics API. Produces quality reports across hotels and department/category-level negative review reports, exported to formatted Excel files.',
        details: [
          'Fetches hotel KPIs (score, performance, response rate) and review distributions by star rating',
          'Computes negative review counts and percentages and outputs a quality report in Excel',
          'Department and category reports of negative reviews, with key takeaways, in formatted Excel',
        ],
      },
      el: {
        title: 'Ανάλυση Κριτικών Επισκεπτών',
        summary:
          'Εργαλείο αναφορών πάνω στο API κριτικών της TrustYou. Βαθμολογίες, sentiment και κείμενα κριτικών ανά ξενοδοχείο και περίοδο, με αναφορές ποιότητας και τμημάτων σε Excel.',
        tags: ['Flask', 'TrustYou API', 'Pandas', 'openpyxl', 'Excel reporting'],
        description:
          'Εσωτερικό εργαλείο ανάλυσης και αναφορών πάνω στο TrustYou Analytics API. Παράγει αναφορές ποιότητας για όλα τα ξενοδοχεία και αναφορές αρνητικών κριτικών ανά τμήμα και κατηγορία, σε μορφοποιημένα αρχεία Excel.',
        details: [
          'Άντληση KPIs ανά ξενοδοχείο (βαθμολογία, απόδοση, ποσοστό απαντήσεων) και κατανομή κριτικών ανά αστέρια',
          'Υπολογισμός πλήθους και ποσοστού αρνητικών κριτικών σε αναφορά ποιότητας Excel',
          'Αναφορές αρνητικών κριτικών ανά τμήμα και κατηγορία, με βασικά συμπεράσματα, σε μορφοποιημένο Excel',
        ],
      },
    },
    homefinance: {
      type: 'opensource',
      repo: 'https://github.com/Lefyd24/HomeFinance',
      repoPublic: true,
      url: 'https://lefyd24.github.io/HomeFinance/',
      image: '/public/projects/homefinance/poster.webp',
      video: '/public/projects/homefinance/demo.mp4',
      en: {
        title: 'Home Finance',
        summary:
          'Self-hosted household budget app: accounts, budgets, debts, goals, bank sync, investments and an AI advisor. One Docker container, one SQLite file, no subscription.',
        tags: ['FastAPI', 'React', 'SQLite', 'Docker', 'PWA', 'Self-hosted'],
        description:
          'Open-source personal finance app built for a household and run on your own server. The data lives in a plain SQLite file you control, nothing phones home, and reports are deterministic math. The AI advisor looks up your real data and never does arithmetic itself.',
        details: [
          'Multi-user household with separate logins and invite-only registration',
          'Accounts, budgets, debts, goals, investments and bank sync in one place',
          'AI advisor grounded in your real data, with deterministic reports and calculators',
          'Single Docker image, one port, one folder to back up',
          'Installable PWA for phone and laptop, with CI and tagged releases',
        ],
      },
      el: {
        title: 'Home Finance',
        summary:
          'Self-hosted εφαρμογή οικογενειακού προϋπολογισμού: λογαριασμοί, budgets, χρέη, στόχοι, bank sync, επενδύσεις και AI σύμβουλος. Ένα Docker container, ένα αρχείο SQLite, χωρίς συνδρομή.',
        tags: ['FastAPI', 'React', 'SQLite', 'Docker', 'PWA', 'Self-hosted'],
        description:
          'Εφαρμογή προσωπικών οικονομικών ανοιχτού κώδικα για νοικοκυριά, που τρέχει στον δικό σας server. Τα δεδομένα μένουν σε ένα απλό αρχείο SQLite υπό τον έλεγχό σας, τίποτα δεν στέλνεται εκτός, και οι αναφορές βασίζονται σε ντετερμινιστικούς υπολογισμούς. Ο AI σύμβουλος διαβάζει τα πραγματικά σας δεδομένα και δεν κάνει ποτέ ο ίδιος αριθμητικές πράξεις.',
        details: [
          'Πολλοί χρήστες στο νοικοκυριό με ξεχωριστά logins και εγγραφή μόνο με πρόσκληση',
          'Λογαριασμοί, budgets, χρέη, στόχοι, επενδύσεις και bank sync σε ένα σημείο',
          'AI σύμβουλος βασισμένος στα πραγματικά σας δεδομένα, με ντετερμινιστικές αναφορές και υπολογιστές',
          'Ένα Docker image, μία θύρα, ένας φάκελος για backup',
          'PWA για κινητό και laptop, με CI και tagged releases',
        ],
      },
    },
    hconvrp: {
      type: 'research',
      repo: 'https://github.com/Lefyd24/HConVRP',
      repoPublic: true,
      publicationUrl: 'https://doi.org/10.26219/heal.aueb.360',
      en: {
        title: 'HConVRP Solver',
        summary:
          'MSc thesis: a solver and web app for the Consistent Vehicle Routing Problem with a heterogeneous fleet. Tabu Search with a Variable Neighbourhood Descent component, plus datasets and result visualization.',
        tags: ['Python', 'Flask', 'Optimization', 'Tabu Search', 'VND'],
        description:
          'Research project implementing a solution framework for the Consistent VRP with a heterogeneous fleet. Ships as a plain Python solver (CLI) and as a Flask web app for managing datasets, running the solver and inspecting solutions. A Variable Neighbourhood Descent explores moves such as ChangeVehicleChain, SwapVehicle, Relocation and 2-Opt.',
        details: [
          'CLI solver for running experiments on benchmark instances',
          'Web application for managing datasets, running the solver and visualizing results',
          'Hierarchical Tabu Search over a Variable Neighbourhood Descent',
          'Benchmark datasets included, ready to run',
          'Published thesis: Optimization techniques for HConVRP (doi.org/10.26219/heal.aueb.360)',
        ],
      },
      el: {
        title: 'HConVRP Solver',
        summary:
          'Διπλωματική MSc: solver και web εφαρμογή για το Consistent Vehicle Routing Problem με ετερογενή στόλο. Tabu Search με Variable Neighbourhood Descent, μαζί με datasets και οπτικοποίηση αποτελεσμάτων.',
        tags: ['Python', 'Flask', 'Optimization', 'Tabu Search', 'VND'],
        description:
          'Ερευνητικό έργο που υλοποιεί πλαίσιο επίλυσης για το Consistent VRP με ετερογενή στόλο. Διατίθεται ως solver σε Python (CLI) και ως web εφαρμογή Flask για διαχείριση datasets, εκτέλεση του solver και εξέταση λύσεων. Ένας Variable Neighbourhood Descent εξερευνά κινήσεις όπως ChangeVehicleChain, SwapVehicle, Relocation και 2-Opt.',
        details: [
          'CLI solver για πειράματα σε benchmark instances',
          'Web εφαρμογή για διαχείριση datasets, εκτέλεση του solver και οπτικοποίηση',
          'Ιεραρχικό Tabu Search πάνω σε Variable Neighbourhood Descent',
          'Περιλαμβάνονται benchmark datasets, έτοιμα για εκτέλεση',
          'Δημοσιευμένη διπλωματική: Optimization techniques for HConVRP (doi.org/10.26219/heal.aueb.360)',
        ],
      },
    },
    forest_fire_smoke_detection: {
      type: 'research',
      repo: 'https://github.com/Lefyd24/Forest-Fire-Smoke-Detection',
      repoPublic: true,
      url: 'https://forestfiresmokedetection.streamlit.app/',
      /* Large animated GIF: shown only inside the modal, never on the card. */
      image: 'https://media.githubusercontent.com/media/Lefyd24/Forest-Fire-Smoke-Detection/main/preview_predictions/processed_video.gif',
      en: {
        title: 'Forest Fire & Smoke Detection',
        summary:
          'MSc project comparing YOLOv8 and YOLOv7 for forest fire and smoke detection under identical training settings. Streamlit app, model weights and inference-time benchmarks on 2,750 test images.',
        tags: ['Python', 'YOLOv8', 'YOLOv7', 'Streamlit', 'Computer Vision'],
        description:
          'Two object detection models (YOLOv8 and YOLOv7) trained with the same dataset, epochs and compute, packaged as a Streamlit app for interactive image and video inference, with the full report and notebooks.',
        details: [
          'Trained on Fire Image Dataset V2 (Roboflow) on Google Colab (T4 GPU)',
          'Model weights included for YOLOv8 and YOLOv7',
          'Streamlit app for interactive image and video inference',
          'Inference-time benchmarking scripts and plots (2,750 test images)',
          'Report PDF and notebooks for training and inference',
        ],
      },
      el: {
        title: 'Ανίχνευση Πυρκαγιάς & Καπνού',
        summary:
          'Εργασία MSc που συγκρίνει YOLOv8 και YOLOv7 στην ανίχνευση δασικής πυρκαγιάς και καπνού με ίδιες συνθήκες εκπαίδευσης. Εφαρμογή Streamlit, βάρη μοντέλων και μετρήσεις χρόνου inference σε 2.750 εικόνες.',
        tags: ['Python', 'YOLOv8', 'YOLOv7', 'Streamlit', 'Computer Vision'],
        description:
          'Δύο μοντέλα ανίχνευσης αντικειμένων (YOLOv8 και YOLOv7) εκπαιδευμένα με το ίδιο dataset, epochs και υπολογιστικούς πόρους, σε εφαρμογή Streamlit για inference σε εικόνες και βίντεο, μαζί με την πλήρη αναφορά και τα notebooks.',
        details: [
          'Εκπαίδευση στο Fire Image Dataset V2 (Roboflow) σε Google Colab (T4 GPU)',
          'Περιλαμβάνονται τα βάρη για YOLOv8 και YOLOv7',
          'Εφαρμογή Streamlit για inference σε εικόνες και βίντεο',
          'Scripts και γραφήματα μέτρησης χρόνου inference (2.750 εικόνες)',
          'Αναφορά σε PDF και notebooks εκπαίδευσης και inference',
        ],
      },
    },
  },
}
