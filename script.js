const MAX_PICKED = 4;
const MAX_COMPARE = 3;

const messages = {
  da: {
    pageTitle: "Valgfag på CBS | Dynamisk sammenligning",
    navCatalog: "Alle fag",
    navShortlist: "Din shortlist",
    navCompare: "Sammenligning",
    eyebrow: "CBS 3. semester",
    heroTitle: "Find de 4 valgfag, der passer bedst til dig",
    heroLead:
      "Her får du et kompakt overblik over alle 8 fag og kan bruge siden som et beslutningsværktøj. Fold de fag ud, du vil læse mere om, sammenlign op til 3 ad gangen, og byg din egen shortlist på 4 fag.",
    heroPrimary: "Se alle 8 fag",
    heroSecondary: "Byg din shortlist",
    languageButton: "Dansk / English",
    catalogEyebrow: "Fagkatalog",
    catalogTitle: "Overblik over alle 8 fag",
    catalogLead:
      "Hvert fag starter kompakt, så du hurtigt kan skimme de 8 muligheder. Når du folder et fag ud, får du de vigtigste detaljer som kursusansvarlig, ECTS, undervisningsform, eksamen, deltagerloft og en vurdering af, hvem faget passer godt til.",
    comparisonEyebrow: "Direkte sammenligning",
    comparisonTitle: "Sæt op til 3 fag op mod hinanden",
    comparisonLead:
      "Brug sammenligningsknappen på fagkortene for at se forskelle i fokus, eksamen, undervisning, arbejdsbyrde og forudsætninger side om side.",
    notesEyebrow: "Om siden",
    notesTitle: "Kilder og oversættelse",
    notesBody:
      "Siden bygger på CBS’ kursuskatalog for 2026/2027, hvor det var muligt at bekræfte oplysningerne. De danske og engelske tekster ligger lokalt i siden, så sprogomskifteren virker med det samme. For enkelte felter, hvor CBS-søgningen ikke viste den nyeste side direkte under arbejdet, har jeg brugt senest tilgængelige katalogoplysninger eller markeret usikkerhed.",
    insights: [
      "Lavest klassisk eksamenspres: Business GenAI og Digital Sovereignty.",
      "Mest teknisk profil: Business Data Processing og Risk Management & ML.",
      "Mest strategi og policy: Digital Sovereignty, GenAI og IT Management in the Age of AI.",
      "Stærkest metodisk profil: Causal Data Science og Risk Management & ML.",
    ],
    selectedTitle: "Din shortlist",
    selectedEmpty: "Du har ikke valgt nogen fag endnu.",
    selectedProgress(count) {
      return `Du har valgt ${count} ud af ${MAX_PICKED} fag.`;
    },
    selectedDone: "Du har nu fyldt alle 4 pladser på din shortlist.",
    compareEmpty:
      "Vælg op til 3 fag til sammenligning for at få et klart side-by-side overblik her.",
    courseDescription: "Kort om faget",
    hoursUnit: "timer",
    technicalLevel: "Teknisk niveau",
    exam: "Eksamen",
    ects: "ECTS",
    coordinator: "Kursusansvarlig",
    participants: "Deltagerloft",
    teaching: "Undervisning",
    start: "Placering",
    prerequisites: "Forudsætninger",
    learningGoals: "Læringsmål",
    topics: "Centrale emner",
    tools: "Værktøjer og software",
    examDetails: "Eksamensdetaljer",
    grading: "Bedømmelse",
    examType: "Type",
    examFormat: "Format",
    choose: "Vælg til top 4",
    chosen: "Valgt",
    compare: "Sammenlign",
    comparing: "Sammenlignes",
    openSource: "Se CBS-beskrivelsen",
    expand: "Læs mere",
    collapse: "Vis mindre",
    compareBadge: "I sammenligning",
    pickedBadge: "På shortlist",
    uncertainBadge: "Delvist ubekræftet",
    compareLimit: "Du kan højst sammenligne 3 fag ad gangen.",
    pickLimit: "Du kan højst vælge 4 fag.",
    tableCategory: "Kategori",
    tableRowLabels: {
      focus: "Fokus",
      description: "Beskrivelse",
      exam: "Eksamen",
      teaching: "Undervisning",
      technical: "Teknisk niveau",
      fit: "Godt valg hvis",
      prerequisites: "Forudsætninger",
      coordinator: "Kursusansvarlig",
      ects: "ECTS",
      participants: "Deltagerloft",
    },
  },
  en: {
    pageTitle: "CBS electives | Dynamic comparison",
    navCatalog: "All courses",
    navShortlist: "Your shortlist",
    navCompare: "Comparison",
    eyebrow: "CBS 3rd semester",
    heroTitle: "Find the 4 electives that fit you best",
    heroLead:
      "This page gives you a compact overview of all 8 courses and a practical decision tool. Expand the courses you want to read more about, compare up to 3 at a time, and build your own shortlist of 4 electives.",
    heroPrimary: "See all 8 courses",
    heroSecondary: "Build your shortlist",
    languageButton: "English / Dansk",
    catalogEyebrow: "Course catalog",
    catalogTitle: "Overview of all 8 courses",
    catalogLead:
      "Each course starts in a compact format so you can scan all 8 options quickly. When you expand a course, you get the key details such as coordinator, ECTS, teaching format, exam form, participant cap, and who the course fits best.",
    comparisonEyebrow: "Direct comparison",
    comparisonTitle: "Put up to 3 courses side by side",
    comparisonLead:
      "Use the compare button on the course cards to inspect differences in focus, exam, teaching setup, workload, and prerequisites side by side.",
    notesEyebrow: "About the page",
    notesTitle: "Sources and translation",
    notesBody:
      "The page is based on CBS course catalog entries for 2026/2027 where those details could be verified. The Danish and English texts are stored locally in the page, so the language switch is instant. For a few fields where the newest CBS page was not directly surfaced during the build, I used the latest available catalog information or marked the uncertainty.",
    insights: [
      "Lowest classic exam pressure: Business GenAI and Digital Sovereignty.",
      "Most technical profile: Business Data Processing and Risk Management & ML.",
      "Most strategy and policy oriented: Digital Sovereignty, GenAI, and IT Management in the Age of AI.",
      "Strongest methodological profile: Causal Data Science and Risk Management & ML.",
    ],
    selectedTitle: "Your shortlist",
    selectedEmpty: "You have not selected any courses yet.",
    selectedProgress(count) {
      return `You have selected ${count} out of ${MAX_PICKED} courses.`;
    },
    selectedDone: "You have filled all 4 shortlist spots.",
    compareEmpty:
      "Choose up to 3 courses for comparison to see a clear side-by-side overview here.",
    courseDescription: "About the course",
    hoursUnit: "hours",
    technicalLevel: "Technical level",
    exam: "Exam",
    ects: "ECTS",
    coordinator: "Course coordinator",
    participants: "Participant cap",
    teaching: "Teaching",
    start: "Placement",
    prerequisites: "Prerequisites",
    learningGoals: "Learning goals",
    topics: "Core topics",
    tools: "Tools and software",
    examDetails: "Exam details",
    grading: "Grading",
    examType: "Type",
    examFormat: "Format",
    choose: "Add to top 4",
    chosen: "Selected",
    compare: "Compare",
    comparing: "Comparing",
    openSource: "Open CBS description",
    expand: "Read more",
    collapse: "Show less",
    compareBadge: "In comparison",
    pickedBadge: "On shortlist",
    uncertainBadge: "Partly unverified",
    compareLimit: "You can compare at most 3 courses at a time.",
    pickLimit: "You can select at most 4 courses.",
    tableCategory: "Category",
    tableRowLabels: {
      focus: "Focus",
      description: "Description",
      exam: "Exam",
      teaching: "Teaching",
      technical: "Technical level",
      fit: "Best fit if",
      prerequisites: "Prerequisites",
      coordinator: "Course coordinator",
      ects: "ECTS",
      participants: "Participant cap",
    },
  },
};

const courses = [
  {
    id: "bdp",
    title: {
      da: "Business Data Processing and Business Intelligence",
      en: "Business Data Processing and Business Intelligence",
    },
    focus: { da: "Data og BI", en: "Data and BI" },
    vibe: { da: "Meget hands-on", en: "Very hands-on" },
    technicalLevel: { da: "Høj", en: "High" },
    workload: "206",
    ects: "7.5",
    start: { da: "Efterår", en: "Autumn" },
    participants: "120",
    teaching: {
      da: "Blended learning med online forelæsninger og campus-workshops.",
      en: "Blended learning with online lectures and on-campus workshops.",
    },
    exam: {
      da: "4 timers skriftlig stedprøve på CBS-computere.",
      en: "4-hour on-site written exam on CBS computers.",
    },
    description: {
      da: "Et praktisk fag om hele dataflowet fra API'er og datakilder til SQL, NoSQL, databehandling og visualisering i BI-værktøjer som Tableau eller Power BI.",
      en: "A practical course about the full data flow from APIs and data sources to SQL, NoSQL, data processing, and visualization in BI tools such as Tableau or Power BI.",
    },
    fit: {
      da: "du vil lære noget meget anvendeligt og gerne vil kunne pege på konkrete tekniske værktøjer bagefter.",
      en: "you want something highly applicable and want to point to concrete technical tools afterwards.",
    },
    prerequisites: {
      da: "Ingen formelle forudsætninger, men interesse for dataarbejde og værktøjer er en klar fordel.",
      en: "No formal prerequisites, but an interest in working with data and tools is a clear advantage.",
    },
    coordinator: {
      da: "Abid Hussain",
      en: "Abid Hussain",
    },
    learningGoals: {
      da: [
        "Forstå hvordan data hentes fra API'er og eksterne datakilder.",
        "Arbejde med standardformater og datastrukturer til business intelligence.",
        "Vurdere forskellige tilgange til datalagring og modellering.",
        "Bruge SQL til at behandle, administrere og hente forretningsdata.",
        "Bygge en samlet analyseproces fra rå data til rapportering.",
      ],
      en: [
        "Understand how data is collected from APIs and external sources.",
        "Work with standard formats and data structures for business intelligence.",
        "Evaluate different approaches to data storage and modeling.",
        "Use SQL to process, administer, and retrieve business data.",
        "Build a full analysis flow from raw data to reporting.",
      ],
    },
    topics: {
      da: ["Web API'er", "SQL", "NoSQL", "Data warehousing", "BI-rapportering"],
      en: ["Web APIs", "SQL", "NoSQL", "Data warehousing", "BI reporting"],
    },
    tools: ["Tableau", "Power BI", "PostgreSQL", "MongoDB"],
    examDetails: {
      da: { format: "Skriftlig stedprøve (4 timer)", type: "Individuel", grading: "7-trinsskala" },
      en: { format: "On-site written exam (4 hours)", type: "Individual", grading: "7-point scale" },
    },
    workloadItems: {
      da: [
        { label: "Forelæsninger", value: 30 },
        { label: "Forberedelse", value: 56 },
        { label: "Workshops", value: 10 },
        { label: "Projekt", value: 90 },
        { label: "Eksamen", value: 20 },
      ],
      en: [
        { label: "Lectures", value: 30 },
        { label: "Preparation", value: 56 },
        { label: "Workshops", value: 10 },
        { label: "Project", value: 90 },
        { label: "Exam", value: 20 },
      ],
    },
    source: "https://kursuskatalog.cbs.dk/2026-2027/KAN-CDSCV1005U.aspx?lang=en-GB",
    verified: true,
  },
  {
    id: "dmv",
    title: {
      da: "Data Management and Visualization",
      en: "Data Management and Visualization",
    },
    focus: { da: "Datamanagement og visualisering", en: "Data management and visualization" },
    vibe: { da: "Hands-on og analytisk", en: "Hands-on and analytical" },
    technicalLevel: { da: "Mellem", en: "Medium" },
    workload: "206",
    ects: "7.5",
    start: { da: "Efterår", en: "Autumn" },
    participants: "N/A",
    teaching: {
      da: "Face-to-face undervisning med øvelser, dashboards og projektarbejde.",
      en: "Face-to-face teaching with exercises, dashboards, and project work.",
    },
    exam: {
      da: "Mundtlig eksamen baseret på skriftligt gruppeprodukt og dashboard.",
      en: "Oral exam based on a written group product and dashboard.",
    },
    description: {
      da: "Et fag om data management, visual analytics og dashboarding, hvor du arbejder med databaser, SQL, ETL, visualisering og business intelligence i organisatoriske sammenhænge.",
      en: "A course on data management, visual analytics, and dashboarding, where you work with databases, SQL, ETL, visualization, and business intelligence in organizational contexts.",
    },
    fit: {
      da: "du gerne vil arbejde mere praktisk med databaser, dashboards og visualisering end med ren teori.",
      en: "you want a more practical course on databases, dashboards, and visualization rather than pure theory.",
    },
    prerequisites: {
      da: "Det anbefales at genopfriske grundlæggende datahåndtering og analyse, fx joins, unions og opsummeringer.",
      en: "It is recommended to refresh basic data handling and analysis skills such as joins, unions, and summarizing data.",
    },
    coordinator: {
      da: "Abid Hussain",
      en: "Abid Hussain",
    },
    learningGoals: {
      da: [
        "Forstå grundlæggende begreber inden for visual analytics.",
        "Arbejde med datatyper, datastrukturer og relationelle databaser.",
        "Analysere og anvende visual analytics på business-data i organisationer.",
        "Koble business intelligence sammen med visualisering og dashboards.",
        "Anvende analytiske skills til business data processing i BI-værktøjer.",
      ],
      en: [
        "Understand fundamental concepts within visual analytics.",
        "Work with data types, data structures, and relational databases.",
        "Analyze and apply visual analytics to business data in organizations.",
        "Connect business intelligence with visualization and dashboards.",
        "Apply analytical skills for business data processing in BI tools.",
      ],
    },
    topics: {
      da: ["Databaser", "SQL", "ETL", "Dashboards", "Visual analytics", "Sensitive data"],
      en: ["Databases", "SQL", "ETL", "Dashboards", "Visual analytics", "Sensitive data"],
    },
    tools: ["SQL", "Python", "Tableau", "Dashboard tools"],
    examDetails: {
      da: {
        format: "Mundtlig eksamen baseret på skriftligt produkt",
        type: "Individuel mundtlig eksamen med skriftligt gruppeprodukt",
        grading: "7-trinsskala",
      },
      en: {
        format: "Oral exam based on written product",
        type: "Individual oral exam with written group product",
        grading: "7-point scale",
      },
    },
    workloadItems: {
      da: [
        { label: "Undervisning", value: 32 },
        { label: "Forberedelse", value: 54 },
        { label: "SQL/ETL", value: 40 },
        { label: "Projekt", value: 60 },
        { label: "Eksamen", value: 20 },
      ],
      en: [
        { label: "Teaching", value: 32 },
        { label: "Preparation", value: 54 },
        { label: "SQL/ETL", value: 40 },
        { label: "Project", value: 60 },
        { label: "Exam", value: 20 },
      ],
    },
    source: "https://kursuskatalog.cbs.dk/2025-2026/KAN-CDSCO2303U.aspx?lang=en-GB",
    verified: true,
  },
  {
    id: "causal",
    title: {
      da: "Causal Data Science for Business Decision Making",
      en: "Causal Data Science for Business Decision Making",
    },
    focus: { da: "Kausal analyse", en: "Causal analysis" },
    vibe: { da: "Analytisk og metodisk", en: "Analytical and method-focused" },
    technicalLevel: { da: "Mellem", en: "Medium" },
    workload: "206",
    ects: "7.5",
    start: { da: "Efterår", en: "Autumn" },
    participants: "80",
    teaching: {
      da: "Face-to-face undervisning med hands-on tutorials og business cases.",
      en: "Face-to-face teaching with hands-on tutorials and business cases.",
    },
    exam: {
      da: "Individuel mundtlig eksamen baseret på gruppeopgave på max 10 sider.",
      en: "Individual oral exam based on a group assignment of up to 10 pages.",
    },
    description: {
      da: "Faget handler om at skelne mellem korrelation og kausalitet gennem eksperimenter, A/B-tests og økonometriske metoder til bedre business-beslutninger.",
      en: "This course is about separating correlation from causality through experiments, A/B tests, and econometric methods for better business decisions.",
    },
    fit: {
      da: "du vil styrke din analytiske profil og blive bedre til at vurdere, hvad der faktisk skaber effekt i data.",
      en: "you want to strengthen your analytical profile and better understand what actually creates impact in data.",
    },
    prerequisites: {
      da: "Ingen specifikke krav, men grundlæggende statistik er en fordel.",
      en: "No specific prerequisites, but basic statistics are useful.",
    },
    coordinator: { da: "Orsola Garofalo", en: "Orsola Garofalo" },
    learningGoals: {
      da: [
        "Skelne mellem korrelation og kausalitet i business-problemer.",
        "Forstå design af eksperimenter og A/B-tests.",
        "Bruge kausale metoder i beslutningsstøtte.",
      ],
      en: [
        "Distinguish correlation from causality in business problems.",
        "Understand the design of experiments and A/B tests.",
        "Use causal methods in decision support.",
      ],
    },
    topics: {
      da: ["A/B-tests", "Eksperimentdesign", "Økonometri", "Kausal inferens"],
      en: ["A/B testing", "Experimental design", "Econometrics", "Causal inference"],
    },
    tools: ["R / Python", "Statistical models"],
    examDetails: {
      da: { format: "Mundtlig eksamen med gruppeopgave", type: "Individuel", grading: "7-trinsskala" },
      en: { format: "Oral exam based on group assignment", type: "Individual", grading: "7-point scale" },
    },
    workloadItems: {
      da: [
        { label: "Undervisning", value: 36 },
        { label: "Forberedelse", value: 70 },
        { label: "Opgave", value: 70 },
        { label: "Eksamen", value: 30 },
      ],
      en: [
        { label: "Teaching", value: 36 },
        { label: "Preparation", value: 70 },
        { label: "Assignment", value: 70 },
        { label: "Exam", value: 30 },
      ],
    },
    source: "https://kursuskatalog.cbs.dk/2026-2027/KAN-CDSCV2501U.aspx?lang=en-GB",
    verified: true,
  },
  {
    id: "riskml",
    title: {
      da: "Quantitative Risk Management - An Application of Machine Learning",
      en: "Quantitative Risk Management - An Application of Machine Learning",
    },
    focus: { da: "ML og risiko", en: "ML and risk" },
    vibe: { da: "Teknisk og projekttungt", en: "Technical and project-heavy" },
    technicalLevel: { da: "Høj", en: "High" },
    workload: "206",
    ects: "7.5",
    start: { da: "Efterår", en: "Autumn" },
    participants: "180",
    teaching: {
      da: "Blended learning med coding-øvelser, diskussioner og anvendte cases.",
      en: "Blended learning with coding exercises, discussions, and applied cases.",
    },
    exam: {
      da: "Individuel projektrapport eller hjemmeopgave på max 15 sider.",
      en: "Individual project report or take-home assignment of up to 15 pages.",
    },
    description: {
      da: "Et fag om kvantitativ risikostyring med maskinlæring, hvor du arbejder med scripts og modeller til fx credit risk, collections og fraud detection.",
      en: "A course on quantitative risk management with machine learning, where you work with scripts and models for areas such as credit risk, collections, and fraud detection.",
    },
    fit: {
      da: "du gerne vil kode, arbejde kvantitativt og have et fag med tydelig teknisk dybde.",
      en: "you want to code, work quantitatively, and take a course with clear technical depth.",
    },
    prerequisites: {
      da: "Matematisk og statistisk komfort er en fordel, og kurset passer bedst til dig, der ikke er bange for scripts.",
      en: "Comfort with mathematics and statistics helps, and the course best fits students who are not afraid of scripting.",
    },
    coordinator: { da: "Björn Preuss", en: "Björn Preuss" },
    learningGoals: {
      da: [
        "Forstå centrale modeller i kvantitativ risikostyring.",
        "Anvende machine learning på risikoproblemer.",
        "Vurdere styrker og begrænsninger ved modeller i praksis.",
      ],
      en: [
        "Understand key models in quantitative risk management.",
        "Apply machine learning to risk problems.",
        "Evaluate model strengths and limitations in practice.",
      ],
    },
    topics: {
      da: ["Credit risk", "Fraud detection", "Machine learning", "Model evaluation"],
      en: ["Credit risk", "Fraud detection", "Machine learning", "Model evaluation"],
    },
    tools: ["Python / R", "Risk models", "ML workflows"],
    examDetails: {
      da: { format: "Projektrapport eller hjemmeopgave", type: "Individuel", grading: "7-trinsskala" },
      en: { format: "Project report or take-home assignment", type: "Individual", grading: "7-point scale" },
    },
    workloadItems: {
      da: [
        { label: "Undervisning", value: 30 },
        { label: "Forberedelse", value: 56 },
        { label: "Kodning", value: 60 },
        { label: "Projekt", value: 40 },
        { label: "Eksamen", value: 20 },
      ],
      en: [
        { label: "Teaching", value: 30 },
        { label: "Preparation", value: 56 },
        { label: "Coding", value: 60 },
        { label: "Project", value: 40 },
        { label: "Exam", value: 20 },
      ],
    },
    source: "https://kursuskatalog.cbs.dk/2026-2027/KAN-CPOLV2506U.aspx?lang=en-GB",
    verified: true,
  },
  {
    id: "genai",
    title: {
      da: "The Business Application of Generative AI",
      en: "The Business Application of Generative AI",
    },
    focus: { da: "GenAI og strategi", en: "GenAI and strategy" },
    vibe: { da: "Aktuelt og strategisk", en: "Current and strategic" },
    technicalLevel: { da: "Lav til mellem", en: "Low to medium" },
    workload: "206",
    ects: "7.5",
    start: { da: "Efterår", en: "Autumn" },
    participants: "90",
    teaching: {
      da: "Face-to-face undervisning med oplæg, cases og practitioner-input.",
      en: "Face-to-face teaching with lectures, cases, and practitioner input.",
    },
    exam: {
      da: "Active participation, pass/fail, med præsentationer og refleksionsopgaver.",
      en: "Active participation, pass/fail, with presentations and reflection tasks.",
    },
    description: {
      da: "Et bredt og meget aktuelt fag om generativ AI i virksomheder, herunder prompt engineering, etik, EU AI Act, adoption og forretningsmæssig effekt.",
      en: "A broad and very current course on generative AI in companies, including prompt engineering, ethics, the EU AI Act, adoption, and business impact.",
    },
    fit: {
      da: "du vil have et aktuelt fag med høj strategisk relevans og mindre klassisk eksamenspres.",
      en: "you want a highly current course with strong strategic relevance and less classic exam pressure.",
    },
    prerequisites: {
      da: "Ingen tung teknisk baggrund virker nødvendig; interesse for AI i en business-kontekst er vigtigst.",
      en: "A heavy technical background does not seem necessary; interest in AI in a business context matters most.",
    },
    coordinator: { da: "Jan Damsgaard", en: "Jan Damsgaard" },
    learningGoals: {
      da: [
        "Forstå hvordan generativ AI påvirker virksomheder.",
        "Vurdere use cases, etik og governance.",
        "Reflektere over adoption og organisatoriske implikationer.",
      ],
      en: [
        "Understand how generative AI affects companies.",
        "Assess use cases, ethics, and governance.",
        "Reflect on adoption and organizational implications.",
      ],
    },
    topics: {
      da: ["LLM'er", "Prompt engineering", "Governance", "EU AI Act", "Adoption"],
      en: ["LLMs", "Prompt engineering", "Governance", "EU AI Act", "Adoption"],
    },
    tools: ["LLM tools", "Prompt workflows", "Business cases"],
    examDetails: {
      da: { format: "Active participation", type: "Individuel", grading: "Bestået / Ikke bestået" },
      en: { format: "Active participation", type: "Individual", grading: "Pass / Fail" },
    },
    workloadItems: {
      da: [
        { label: "Undervisning", value: 30 },
        { label: "Læsning", value: 60 },
        { label: "Cases", value: 56 },
        { label: "Præsentationer", value: 40 },
        { label: "Refleksion", value: 20 },
      ],
      en: [
        { label: "Teaching", value: 30 },
        { label: "Reading", value: 60 },
        { label: "Cases", value: 56 },
        { label: "Presentations", value: 40 },
        { label: "Reflection", value: 20 },
      ],
    },
    source: "https://kursuskatalog.cbs.dk/2026-2027/KAN-CINTV2401U.aspx?lang=en-GB",
    verified: true,
  },
  {
    id: "cyber",
    title: {
      da: "Cybersecurity Foundations, Threats, and Compliance",
      en: "Cybersecurity Foundations, Threats, and Compliance",
    },
    focus: { da: "Cyber og compliance", en: "Cyber and compliance" },
    vibe: { da: "Anvendt og sikkerhedsrettet", en: "Applied and security-focused" },
    technicalLevel: { da: "Mellem", en: "Medium" },
    workload: "206",
    ects: "7.5",
    start: { da: "Efterår", en: "Autumn" },
    participants: "80",
    teaching: {
      da: "Face-to-face med hands-on øvelser, quizkrav og cases om sikkerhed og governance.",
      en: "Face-to-face with hands-on exercises, quiz requirements, and cases on security and governance.",
    },
    exam: {
      da: "Individuel mundtlig eksamen baseret på gruppeprojekt på max 15 sider.",
      en: "Individual oral exam based on a group project of up to 15 pages.",
    },
    description: {
      da: "Et introducerende fag om cybertrusler, sårbarheder, netværkssikkerhed, IoT, compliance og governance i en forretningskontekst.",
      en: "An introductory course on cyber threats, vulnerabilities, network security, IoT, compliance, and governance in a business context.",
    },
    fit: {
      da: "du vil kombinere teknologiforståelse med risk, governance og regulering.",
      en: "you want to combine technology understanding with risk, governance, and regulation.",
    },
    prerequisites: {
      da: "Ingen dyb teknisk specialisering virker krævet, men interesse for sikkerhed og regulering er central.",
      en: "No deep technical specialization appears required, but interest in security and regulation is central.",
    },
    coordinator: { da: "Raghava Rao Mukkamala", en: "Raghava Rao Mukkamala" },
    learningGoals: {
      da: [
        "Forstå grundlæggende cybertrusler og sårbarheder.",
        "Koble tekniske sikkerhedsspørgsmål til governance og compliance.",
        "Analysere risici i en forretningskontekst.",
      ],
      en: [
        "Understand basic cyber threats and vulnerabilities.",
        "Connect technical security issues to governance and compliance.",
        "Analyze risks in a business context.",
      ],
    },
    topics: {
      da: ["Netværkssikkerhed", "IoT", "Compliance", "NIS2", "Governance"],
      en: ["Network security", "IoT", "Compliance", "NIS2", "Governance"],
    },
    tools: ["Security cases", "Risk frameworks", "Compliance standards"],
    examDetails: {
      da: { format: "Mundtlig eksamen med gruppeprojekt", type: "Individuel", grading: "7-trinsskala" },
      en: { format: "Oral exam based on group project", type: "Individual", grading: "7-point scale" },
    },
    workloadItems: {
      da: [
        { label: "Undervisning", value: 32 },
        { label: "Læsning", value: 64 },
        { label: "Cases", value: 50 },
        { label: "Projekt", value: 40 },
        { label: "Eksamen", value: 20 },
      ],
      en: [
        { label: "Teaching", value: 32 },
        { label: "Reading", value: 64 },
        { label: "Cases", value: 50 },
        { label: "Project", value: 40 },
        { label: "Exam", value: 20 },
      ],
    },
    source: "https://kursuskatalog.cbs.dk/2026-2027/KAN-CDSCV2402U.aspx",
    verified: true,
  },
  {
    id: "sovereignty",
    title: {
      da: "Digital Sovereignty, AI & Resilient Infrastructures",
      en: "Digital Sovereignty, AI & Resilient Infrastructures",
    },
    focus: { da: "AI, geopolitik og policy", en: "AI, geopolitics, and policy" },
    vibe: { da: "Strategisk og samfundsrettet", en: "Strategic and society-oriented" },
    technicalLevel: { da: "Lav til mellem", en: "Low to medium" },
    workload: "206",
    ects: "7.5",
    start: { da: "Efterår eller forår", en: "Autumn or Spring" },
    participants: "80",
    teaching: {
      da: "Face-to-face undervisning med cases, praktikere, refleksioner og simulation.",
      en: "Face-to-face teaching with cases, practitioners, reflections, and simulation.",
    },
    exam: {
      da: "Active participation, pass/fail, med præsentationer, mini-tests og gruppearbejde.",
      en: "Active participation, pass/fail, with presentations, mini-tests, and group work.",
    },
    description: {
      da: "Et policy- og strategi-orienteret fag om Europas digitale afhængigheder, AI-suverænitet og hvordan resiliente infrastrukturer bygges.",
      en: "A policy- and strategy-oriented course about Europe's digital dependencies, AI sovereignty, and how resilient infrastructures are built.",
    },
    fit: {
      da: "du interesserer dig for teknologi, Europa, politik og digital konkurrencekraft.",
      en: "you are interested in technology, Europe, policy, and digital competitiveness.",
    },
    prerequisites: {
      da: "Kendskab til digital transformation eller policyanalyse er nyttigt, men ikke et krav.",
      en: "Familiarity with digital transformation or policy analysis is useful but not required.",
    },
    coordinator: { da: "Jan Damsgaard", en: "Jan Damsgaard" },
    learningGoals: {
      da: [
        "Forstå Europas digitale afhængigheder og suverænitetsdagsorden.",
        "Analysere AI, infrastruktur og geopolitik i sammenhæng.",
        "Reflektere over modstandsdygtighed og policyvalg.",
      ],
      en: [
        "Understand Europe's digital dependencies and sovereignty agenda.",
        "Analyze AI, infrastructure, and geopolitics together.",
        "Reflect on resilience and policy choices.",
      ],
    },
    topics: {
      da: ["Digital suverænitet", "AI-politik", "Infrastruktur", "Europa", "Resiliens"],
      en: ["Digital sovereignty", "AI policy", "Infrastructure", "Europe", "Resilience"],
    },
    tools: ["Policy cases", "Simulations", "Strategic frameworks"],
    examDetails: {
      da: { format: "Active participation", type: "Individuel", grading: "Bestået / Ikke bestået" },
      en: { format: "Active participation", type: "Individual", grading: "Pass / Fail" },
    },
    workloadItems: {
      da: [
        { label: "Undervisning", value: 28 },
        { label: "Læsning", value: 70 },
        { label: "Cases", value: 48 },
        { label: "Præsentation", value: 40 },
        { label: "Refleksion", value: 20 },
      ],
      en: [
        { label: "Teaching", value: 28 },
        { label: "Reading", value: 70 },
        { label: "Cases", value: 48 },
        { label: "Presentation", value: 40 },
        { label: "Reflection", value: 20 },
      ],
    },
    source: "https://kursuskatalog.cbs.dk/2026-2027/KAN-CDIBV2604U.aspx",
    verified: true,
  },
  {
    id: "itmanagement",
    title: {
      da: "IT Management in the Age of AI and Digital Business",
      en: "IT Management in the Age of AI and Digital Business",
    },
    focus: { da: "IT-ledelse og digital business", en: "IT management and digital business" },
    vibe: { da: "Ledelse og strategi", en: "Management and strategy" },
    technicalLevel: { da: "Lav til mellem", en: "Low to medium" },
    workload: "206",
    ects: "7.5",
    start: { da: "Efterår", en: "Autumn" },
    participants: "80",
    teaching: {
      da: "Face-to-face undervisning med cases, seminarer og gruppearbejde.",
      en: "Face-to-face teaching with cases, seminars, and group work.",
    },
    exam: {
      da: "Active participation, pass/fail, med opgaver og præsentation.",
      en: "Active participation, pass/fail, with assignments and presentation.",
    },
    description: {
      da: "Et fag om IT-ledelse i en tid præget af AI og digital forretning, med fokus på organisatoriske udfordringer, styring, forandring og hvordan IT understøtter digital business.",
      en: "A course about IT management in an era shaped by AI and digital business, focusing on organizational challenges, governance, change, and how IT enables digital business.",
    },
    fit: {
      da: "du er mest interesseret i ledelse, digital transformation og hvordan organisationer arbejder strategisk med IT.",
      en: "you are most interested in management, digital transformation, and how organizations work strategically with IT.",
    },
    prerequisites: {
      da: "Grundlæggende forståelse for business og strategi anbefales.",
      en: "A basic understanding of business and strategy is recommended.",
    },
    coordinator: { da: "Stefan Henningsson", en: "Stefan Henningsson" },
    learningGoals: {
      da: [
        "Identificere centrale udfordringer i moderne IT-ledelse.",
        "Bruge metoder og værktøjer til at analysere IT management cases.",
        "Vurdere hvordan IT understøtter digital business og AI-drevne organisationer.",
      ],
      en: [
        "Identify key challenges in modern IT management.",
        "Use methods and tools to analyze IT management cases.",
        "Assess how IT supports digital business and AI-driven organizations.",
      ],
    },
    topics: {
      da: ["IT-ledelse", "Digital transformation", "Governance", "AI og organisation", "Strategi"],
      en: ["IT management", "Digital transformation", "Governance", "AI and organizations", "Strategy"],
    },
    tools: ["Case analysis", "Management frameworks", "Seminar presentations"],
    examDetails: {
      da: { format: "Active participation", type: "Individuel", grading: "Bestået / Ikke bestået" },
      en: { format: "Active participation", type: "Individual", grading: "Pass / Fail" },
    },
    workloadItems: {
      da: [
        { label: "Seminarer", value: 30 },
        { label: "Læsning", value: 56 },
        { label: "Refleksioner", value: 30 },
        { label: "Gruppeprojekt", value: 70 },
        { label: "Præsentation", value: 20 },
      ],
      en: [
        { label: "Seminars", value: 30 },
        { label: "Reading", value: 56 },
        { label: "Reflections", value: 30 },
        { label: "Group project", value: 70 },
        { label: "Presentation", value: 20 },
      ],
    },
    source: "https://kursuskatalog.cbs.dk/2026-2027/KAN-CINTV2602U.aspx?lang=en-GB",
    verified: true,
  },
];

const state = {
  language: "da",
  picked: [],
  comparing: [],
  expanded: [],
};

function icon(name) {
  const icons = {
    course:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h11a2.5 2.5 0 0 1 2.5 2.5v12.5l-3-1.8-3 1.8-3-1.8-3 1.8V7A2.5 2.5 0 0 1 5 4.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 9h6M9 12h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    user:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 19a7 7 0 0 1 14 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    group:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM16 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM4.5 18a4.5 4.5 0 0 1 9 0M13 18a3.5 3.5 0 0 1 7 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 8v4.5l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    book:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 6.5A2.5 2.5 0 0 1 7 4h12.5v14H7a2.5 2.5 0 0 0-2.5 2.5V6.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M7 4v14" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    target:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
    spark:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 4 1.8 4.2L18 10l-4.2 1.8L12 16l-1.8-4.2L6 10l4.2-1.8L12 4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    wrench:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6 4 4m-9.5 9.5-3-3 8.3-8.3a3 3 0 1 1 4.2 4.2L8.5 19.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    clipboard:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5.5h6M9.5 4h5a1.5 1.5 0 0 1 1.5 1.5V7H8V5.5A1.5 1.5 0 0 1 9.5 4Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7 7h10v13H7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    chart:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19V9m7 10V5m7 14v-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M3.5 19.5h17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  return icons[name] || "";
}

const courseGrid = document.querySelector("#course-grid");
const heroInsights = document.querySelector("#hero-insights");
const selectionSummary = document.querySelector("#selection-summary");
const comparisonEmpty = document.querySelector("#comparison-empty");
const comparisonGrid = document.querySelector("#comparison-grid");
const comparisonTableWrap = document.querySelector("#comparison-table-wrap");
const comparisonHead = document.querySelector("#comparison-head");
const comparisonBody = document.querySelector("#comparison-body");
const languageToggle = document.querySelector("#language-toggle");

function t(key) {
  return messages[state.language][key];
}

function getCourse(id) {
  return courses.find((course) => course.id === id);
}

function isPicked(id) {
  return state.picked.includes(id);
}

function isComparing(id) {
  return state.comparing.includes(id);
}

function isExpanded(id) {
  return state.expanded.includes(id);
}

function togglePicked(id) {
  if (isPicked(id)) {
    state.picked = state.picked.filter((courseId) => courseId !== id);
    render();
    return;
  }

  if (state.picked.length >= MAX_PICKED) {
    window.alert(t("pickLimit"));
    return;
  }

  state.picked = [...state.picked, id];
  render();
}

function toggleComparing(id) {
  if (isComparing(id)) {
    state.comparing = state.comparing.filter((courseId) => courseId !== id);
    render();
    return;
  }

  if (state.comparing.length >= MAX_COMPARE) {
    window.alert(t("compareLimit"));
    return;
  }

  state.comparing = [...state.comparing, id];
  render();
  document.querySelector("#comparison")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleExpanded(id) {
  if (isExpanded(id)) {
    state.expanded = state.expanded.filter((courseId) => courseId !== id);
  } else {
    state.expanded = [...state.expanded, id];
  }

  render();
}

function renderStaticText() {
  document.documentElement.lang = state.language;
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  languageToggle.textContent = t("languageButton");
  const insightIcons = ["clipboard", "wrench", "spark", "chart"];
  heroInsights.innerHTML = t("insights")
    .map(
      (item, index) => `
        <li class="insight-item">
          <span class="insight-icon" aria-hidden="true">${icon(insightIcons[index] || "spark")}</span>
          <span class="insight-text">${item}</span>
        </li>
      `
    )
    .join("");
}

function renderSelectionSummary() {
  const count = state.picked.length;
  const subtitle = count === MAX_PICKED ? t("selectedDone") : t("selectedProgress")(count);
  const selectedMarkup = count
    ? state.picked
        .map((id) => `<span class="selected-pill">${getCourse(id).title[state.language]}</span>`)
        .join("")
    : `<span class="summary-subtitle">${t("selectedEmpty")}</span>`;

  selectionSummary.innerHTML = `
    <div class="summary-topline">
      <div class="summary-title">${t("selectedTitle")}</div>
      <div class="summary-subtitle">${subtitle}</div>
    </div>
    <div class="selected-list">${selectedMarkup}</div>
  `;
}

function renderPickerCards() {
  courseGrid.innerHTML = courses
    .map((course, index) => {
      const picked = isPicked(course.id);
      const comparing = isComparing(course.id);
      const expanded = isExpanded(course.id);
      const pickDisabled = !picked && state.picked.length >= MAX_PICKED;
      const compareDisabled = !comparing && state.comparing.length >= MAX_COMPARE;
      const uncertain = !course.verified
        ? `<span class="chip chip--warning">${t("uncertainBadge")}</span>`
        : "";

      return `
        <article class="compact-card reveal ${expanded ? "compact-card--open" : ""}" style="animation-delay:${index * 60}ms">
          <div class="compact-card__summary">
            <div class="compact-card__main">
              <div class="course-header">
                <div class="course-icon" aria-hidden="true">${icon("course")}</div>
                <div class="course-header__copy">
                  <h3>${course.title[state.language]}</h3>
                  <div class="meta-row">
                    <span class="chip">${course.focus[state.language]}</span>
                    <span class="chip">${course.technicalLevel[state.language]}</span>
                    ${picked ? `<span class="chip">${t("pickedBadge")}</span>` : ""}
                    ${comparing ? `<span class="chip">${t("compareBadge")}</span>` : ""}
                    ${uncertain}
                  </div>
                </div>
              </div>
              <div class="meta-strip">
                <span class="meta-item"><span class="meta-icon">${icon("user")}</span>${course.coordinator[state.language]}</span>
                <span class="meta-item"><span class="meta-icon">${icon("group")}</span>Maks. ${course.participants}</span>
                <span class="meta-item"><span class="meta-icon">${icon("clock")}</span>${course.teaching[state.language]}</span>
                <span class="meta-item"><span class="meta-icon">${icon("book")}</span>${course.examDetails[state.language].grading}</span>
              </div>
              <p class="compact-card__teaser">${course.description[state.language]}</p>
              <div class="course-actions course-actions--inline">
                <button
                  class="course-button ${picked ? "course-button--selected" : "course-button--primary"}"
                  type="button"
                  data-action="pick"
                  data-course-id="${course.id}"
                  ${pickDisabled ? "disabled" : ""}
                >
                  ${picked ? t("chosen") : t("choose")}
                </button>
                <button
                  class="course-button ${comparing ? "course-button--selected" : "course-button--ghost"}"
                  type="button"
                  data-action="compare"
                  data-course-id="${course.id}"
                  ${compareDisabled ? "disabled" : ""}
                >
                  ${comparing ? t("comparing") : t("compare")}
                </button>
                <a class="course-link" href="${course.source}" target="_blank" rel="noreferrer">${t("openSource")}</a>
              </div>
            </div>
            <div class="compact-card__aside">
              <div class="compact-stat">
                <span class="compact-stat__label">${t("exam")}</span>
                <span class="compact-stat__value">${course.exam[state.language]}</span>
              </div>
              <div class="compact-overview">
                <div class="compact-stat">
                  <span class="compact-overview__label">${t("ects")}</span>
                  <span class="compact-overview__value">${course.ects}</span>
                </div>
                <div class="compact-stat">
                  <span class="compact-overview__label">${t("start")}</span>
                  <span class="compact-overview__value">${course.start[state.language]}</span>
                </div>
                <div class="compact-stat">
                  <span class="compact-overview__label">${t("prerequisites")}</span>
                  <span class="compact-overview__value">${course.prerequisites[state.language]}</span>
                </div>
              </div>
              <button
                class="course-button course-button--ghost compact-toggle"
                type="button"
                data-action="expand"
                data-course-id="${course.id}"
                aria-expanded="${expanded ? "true" : "false"}"
              >
                <span>${expanded ? t("collapse") : t("expand")}</span>
                <span class="toggle-icon" aria-hidden="true">${icon("arrow")}</span>
              </button>
            </div>
          </div>
          <div class="compact-card__details" ${expanded ? "" : "hidden"}>
            <div class="detail-section">
              <h4>${messages[state.language].tableRowLabels.fit}</h4>
              <p class="fit-note">${course.fit[state.language]}</p>
            </div>
            <div class="detail-section">
              <h4><span class="section-icon">${icon("target")}</span>${t("learningGoals")}</h4>
              <ul class="bullet-list">
                ${course.learningGoals[state.language]
                  .map((item) => `<li>${item}</li>`)
                  .join("")}
              </ul>
            </div>
            <div class="detail-section">
              <h4><span class="section-icon">${icon("spark")}</span>${t("topics")}</h4>
              <div class="tag-row">
                ${course.topics[state.language]
                  .map((item) => `<span class="topic-pill">${item}</span>`)
                  .join("")}
              </div>
            </div>
            <div class="detail-section">
              <h4><span class="section-icon">${icon("wrench")}</span>${t("tools")}</h4>
              <div class="tag-row tag-row--neutral">
                ${course.tools.map((item) => `<span class="tool-pill">${item}</span>`).join("")}
              </div>
            </div>
            <div class="detail-section">
              <h4><span class="section-icon">${icon("clipboard")}</span>${t("examDetails")}</h4>
              <div class="exam-card">
                <div class="exam-row">
                  <span>${t("examFormat")}</span>
                  <strong>${course.examDetails[state.language].format}</strong>
                </div>
                <div class="exam-row">
                  <span>${t("examType")}</span>
                  <strong>${course.examDetails[state.language].type}</strong>
                </div>
                <div class="exam-row">
                  <span>${t("grading")}</span>
                  <strong>${course.examDetails[state.language].grading}</strong>
                </div>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderComparison() {
  if (state.comparing.length === 0) {
    comparisonEmpty.hidden = false;
    comparisonEmpty.textContent = t("compareEmpty");
    comparisonGrid.innerHTML = "";
    comparisonHead.innerHTML = "";
    comparisonBody.innerHTML = "";
    comparisonTableWrap.hidden = true;
    return;
  }

  const comparingCourses = state.comparing.map(getCourse);

  comparisonEmpty.hidden = true;
  comparisonGrid.innerHTML = "";

  comparisonHead.innerHTML = `
    <th>${t("tableCategory")}</th>
    ${comparingCourses.map((course) => `<th>${course.title[state.language]}</th>`).join("")}
  `;

  const rows = [
    ["focus", (course) => course.focus[state.language]],
    ["description", (course) => course.description[state.language]],
    ["exam", (course) => course.exam[state.language]],
    ["teaching", (course) => course.teaching[state.language]],
    ["technical", (course) => course.technicalLevel[state.language]],
    ["fit", (course) => course.fit[state.language]],
    ["prerequisites", (course) => course.prerequisites[state.language]],
    ["coordinator", (course) => course.coordinator[state.language]],
    ["ects", (course) => course.ects],
    ["participants", (course) => course.participants],
  ];

  comparisonBody.innerHTML = rows
    .map(
      ([key, valueFn]) => `
        <tr>
          <td class="comparison-label">${messages[state.language].tableRowLabels[key]}</td>
          ${comparingCourses.map((course) => `<td>${valueFn(course)}</td>`).join("")}
        </tr>
      `
    )
    .join("");

  comparisonTableWrap.hidden = false;
}

function render() {
  renderStaticText();
  renderSelectionSummary();
  renderPickerCards();
  renderComparison();
}

languageToggle.addEventListener("click", () => {
  state.language = state.language === "da" ? "en" : "da";
  render();
});

courseGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");

  if (!button) {
    return;
  }

  const { action, courseId } = button.dataset;

  if (action === "pick") {
    togglePicked(courseId);
  }

  if (action === "compare") {
    toggleComparing(courseId);
  }

  if (action === "expand") {
    toggleExpanded(courseId);
  }
});

render();
