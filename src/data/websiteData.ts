export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  icon: string;
  summary: string;
  details: string;
  deliverables: string[];
  badge?: string;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  icon: string;
  description: string;
  points: string[];
}

export interface MethodologyStep {
  step: string;
  code: string;
  title: string;
  description: string;
  keyAction: string;
}

export interface ProjectItem {
  id: string;
  category: 'surveys' | 'data' | 'manpower' | 'campaign';
  categoryLabel: string;
  scope: string;
  title: string;
  description: string;
  metric: string;
  status: string;
}

export interface CareerRole {
  id: string;
  title: string;
  dept: 'Strategy' | 'Research' | 'Analytics' | 'Field' | 'Media' | 'Management';
  deptLabel: string;
  type: string;
  location: string;
  description: string;
  requirements: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: '01',
    num: '01',
    title: 'Political Consulting & Election Strategy',
    icon: 'compass',
    summary: 'Developing strategic frameworks, constituency assessments and customised campaign plans.',
    details: 'We provide strategic consulting solutions designed to address the evolving requirements of political organisations and electoral assignments.',
    deliverables: [
      'Election strategy and campaign planning',
      'Assembly and constituency-level assessments',
      'Political landscape analysis',
      'Candidate and organisational assessments',
      'Campaign coordination',
      'Strategic monitoring and evaluation'
    ]
  },
  {
    id: '02',
    num: '02',
    title: 'Political Research & Opinion Polls',
    icon: 'bar-chart-2',
    summary: 'Conducting structured surveys, public opinion research, voter feedback studies and constituency-level assessments.',
    details: 'Research is fundamental to understanding political environments and public perspectives.',
    deliverables: [
      'Public opinion surveys',
      'Constituency-level research',
      'Voter feedback studies',
      'Political perception research',
      'Candidate assessment surveys',
      'Governance and public issue assessments',
      'Pre-election and post-election studies',
      'Exit poll research, subject to applicable legal requirements'
    ]
  },
  {
    id: '03',
    num: '03',
    title: 'Data Analytics & Political Intelligence',
    icon: 'database',
    summary: 'Transforming raw information into meaningful insights through data collection, verification, analysis and reporting.',
    details: 'We transform collected information into structured databases, meaningful analysis and actionable insights.',
    deliverables: [
      'Data collection and processing',
      'Data cleaning and verification',
      'Booth-level data analysis',
      'Constituency database management',
      'Survey data analytics',
      'Research dashboards',
      'Data visualisation and reporting',
      'Information management systems'
    ]
  },
  {
    id: '04',
    num: '04',
    title: 'Ground Operations & Booth Management',
    icon: 'users',
    summary: 'Building operational capabilities through field teams, booth-level research, volunteer coordination and constituency-level execution.',
    details: 'We support large-scale ground operations through structured planning, professional manpower and field-level coordination.',
    deliverables: [
      'Ground team deployment',
      'Booth-level organisational research',
      'Field activity coordination',
      'Volunteer network management',
      'Local stakeholder research',
      'Field monitoring and reporting',
      'Constituency-level operational support'
    ]
  },
  {
    id: '05',
    num: '05',
    title: 'Media & Digital Communication',
    icon: 'sparkles',
    summary: 'Delivering digital media strategies, content development, creative production, social media management and media monitoring.',
    details: 'We provide integrated digital communication and media management services.',
    deliverables: [
      'Social media management',
      'Digital campaign planning',
      'Content strategy and development',
      'Graphic design and creative production',
      'Video editing and production',
      'Media monitoring',
      'Digital reputation and communication assessment',
      'Performance reporting & narrative buildup'
    ]
  },
  {
    id: '06',
    num: '06',
    title: 'War Room & Campaign Management',
    icon: 'shield',
    summary: 'Establishing structured monitoring systems, centralised coordination and campaign execution frameworks.',
    details: 'We establish structured campaign monitoring and coordination systems to support effective project execution.',
    deliverables: [
      'War room planning and setup',
      'Centralised campaign coordination',
      'Daily activity monitoring',
      'Field reporting systems',
      'Campaign progress tracking',
      'Issue monitoring and escalation',
      'Strategic review and reporting'
    ]
  },
  {
    id: '07',
    num: '07',
    title: 'PAN India Research & Manpower Solutions',
    icon: 'globe-2',
    summary: 'Deploying specialised research professionals, field investigators, survey executives and project teams across different regions of India.',
    details: 'We provide scalable research and manpower support for projects across different regions of India.',
    badge: 'Specialized Deployment',
    deliverables: [
      'CATI – Computer Assisted Telephonic Interviewing',
      'CAPI – Computer Assisted Personal Interviewing',
      'Face-to-face field surveys',
      'Large-scale data collection',
      'Data verification and quality control',
      'Regional language research teams',
      'Survey executives and field investigators',
      'Project-based manpower deployment'
    ]
  }
];

export const whyChooseUsData = [
  {
    title: 'Integrated Political Consulting Solutions',
    desc: 'End-to-end alignment connecting ground research, high-level strategy, creative messaging, and field execution.'
  },
  {
    title: 'Research-Driven Strategic Planning',
    desc: 'Strategies anchored in empirical statistical evidence, local socio-political dynamics, and authentic voter sentiment.'
  },
  {
    title: 'Strong Ground-Level Operational Capabilities',
    desc: 'Established grassroot footprint with agile field teams ready for immediate constituency mobilization.'
  },
  {
    title: 'Data Collection & Quality Verification',
    desc: 'Strict multi-tier data cleaning protocols, audio auditing, and GPS-verified interviews to ensure pristine integrity.'
  },
  {
    title: 'Regional Language Research Expertise',
    desc: 'Linguistically fluent investigators and moderators who understand colloquial cultural nuances across states.'
  },
  {
    title: 'Scalable PAN India Manpower Deployment',
    desc: 'Ability to deploy 500+ trained field executives and bilingual survey supervisors within 48 to 72 hours.'
  },
  {
    title: 'Technology-Enabled Monitoring & Reporting',
    desc: 'Real-time telemetry, live war room dashboards, and continuous data pipelines from booth to strategy desk.'
  },
  {
    title: 'Customised Project Execution Frameworks',
    desc: 'Bespoke operational plans tailored to specific Vidhan Sabha, Lok Sabha, or regional institutional objectives.'
  }
];

export const expertiseData: ExpertiseItem[] = [
  {
    id: 'pol-intel',
    title: 'Political Intelligence',
    icon: 'eye',
    description: 'Understanding political environments through structured research and analytical assessments.',
    points: ['Constituency power dynamics', 'Caste & community equation mapping', 'Incumbency sentiment tracking']
  },
  {
    id: 'electoral-res',
    title: 'Electoral Research',
    icon: 'file-text',
    description: 'Conducting constituency-level studies, public opinion research and field assessments.',
    points: ['Representative sample design', 'Quantitative & qualitative surveys', 'Exit & opinion polling models']
  },
  {
    id: 'data-analytics',
    title: 'Data & Analytics',
    icon: 'line-chart',
    description: 'Managing, processing and interpreting large-scale research datasets.',
    points: ['Booth past-performance clustering', 'Voter turnout predictive models', 'Interactive intelligence dashboards']
  },
  {
    id: 'grassroots-ops',
    title: 'Grassroots Operations',
    icon: 'map-pin',
    description: 'Supporting field-level coordination, constituency operations and booth-level assessments.',
    points: ['Panna pramukh & booth committees', 'Volunteer onboarding & cadence', 'Micro-rally & door-to-door tracking']
  },
  {
    id: 'media-intel',
    title: 'Media Intelligence',
    icon: 'radio',
    description: 'Monitoring media developments, analysing communication trends and supporting media strategies.',
    points: ['Digital narrative trend audits', 'Rapid response counter-framing', 'Multi-channel sentiment tracking']
  },
  {
    id: 'campaign-exec',
    title: 'Campaign Execution',
    icon: 'check-circle-2',
    description: 'Integrating planning, manpower, coordination and performance monitoring.',
    points: ['Central war room command center', 'Candidate logistics & tour cadence', 'E-day mobilization playbook']
  }
];

export const methodologyData: MethodologyStep[] = [
  {
    step: '01',
    code: 'DISCOVERY',
    title: 'Discovery & Assessment',
    description: 'Understanding project objectives, requirements, geography, local socio-political dynamics, and operational challenges.',
    keyAction: 'Constituency & Stakeholder Scoping'
  },
  {
    step: '02',
    code: 'RESEARCH',
    title: 'Research & Intelligence',
    description: 'Conducting ground field research, structured questionnaires, sample stratification, and public opinion surveys.',
    keyAction: 'CAPI & CATI Field Data Gathering'
  },
  {
    step: '03',
    code: 'ANALYTICS',
    title: 'Data Processing & Analysis',
    description: 'Validating information, algorithmic data cleaning, organizing booth datasets and developing predictive insights.',
    keyAction: 'Multi-Tier Quality Control'
  },
  {
    step: '04',
    code: 'STRATEGY',
    title: 'Strategic Planning',
    description: 'Preparing customised strategies, operational plans, messaging architecture, and booth-level mobilization roadmaps.',
    keyAction: 'Bespoke Campaign Architecture'
  },
  {
    step: '05',
    code: 'OPERATIONS',
    title: 'Deployment & Execution',
    description: 'Mobilising professional teams, establishing centralized war room coordination, and executing grassroots activities.',
    keyAction: 'On-Ground Team Mobilization'
  },
  {
    step: '06',
    code: 'EVALUATION',
    title: 'Monitoring & Evaluation',
    description: 'Tracking daily milestones, conducting ongoing quality checks, and delivering structured performance reports.',
    keyAction: 'Real-Time Impact Review'
  }
];

export const projectsData: ProjectItem[] = [
  {
    id: 'proj-1',
    category: 'surveys',
    categoryLabel: 'Constituency Assessment',
    scope: 'Vidhan Sabha',
    title: 'Assembly-Level Ground Perception Studies',
    description: 'Structured face-to-face sample surveys conducted across 40+ assembly constituencies evaluating anti-incumbency, candidate favorability, and welfare delivery.',
    metric: '65,000+ Sample Interviews',
    status: 'Delivered'
  },
  {
    id: 'proj-2',
    category: 'manpower',
    categoryLabel: 'PAN India Manpower',
    scope: 'Multi-State Deployment',
    title: 'Large-Scale Field Investigator Mobilization',
    description: 'Rapid deployment of 500+ verified survey executives and bilingual supervisors across Northern and Western states within 72 hours of project signoff.',
    metric: '500+ On-Ground Staff',
    status: 'Completed'
  },
  {
    id: 'proj-3',
    category: 'data',
    categoryLabel: 'Analytics & Intelligence',
    scope: 'Constituency Suite',
    title: 'Booth-Level Voter Profiling & Dashboard',
    description: 'Integration of 1,200+ polling booth voting histories with current demographic assessments and live visualization dashboards for core strategy rooms.',
    metric: '1,200+ Booths Mapped',
    status: 'Active'
  },
  {
    id: 'proj-4',
    category: 'surveys',
    categoryLabel: 'Telephonic Polling',
    scope: 'Statewide Coverage',
    title: 'CATI Telephonic Sentiment Tracking',
    description: 'Multi-wave telephonic polling across 5 regional dialects with instant audio quality audits, assessing real-time reaction to newly declared policies.',
    metric: '150,000+ Calls Completed',
    status: 'Delivered'
  },
  {
    id: 'proj-5',
    category: 'campaign',
    categoryLabel: 'War Room Command',
    scope: '24/7 Operations',
    title: 'Centralized Campaign War Room Setup',
    description: 'Physical and digital setup of command centers tracking daily field schedules, viral narrative trends, counter-misinformation, and candidate travel cadence.',
    metric: 'Daily Leadership Reports',
    status: 'Standard'
  },
  {
    id: 'proj-6',
    category: 'manpower',
    categoryLabel: 'Quality Audit',
    scope: 'Field Verification',
    title: 'High-Integrity Ground Data Verification',
    description: 'Independent audit and telephonic back-check protocols on large third-party datasets, purging invalid submissions and certifying clean insights.',
    metric: '99.4% Accuracy Target',
    status: 'Continuous'
  },
  {
    id: 'proj-7',
    category: 'surveys',
    categoryLabel: 'Public Opinion',
    scope: 'Lok Sabha & Regional',
    title: 'Voter Sentiment & Public Issue Assessments',
    description: 'Comprehensive research investigating local infrastructure, economic concerns, and caste coalitions across key parliamentary constituencies.',
    metric: '25+ Key Lok Sabha Seats',
    status: 'Delivered'
  },
  {
    id: 'proj-8',
    category: 'data',
    categoryLabel: 'Digital Analytics',
    scope: 'Social & Narrative',
    title: 'Digital Communication & Narrative Buildup',
    description: 'End-to-end social media strategy, graphic production, regional video campaigns, and digital perception audits during high-stakes election cycles.',
    metric: '35M+ Digital Reach',
    status: 'Completed'
  },
  {
    id: 'proj-9',
    category: 'campaign',
    categoryLabel: 'Grassroots Ops',
    scope: 'Booth Management',
    title: 'Micro-Booth Volunteer Coordination Network',
    description: 'Structured ground-level volunteer onboarding, booth committee formation, and voter turnout management protocols on polling day.',
    metric: '3,500+ Booths Covered',
    status: 'Delivered'
  }
];

export const careerRolesData: CareerRole[] = [
  {
    id: 'role-1',
    title: 'Political Consultant',
    dept: 'Strategy',
    deptLabel: 'Strategy',
    type: 'Full-Time',
    location: 'New Delhi / Regional Deployment',
    description: 'Develop constituency assessment plans, coordinate campaign managers, analyze local political dynamics, and prepare candidate briefings.',
    requirements: ['2+ years political consulting experience', 'Strong Hindi & English communication', 'Experience with election cycles']
  },
  {
    id: 'role-2',
    title: 'Research Associate / Senior RA',
    dept: 'Research',
    deptLabel: 'Research & Surveys',
    type: 'Full-Time',
    location: 'State Capitals / On-Site',
    description: 'Design survey tools and structured questionnaires, lead Focus Group Discussions (FGDs), supervise field quotas, and synthesize research reports.',
    requirements: ['Master in Social Sciences / Public Policy', 'Survey methodology expertise', 'Experience with FGDs & KIIs']
  },
  {
    id: 'role-3',
    title: 'Data Analyst',
    dept: 'Analytics',
    deptLabel: 'Data Analytics',
    type: 'Full-Time',
    location: 'Hybrid / Central Office',
    description: 'Process survey datasets with Python/R/SQL, manage booth databases, build regression models on voting history, and create interactive BI dashboards.',
    requirements: ['Proficiency in Python, SQL, Tableau / PowerBI', 'Experience with large survey datasets', 'Knowledge of electoral data']
  },
  {
    id: 'role-4',
    title: 'Campaign Manager',
    dept: 'Strategy',
    deptLabel: 'Strategy',
    type: 'Full-Time',
    location: 'Assembly Field HQ',
    description: 'Oversee day-to-day candidate scheduling, coordinate volunteer cadence, manage rally setups, and ensure seamless war room alignment.',
    requirements: ['Demonstrated leadership in election campaigns', 'Ground crisis management skills', 'High availability during election phase']
  },
  {
    id: 'role-5',
    title: 'Ground Research Executive',
    dept: 'Field',
    deptLabel: 'Field Operations',
    type: 'Project Based',
    location: 'Multiple Indian States',
    description: 'Administer tablet-based CAPI surveys in villages and urban wards, record voter issues, adhere to sampling routes, and ensure high-integrity interviews.',
    requirements: ['Fluency in local state language', 'Familiarity with CAPI apps', 'Integrity and discipline in field surveying']
  },
  {
    id: 'role-6',
    title: 'Social Media Manager',
    dept: 'Media',
    deptLabel: 'Media & Creative',
    type: 'Full-Time',
    location: 'New Delhi / Central Desk',
    description: 'Manage digital campaign handles, craft viral political narratives, supervise paid promotion strategies, and monitor trending socio-political debates.',
    requirements: ['Proven track record managing political or public affairs accounts', 'Deep understanding of meme culture & regional narratives']
  },
  {
    id: 'role-7',
    title: 'Research Analyst',
    dept: 'Research',
    deptLabel: 'Research & Surveys',
    type: 'Full-Time',
    location: 'New Delhi HQ',
    description: 'Conduct secondary research on constituency demographics, past voting patterns, local welfare schemes, and candidate track records.',
    requirements: ['Strong analytical writing', 'Comfortable working with electoral statistical publications and Census datasets']
  },
  {
    id: 'role-8',
    title: 'Media Analyst',
    dept: 'Media',
    deptLabel: 'Media & Creative',
    type: 'Full-Time',
    location: 'New Delhi',
    description: 'Monitor television news, print coverage, and digital forums across regions to provide daily media intelligence dossiers for leadership.',
    requirements: ['Bilingual fluency', 'Fast synthesis skills', 'Keen political acumen']
  },
  {
    id: 'role-9',
    title: 'Content Writer (Hindi & English)',
    dept: 'Media',
    deptLabel: 'Media & Creative',
    type: 'Full-Time',
    location: 'New Delhi HQ',
    description: 'Draft punchy political speeches, campaign manifestos, press releases, social media copy, and regional pamphlets.',
    requirements: ['Exceptional written Hindi & English', 'Ability to match tone to diverse voter demographics']
  },
  {
    id: 'role-10',
    title: 'Graphic Designer',
    dept: 'Media',
    deptLabel: 'Media & Creative',
    type: 'Full-Time',
    location: 'Central Creative Studio',
    description: 'Design high-impact election posters, infographics, social media carousels, candidate brand identities, and campaign collateral.',
    requirements: ['Proficiency in Adobe Suite, Illustrator, Photoshop, Figma', 'Strong portfolio of political / editorial graphics']
  },
  {
    id: 'role-11',
    title: 'Video Editor & Motion Designer',
    dept: 'Media',
    deptLabel: 'Media & Creative',
    type: 'Full-Time',
    location: 'Central Creative Studio',
    description: 'Edit fast-paced campaign reels, candidate documentary shorts, ground interview clips, and broadcast-ready advertisements.',
    requirements: ['Premiere Pro, After Effects, DaVinci Resolve', 'Strong sense of pacing, music, and emotional storytelling']
  },
  {
    id: 'role-12',
    title: 'Project Coordinator',
    dept: 'Management',
    deptLabel: 'Management',
    type: 'Full-Time',
    location: 'Regional Desks',
    description: 'Maintain field schedules, track manpower logistics, coordinate between central war rooms and district supervisors, and manage project timelines.',
    requirements: ['Strong organizational & multitasking skills', 'Excel/Sheets proficiency', 'Prior agency or campaign coordination experience']
  },
  {
    id: 'role-13',
    title: 'Survey Executive (CATI / CAPI)',
    dept: 'Field',
    deptLabel: 'Field Operations',
    type: 'Contract / Project',
    location: 'PAN India State Desks',
    description: 'Conduct telephonic voter interviews with high accuracy and empathy, adhere to research protocols, and verify voter demographics.',
    requirements: ['Clear telephonic speaking skills', 'Regional dialect proficiency', 'Basic computer/tablet operation skills']
  }
];

export const whyWorkWithKRAC = [
  {
    title: 'Professional Learning Environment',
    desc: 'Work alongside premier political scientists, senior consultants, and data analysts on high-stakes national and state projects.'
  },
  {
    title: 'Exposure to Diverse Research Projects',
    desc: 'Engage with multifaceted challenges spanning Vidhan Sabha elections, Lok Sabha elections, public policy assessments, and governance audits.'
  },
  {
    title: 'Opportunities Across Multiple States',
    desc: 'PAN India operations offering real field exposure to diverse cultural, linguistic, and electoral terrains across India.'
  },
  {
    title: 'Collaborative Working Culture',
    desc: 'A merit-based, flat structure where creative ideas and data-driven insights are valued and rapidly put into action.'
  },
  {
    title: 'Professional Development Opportunities',
    desc: 'Continuous training in modern statistical tools, GIS mapping, qualitative research methodology, and strategic communication.'
  },
  {
    title: 'Exposure to Strategic & Operational Assignments',
    desc: 'Direct visibility into how ground research informs state-level political strategy, candidate campaigns, and leadership decisions.'
  }
];

export const hindiContent = {
  hero: {
    badge: 'जहाँ राजनीतिक समझ और रणनीतिक क्रियान्वयन का संगम होता है',
    titlePart1: 'राजनीतिक समझ। रणनीतिक सोच।',
    titlePart2: 'प्रभावी क्रियान्वयन।',
    desc: 'कौटिल्य रिसर्च एंड कंसल्टिंग (KRAC) एक पेशेवर राजनीतिक परामर्श एवं अनुसंधान संगठन है, जो चुनावी रणनीति, राजनीतिक शोध, डेटा एनालिटिक्स, अभियान प्रबंधन, मीडिया एवं जमीनी स्तर पर संचालन के क्षेत्र में एकीकृत सेवाएँ प्रदान करता है।',
    subDesc: 'हम रणनीतिक सोच, जमीनी अनुभव, शोध आधारित जानकारी और पेशेवर क्रियान्वयन को एक साथ जोड़कर अपने ग्राहकों को प्रभावी समाधान प्रदान करते हैं।',
    ctaServices: 'हमारी सेवाएँ देखें',
    ctaContact: 'हमसे संपर्क करें'
  },
  about: {
    badge: 'कौटिल्य रिसर्च एंड कंसल्टिंग के बारे में',
    title: 'रणनीति की शुरुआत जमीनी वास्तविकताओं को समझने से होती है।',
    p1: 'KRAC एक बहुआयामी कंसल्टिंग संगठन है, जो राजनीतिक अनुसंधान, चुनावी रणनीति, डेटा विश्लेषण, अभियान प्रबंधन और जमीनी स्तर पर संचालन में विशेषज्ञता रखता है।',
    p2: 'हमारा उद्देश्य राजनीतिक संगठनों एवं जनप्रतिनिधियों को विश्वसनीय शोध, रणनीतिक परामर्श और प्रभावी क्रियान्वयन के माध्यम से सहयोग प्रदान करना है।',
    vision: 'भारत में एक विश्वसनीय एवं अग्रणी राजनीतिक परामर्श और अनुसंधान संगठन के रूप में स्थापित होना, जो रणनीतिक उत्कृष्टता, शोध क्षमता और प्रभावी क्रियान्वयन के लिए पहचाना जाए।',
    mission: 'राजनीतिक संगठनों, जनप्रतिनिधियों एवं संस्थानों को विश्वसनीय शोध, डेटा आधारित विश्लेषण, रणनीतिक परामर्श और पेशेवर संचालन के माध्यम से बेहतर निर्णय लेने में सहयोग प्रदान करना।',
    philosophy: 'हमारा मानना है कि एक प्रभावी रणनीति की शुरुआत सही जानकारी और जमीनी वास्तविकताओं को समझने से होती है।'
  },
  capabilities: {
    badge: 'हमारी प्रमुख सेवाएँ',
    title: 'राजनीतिक परिदृश्य के लिए एकीकृत समाधान',
    services: [
      'राजनीतिक परामर्श एवं चुनावी रणनीति',
      'राजनीतिक अनुसंधान एवं जनमत सर्वेक्षण',
      'डेटा एनालिटिक्स एवं राजनीतिक विश्लेषण',
      'जमीनी स्तर पर संचालन एवं बूथ प्रबंधन',
      'मीडिया एवं डिजिटल कम्युनिकेशन',
      'वॉर रूम एवं अभियान प्रबंधन',
      'PAN India रिसर्च एवं मैनपावर सेवाएँ'
    ]
  },
  approach: {
    badge: 'हमारी कार्यप्रणाली',
    title: 'शोध से रणनीति तक, रणनीति से क्रियान्वयन तक',
    flow: 'समझना → शोध करना → विश्लेषण करना → रणनीति बनाना → क्रियान्वयन करना → मूल्यांकन करना'
  },
  careers: {
    badge: 'हमारे साथ जुड़ें',
    title: 'KRAC के साथ अपना करियर बनाएं',
    subTitle: 'उस टीम का हिस्सा बनें जो शोध को ठोस कार्रवाई में बदलती है।',
    desc: 'हमारी टीम के साथ जुड़कर राजनीतिक शोध, रणनीतिक परामर्श और पेशेवर अभियान संचालन के क्षेत्र में अपने अनुभव और क्षमताओं को नई दिशा दें।'
  }
};

