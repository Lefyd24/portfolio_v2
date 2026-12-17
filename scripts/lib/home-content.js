/* Homepage copy, per language. Per-item content (projects, roles, skills)
   lives in js/data/portfolio.js. */

export const HOME = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    ogLocaleAlt: 'el_GR',
    path: '/',
    altPath: '/el/',
    title: 'Lefteris Fthenos | Full Stack Developer & Power BI Consultant',
    description:
      'Full stack developer and Power BI consultant in Heraklion, Crete. I build Django and FastAPI business platforms, analytics dashboards and bilingual websites.',
    ogImageAlt: 'Lefteris Fthenos, full stack developer and Power BI consultant',
    skip: 'Skip to content',
    rssTitle: 'Lefteris Fthenos · Feed',

    hero: {
      eyebrow: 'Full Stack Development · SaaS · Data Analytics · Tailored Websites',
      name: 'Lefteris Fthenos',
      lead:
        'I lead business analytics and build enterprise software for a multi-property hospitality group. I ship internal SaaS platforms (Power Automate, Power Apps, Django, FastAPI), analytics dashboards with Power BI and SQL, and client websites with clean, bilingual UX.',
      availability: 'Available for client websites, data analytics, and SaaS projects worldwide.',
      ctaPrimary: 'View work',
      ctaSecondary: 'Get in touch',
      cards: [
        ['Enterprise SaaS', 'Finance & operations', 'Budget, cash flow, attendance, approvals, audit trails'],
        ['Analytics & BI', 'Data-driven decisions', 'Power BI, SQL, ETL, Azure Data Warehouse'],
        ['Client websites', 'Bilingual & responsive', 'Modern UX, accessibility, serverless contact flows'],
      ],
      scroll: 'Scroll to learn more about me',
    },

    about: {
      title: 'About',
      paragraphs: [
        'I studied Accounting & Finance and then Business Analytics at the Athens University of Economics and Business (AUEB), where I finished my MSc second in my class with a GPA of 9.01/10. The finance background is why my software starts from the process: who approves what, which numbers have to reconcile, and where the spreadsheet breaks.',
        'Since 2022 I have worked at Mitsis Group, moving from Business Analyst to Business Analytics Assistant Manager. I lead the group’s internal software (budgeting, cash flow, attendance and invoicing platforms used across its hotels) and the Power BI reporting built on top of it. Alongside that, I build websites for businesses in Greece.',
      ],
      servicesTitle: 'What I do',
      services: [
        {
          title: 'Internal platforms',
          text: 'Django, Flask and FastAPI apps with single sign-on, role-based approvals, audit trails, Excel exports and embedded reports.',
          href: '#work-platforms',
          linkLabel: 'See platforms',
        },
        {
          title: 'Analytics & BI',
          text: 'SQL models, Power BI dashboards and ETL pipelines that replace manual, spreadsheet-based reporting.',
          href: '#experience',
          linkLabel: 'See where',
        },
        {
          title: 'Websites',
          text: 'Fast, bilingual, search-ready websites that the client can update without calling a developer.',
          href: '#work-websites',
          linkLabel: 'See websites',
        },
      ],
      factsTitle: 'Facts',
      facts: [
        ['Education', 'MSc Business Analytics, AUEB (GPA 9.01/10, 2nd in class) · BSc Accounting & Finance, AUEB'],
        ['Track record', '6 enterprise apps shipped · 5+ years writing code'],
        ['Languages', 'Greek (native) · English (C2)'],
        ['Publication', { text: 'Optimization techniques for HConVRP', href: 'https://doi.org/10.26219/heal.aueb.360' }],
      ],
    },

    work: {
      title: 'Work',
      intro:
        'Production software for a hotel group, websites for real clients, an open-source app and two research projects from my MSc.',
      groups: {
        websites: { id: 'work-websites', title: 'Client websites' },
        saas: {
          id: 'work-platforms',
          title: 'SaaS & internal apps',
          note: 'Private repositories. Open an entry for the architecture and the workflow it replaced.',
        },
        opensource: { id: 'work-opensource', title: 'Open source' },
        research: { id: 'work-research', title: 'Research' },
      },
      details: 'Details',
      openDetails: (title) => `Open details for ${title}`,
      live: 'Live',
      repo: 'Repo',
      publication: 'Publication',
      watchDemo: 'Watch the demo',
      screenshotAlt: (title) => `Homepage of ${title}`,
      posterAlt: (title) => `${title} dashboard`,
    },

    experience: {
      title: 'Experience',
      intro: 'Building software and analytics inside a hotel group since 2022, after two years in travel tech operations.',
      present: 'Present',
      current: 'Current',
      roles: (n) => `${n} roles`,
      duration: (y, m) => [y && `${y} yr${y > 1 ? 's' : ''}`, m && `${m} mo${m > 1 ? 's' : ''}`].filter(Boolean).join(' ') || '1 mo',
    },

    skills: {
      title: 'Skills',
      intro: 'The tools I use in production, grouped by where they sit in the stack.',
      items: (n) => `${n} items`,
      groups: {
        backend: 'Backend',
        analytics: 'Analytics & BI',
        databases: 'Databases',
        frontend: 'Frontend',
        devops: 'Cloud & tooling',
      },
    },

    writing: {
      title: 'Feed',
      text: 'Essays and notes on AI, automation and software in Greek hospitality.',
      all: 'All posts',
      rss: 'RSS',
      latestLabel: 'Latest',
    },

    contact: {
      title: 'Have a project or a role in mind?',
      text: 'Email is the fastest way to reach me. I usually reply within a day.',
      email: 'contact@fthenos.work',
      emailNote: 'Best for project inquiries. I usually reply within a day.',
      available: 'Available',
      openTitle: 'Open for new projects',
      openText: 'Freelance & collaboration, worldwide.',
      basedLabel: 'Based in',
      basedValue: 'Greece · GMT+2',
    },

    footer: {
      rights: 'All rights reserved',
      top: 'Back to top',
    },

    modal: {
      close: 'Close',
      highlights: 'Highlights',
      tech: 'Tech',
      types: { saas: 'Internal platform', websites: 'Client website', opensource: 'Open source', research: 'Research' },
    },
  },

  el: {
    htmlLang: 'el',
    ogLocale: 'el_GR',
    ogLocaleAlt: 'en_US',
    path: '/el/',
    altPath: '/',
    title: 'Λευτέρης Φθενός | Full Stack Developer & Σύμβουλος Power BI',
    description:
      'Full stack developer και σύμβουλος Power BI στο Ηράκλειο Κρήτης. Φτιάχνω επιχειρηματικές πλατφόρμες σε Django και FastAPI, dashboards και δίγλωσσες ιστοσελίδες.',
    ogImageAlt: 'Λευτέρης Φθενός, full stack developer και σύμβουλος Power BI',
    skip: 'Μετάβαση στο περιεχόμενο',
    rssTitle: 'Λευτέρης Φθενός · Ροή',

    hero: {
      eyebrow: 'Full Stack Development · SaaS · Data Analytics · Tailored Websites',
      name: 'Λευτέρης Φθενός',
      lead:
        'Αναπτύσσω enterprise-grade software και ηγούμαι του Business Analytics σε multi-property hospitality group. Εξειδικεύομαι στη δημιουργία SaaS platforms (Django, FastAPI, Power Automate) για αυτοματοποίηση επιχειρηματικών διαδικασιών, analytics dashboards με Power BI και SQL, και custom client websites με clean, αξιόπιστο UX.',
      availability: 'Ανοιχτός σε client custom websites, data analytics και SaaS projects.',
      ctaPrimary: 'Έργα',
      ctaSecondary: 'Επικοινωνία',
      cards: [
        ['Enterprise SaaS', 'Οικονομικά & λειτουργίες', 'Προϋπολογισμός, ταμειακές ροές, παρουσίες, εγκρίσεις, ίχνη ελέγχου'],
        ['Data Analytics & BI', 'Data-driven αποφάσεις', 'Power BI, SQL, ETL, Azure Data Warehouse'],
        ['Ιστοτόποι πελατών', 'Δίγλωσσοι & responsive', 'Σύγχρονο UX, προσβασιμότητα, serverless contact flows'],
      ],
      scroll: 'Κάντε κύλιση για να μάθετε περισσότερα',
    },

    about: {
      title: 'Σχετικά',
      paragraphs: [
        'Σπούδασα Λογιστική & Χρηματοοικονομική και στη συνέχεια Business Analytics στο Οικονομικό Πανεπιστήμιο Αθηνών (ΟΠΑ), όπου αποφοίτησα από το MSc 2ος στη σειρά μου με μέσο όρο 9,01/10. Λόγω του οικονομικού μου υποβάθρου, το λογισμικό που φτιάχνω ξεκινά από τη διαδικασία: ποιος εγκρίνει τι, ποια νούμερα πρέπει να συμφωνούν και πού «σπάει» το spreadsheet.',
        'Από το 2022 εργάζομαι στον όμιλο Mitsis, όπου ξεκίνησα ως Business Analyst και σήμερα είμαι Business Analytics Assistant Manager. Είμαι υπεύθυνος για το εσωτερικό λογισμικό του ομίλου (πλατφόρμες προϋπολογισμού, ταμειακών ροών, παρουσιών και τιμολόγησης που χρησιμοποιούνται σε όλα τα ξενοδοχεία) και για τις αναφορές Power BI που βασίζονται σε αυτό. Παράλληλα φτιάχνω ιστοσελίδες για επιχειρήσεις στην Ελλάδα.',
      ],
      servicesTitle: 'Τι κάνω',
      services: [
        {
          title: 'Εσωτερικές πλατφόρμες',
          text: 'Εφαρμογές Django, Flask και FastAPI με single sign-on, εγκρίσεις ανά ρόλο, ιστορικό ενεργειών, εξαγωγές σε Excel και ενσωματωμένες αναφορές.',
          href: '#work-platforms',
          linkLabel: 'Δείτε πλατφόρμες',
        },
        {
          title: 'Analytics & BI',
          text: 'Μοντέλα SQL, dashboards σε Power BI και ETL που αντικαθιστούν τις χειροκίνητες αναφορές σε spreadsheets.',
          href: '#experience',
          linkLabel: 'Δείτε πού',
        },
        {
          title: 'Ιστοσελίδες',
          text: 'Γρήγορες, δίγλωσσες ιστοσελίδες, έτοιμες για τις μηχανές αναζήτησης, που ο πελάτης ενημερώνει χωρίς developer.',
          href: '#work-websites',
          linkLabel: 'Δείτε ιστοσελίδες',
        },
      ],
      factsTitle: 'Στοιχεία',
      facts: [
        ['Σπουδές', 'MSc Business Analytics, ΟΠΑ (βαθμός 9,01/10, 2ος στη σειρά) · Πτυχίο Λογιστικής & Χρηματοοικονομικής, ΟΠΑ'],
        ['Πορεία', '6 εταιρικές εφαρμογές σε παραγωγή · 5+ χρόνια προγραμματισμού'],
        ['Γλώσσες', 'Ελληνικά (μητρική) · Αγγλικά (C2)'],
        ['Δημοσίευση', { text: 'Optimization techniques for HConVRP', href: 'https://doi.org/10.26219/heal.aueb.360' }],
      ],
    },

    work: {
      title: 'Έργα',
      intro:
        'Λογισμικό σε παραγωγή για όμιλο ξενοδοχείων, ιστοσελίδες για πραγματικούς πελάτες, μια εφαρμογή ανοιχτού κώδικα και δύο ερευνητικά έργα από το MSc.',
      groups: {
        websites: { id: 'work-websites', title: 'Ιστοσελίδες πελατών' },
        saas: {
          id: 'work-platforms',
          title: 'SaaS & εσωτερικές εφαρμογές',
          note: 'Ιδιωτικά repositories. Ανοίξτε ένα έργο για την αρχιτεκτονική και τη διαδικασία που αντικατέστησε.',
        },
        opensource: { id: 'work-opensource', title: 'Ανοιχτός κώδικας' },
        research: { id: 'work-research', title: 'Έρευνα' },
      },
      details: 'Λεπτομέρειες',
      openDetails: (title) => `Λεπτομέρειες για ${title}`,
      live: 'Online',
      repo: 'Repo',
      publication: 'Δημοσίευση',
      watchDemo: 'Δείτε το demo',
      screenshotAlt: (title) => `Αρχική σελίδα του ${title}`,
      posterAlt: (title) => `Dashboard του ${title}`,
    },

    experience: {
      title: 'Εμπειρία',
      intro: 'Λογισμικό και analytics μέσα σε όμιλο ξενοδοχείων από το 2022, μετά από δύο χρόνια σε travel tech.',
      present: 'Σήμερα',
      current: 'Τρέχων',
      roles: (n) => `${n} ρόλοι`,
      duration: (y, m) => [y && `${y} ${y > 1 ? 'έτη' : 'έτος'}`, m && `${m} ${m > 1 ? 'μήνες' : 'μήνας'}`].filter(Boolean).join(' ') || '1 μήνας',
    },

    skills: {
      title: 'Δεξιότητες',
      intro: 'Τα εργαλεία που χρησιμοποιώ σε παραγωγή, ανά επίπεδο του stack.',
      items: (n) => `${n} στοιχεία`,
      groups: {
        backend: 'Backend',
        analytics: 'Analytics & BI',
        databases: 'Βάσεις δεδομένων',
        frontend: 'Frontend',
        devops: 'Cloud & εργαλεία',
      },
    },

    writing: {
      title: 'Ροή',
      text: 'Κείμενα και σημειώσεις για την τεχνητή νοημοσύνη, τον αυτοματισμό και το λογισμικό στον ελληνικό τουρισμό.',
      all: 'Όλες οι δημοσιεύσεις',
      rss: 'RSS',
      latestLabel: 'Τελευταίο άρθρο',
    },

    contact: {
      title: 'Έχετε ένα έργο ή μια θέση στο μυαλό σας;',
      text: 'Το email είναι ο πιο γρήγορος τρόπος. Συνήθως απαντώ μέσα σε μία μέρα.',
      email: 'contact@fthenos.work',
      emailNote: 'Ιδανικό για συνεργασίες. Απαντώ συνήθως εντός μίας ημέρας.',
      available: 'Διαθέσιμος',
      openTitle: 'Ανοιχτός για νέα projects',
      openText: 'Freelance & συνεργασίες, παγκοσμίως.',
      basedLabel: 'Έδρα',
      basedValue: 'Ελλάδα · GMT+2',
    },

    footer: {
      rights: 'Με επιφύλαξη παντός δικαιώματος',
      top: 'Επιστροφή στην αρχή',
    },

    modal: {
      close: 'Κλείσιμο',
      highlights: 'Σημεία',
      tech: 'Τεχνολογίες',
      types: { saas: 'Εσωτερική πλατφόρμα', websites: 'Ιστοσελίδα πελάτη', opensource: 'Ανοιχτός κώδικας', research: 'Έρευνα' },
    },
  },
}
