export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  titleHi: string;
  icon: string;
  summary: string;
  summaryHi: string;
  details: string;
  detailsHi: string;
  deliverables: string[];
  deliverablesHi: string[];
  badge?: string;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  titleHi: string;
  icon: string;
  description: string;
  descriptionHi: string;
  points: string[];
  pointsHi: string[];
}

export interface MethodologyStep {
  step: string;
  code: string;
  codeHi: string;
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  keyAction: string;
  keyActionHi: string;
}

export interface ProjectItem {
  id: string;
  category: 'surveys' | 'data' | 'manpower' | 'campaign';
  categoryLabel: string;
  categoryLabelHi: string;
  scope: string;
  scopeHi: string;
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  metric: string;
  metricHi: string;
  status: string;
  statusHi: string;
}

export interface CareerRole {
  id: string;
  title: string;
  titleHi: string;
  dept: 'Strategy' | 'Research' | 'Analytics' | 'Field' | 'Media' | 'Management';
  deptLabel: string;
  deptLabelHi: string;
  type: string;
  typeHi: string;
  location: string;
  locationHi: string;
  description: string;
  descriptionHi: string;
  requirements: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: '01',
    num: '01',
    title: 'Political Consulting & Election Strategy',
    titleHi: 'राजनीतिक परामर्श एवं चुनावी रणनीति',
    icon: 'compass',
    summary: 'Developing strategic frameworks, constituency assessments and customised campaign plans.',
    summaryHi: 'रणनीतिक ढांचे, निर्वाचन क्षेत्र आकलन और अनुकूलित अभियान योजनाएँ तैयार करना।',
    details: 'We provide strategic consulting solutions designed to address the evolving requirements of political organisations and electoral assignments.',
    detailsHi: 'हम राजनीतिक संगठनों और चुनावी दायित्वों की बदलती आवश्यकताओं के अनुरूप रणनीतिक परामर्श समाधान प्रदान करते हैं।',
    deliverables: [
      'Election strategy and campaign planning',
      'Assembly and constituency-level assessments',
      'Political landscape analysis',
      'Candidate and organisational assessments',
      'Campaign coordination',
      'Strategic monitoring and evaluation'
    ],
    deliverablesHi: [
      'चुनावी रणनीति और अभियान योजना',
      'विधानसभा एवं निर्वाचन क्षेत्र स्तरीय आकलन',
      'राजनीतिक परिदृश्य का विश्लेषण',
      'प्रत्याशी एवं संगठनात्मक आकलन',
      'अभियान समन्वय एवं संचालन',
      'रणनीतिक निगरानी और मूल्यांकन'
    ]
  },
  {
    id: '02',
    num: '02',
    title: 'Political Research & Opinion Polls',
    titleHi: 'राजनीतिक अनुसंधान एवं जनमत सर्वेक्षण',
    icon: 'bar-chart-2',
    summary: 'Conducting structured surveys, public opinion research, voter feedback studies and constituency-level assessments.',
    summaryHi: 'संरचित सर्वेक्षण, जनमत शोध, मतदाता प्रतिक्रिया अध्ययन और निर्वाचन क्षेत्र स्तरीय आकलन।',
    details: 'Research is fundamental to understanding political environments and public perspectives.',
    detailsHi: 'राजनीतिक वातावरण और जनभावना को समझने के लिए गहन अनुसंधान आधारशिला है।',
    deliverables: [
      'Public opinion surveys',
      'Constituency-level research',
      'Voter feedback studies',
      'Political perception research',
      'Candidate assessment surveys',
      'Governance and public issue assessments',
      'Pre-election and post-election studies',
      'Exit poll research, subject to applicable legal requirements'
    ],
    deliverablesHi: [
      'जनमत सर्वेक्षण (ओपिनियन पोल)',
      'निर्वाचन क्षेत्र स्तरीय अनुसंधान',
      'मतदाता प्रतिक्रिया अध्ययन',
      'राजनीतिक धारणा अनुसंधान',
      'प्रत्याशी मूल्यांकन सर्वेक्षण',
      'शासन एवं जन-मुद्दों का आकलन',
      'चुनाव-पूर्व और चुनाव-पश्चात अध्ययन',
      'लागू कानूनी प्रावधानों के अधीन एग्जिट पोल शोध'
    ]
  },
  {
    id: '03',
    num: '03',
    title: 'Data Analytics & Political Intelligence',
    titleHi: 'डेटा एनालिटिक्स एवं राजनीतिक विश्लेषण',
    icon: 'database',
    summary: 'Transforming raw information into meaningful insights through data collection, verification, analysis and reporting.',
    summaryHi: 'डेटा संग्रह, सत्यापन, विश्लेषण और रिपोर्टिंग के माध्यम से जानकारी को उपयोगी अंतर्दृष्टि में बदलना।',
    details: 'We transform collected information into structured databases, meaningful analysis and actionable insights.',
    detailsHi: 'हम एकत्रित जानकारी को व्यवस्थित डेटाबेस, सार्थक विश्लेषण और प्रभावी रणनीतिक अंतर्दृष्टि में परिवर्तित करते हैं।',
    deliverables: [
      'Data collection and processing',
      'Data cleaning and verification',
      'Booth-level data analysis',
      'Constituency database management',
      'Survey data analytics',
      'Research dashboards',
      'Data visualisation and reporting',
      'Information management systems'
    ],
    deliverablesHi: [
      'डेटा संग्रह एवं प्रोसेसिंग',
      'डेटा क्लीनिंग और सत्यापन',
      'बूथ-स्तरीय डेटा विश्लेषण',
      'निर्वाचन क्षेत्र डेटाबेस प्रबंधन',
      'सर्वे डेटा एनालिटिक्स',
      'रिसर्च डैशबोर्ड',
      'डेटा विज़ुअलाइज़ेशन और रिपोर्टिंग',
      'सूचना प्रबंधन प्रणाली'
    ]
  },
  {
    id: '04',
    num: '04',
    title: 'Ground Operations & Booth Management',
    titleHi: 'जमीनी स्तर पर संचालन एवं बूथ प्रबंधन',
    icon: 'users',
    summary: 'Building operational capabilities through field teams, booth-level research, volunteer coordination and constituency-level execution.',
    summaryHi: 'फील्ड टीमों, बूथ-स्तरीय शोध, स्वयंसेवक समन्वय और जमीनी क्रियान्वयन से संगठनात्मक क्षमता निर्माण।',
    details: 'We support large-scale ground operations through structured planning, professional manpower and field-level coordination.',
    detailsHi: 'हम संरचित योजना, पेशेवर जनशक्ति और जमीनी समन्वय के माध्यम से बड़े पैमाने पर फील्ड संचालन में सहायता करते हैं।',
    deliverables: [
      'Ground team deployment',
      'Booth-level organisational research',
      'Field activity coordination',
      'Volunteer network management',
      'Local stakeholder research',
      'Field monitoring and reporting',
      'Constituency-level operational support'
    ],
    deliverablesHi: [
      'जमीनी टीम की तैनाती',
      'बूथ-स्तरीय संगठनात्मक अनुसंधान',
      'फील्ड गतिविधि समन्वय',
      'स्वयंसेवक नेटवर्क प्रबंधन',
      'स्थानीय हितधारक अनुसंधान',
      'फील्ड निगरानी और रिपोर्टिंग',
      'निर्वाचन क्षेत्र स्तरीय संचालन सहयोग'
    ]
  },
  {
    id: '05',
    num: '05',
    title: 'Media & Digital Communication',
    titleHi: 'मीडिया एवं डिजिटल कम्युनिकेशन',
    icon: 'sparkles',
    summary: 'Delivering digital media strategies, content development, creative production, social media management and media monitoring.',
    summaryHi: 'डिजिटल मीडिया रणनीति, कंटेंट विकास, क्रिएटिव प्रोडक्शन, सोशल मीडिया प्रबंधन और मीडिया मॉनिटरिंग।',
    details: 'We provide integrated digital communication and media management services.',
    detailsHi: 'हम एकीकृत डिजिटल संचार और मीडिया प्रबंधन सेवाएँ प्रदान करते हैं।',
    deliverables: [
      'Social media management',
      'Digital campaign planning',
      'Content strategy and development',
      'Graphic design and creative production',
      'Video editing and production',
      'Media monitoring',
      'Digital reputation and communication assessment',
      'Performance reporting & narrative buildup'
    ],
    deliverablesHi: [
      'सोशल मीडिया प्रबंधन',
      'डिजिटल अभियान योजना',
      'कंटेंट रणनीति एवं विकास',
      'ग्राफिक डिज़ाइन और क्रिएटिव प्रोडक्शन',
      'वीडियो एडिटिंग एवं प्रोडक्शन',
      'मीडिया मॉनिटरिंग',
      'डिजिटल छवि एवं संचार आकलन',
      'प्रदर्शन रिपोर्टिंग एवं नैरेटिव निर्माण'
    ]
  },
  {
    id: '06',
    num: '06',
    title: 'War Room & Campaign Management',
    titleHi: 'वॉर रूम एवं अभियान प्रबंधन',
    icon: 'shield',
    summary: 'Establishing structured monitoring systems, centralised coordination and campaign execution frameworks.',
    summaryHi: 'प्रभावी क्रियान्वयन हेतु संरचित निगरानी प्रणाली, केंद्रीकृत समन्वय और अभियान प्रबंधन ढांचा।',
    details: 'We establish structured campaign monitoring and coordination systems to support effective project execution.',
    detailsHi: 'हम प्रभावी परियोजना क्रियान्वयन के लिए व्यवस्थित अभियान निगरानी और समन्वय प्रणाली स्थापित करते हैं।',
    deliverables: [
      'War room planning and setup',
      'Centralised campaign coordination',
      'Daily activity monitoring',
      'Field reporting systems',
      'Campaign progress tracking',
      'Issue monitoring and escalation',
      'Strategic review and reporting'
    ],
    deliverablesHi: [
      'वॉर रूम योजना एवं स्थापना',
      'केंद्रीकृत अभियान समन्वय',
      'दैनिक गतिविधि निगरानी',
      'फील्ड रिपोर्टिंग सिस्टम',
      'अभियान प्रगति ट्रैकिंग',
      'मुद्दा निगरानी और त्वरित समाधान',
      'रणनीतिक समीक्षा और रिपोर्टिंग'
    ]
  },
  {
    id: '07',
    num: '07',
    title: 'PAN India Research & Manpower Solutions',
    titleHi: 'PAN India रिसर्च एवं मैनपावर सेवाएँ',
    icon: 'globe-2',
    summary: 'Deploying specialised research professionals, field investigators, survey executives and project teams across different regions of India.',
    summaryHi: 'भारत के विभिन्न क्षेत्रों में विशेषज्ञ शोधकर्ताओं, फील्ड अन्वेषकों, सर्वे अधिकारियों और प्रोजेक्ट टीमों की तैनाती।',
    details: 'We provide scalable research and manpower support for projects across different regions of India.',
    detailsHi: 'हम भारत के विभिन्न हिस्सों में परियोजनाओं के लिए स्केलेबल शोध और मैनपावर सहयोग प्रदान करते हैं।',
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
    ],
    deliverablesHi: [
      'CATI – कंप्यूटर असिस्टेड टेलीफोनिक इंटरव्यूइंग',
      'CAPI – कंप्यूटर असिस्टेड पर्सनल इंटरव्यूइंग',
      'आमने-सामने जमीनी सर्वेक्षण',
      'बड़े पैमाने पर डेटा संग्रह',
      'डेटा सत्यापन एवं गुणवत्ता नियंत्रण',
      'क्षेत्रीय भाषाओं की शोध टीमें',
      'सर्वे एग्जीक्यूटिव एवं फील्ड इन्वेस्टिगेटर',
      'परियोजना-आधारित मैनपावर तैनाती'
    ]
  }
];

export const whyChooseUsData = [
  {
    title: 'Integrated Political Consulting Solutions',
    titleHi: 'एकीकृत राजनीतिक परामर्श समाधान',
    desc: 'End-to-end alignment connecting ground research, high-level strategy, creative messaging, and field execution.',
    descHi: 'जमीनी शोध, उच्च-स्तरीय रणनीति, प्रभावी संदेश और फील्ड क्रियान्वयन का संपूर्ण समन्वय।'
  },
  {
    title: 'Research-Driven Strategic Planning',
    titleHi: 'शोध-आधारित रणनीतिक योजना',
    desc: 'Strategies anchored in empirical statistical evidence, local socio-political dynamics, and authentic voter sentiment.',
    descHi: 'सांख्यिकीय साक्ष्यों, स्थानीय सामाजिक-राजनीतिक समीकरणों और वास्तविक जनभावना पर आधारित रणनीतियाँ।'
  },
  {
    title: 'Strong Ground-Level Operational Capabilities',
    titleHi: 'मजबूत जमीनी संचालन क्षमता',
    desc: 'Established grassroot footprint with agile field teams ready for immediate constituency mobilization.',
    descHi: 'तत्काल निर्वाचन क्षेत्र मोबिलाइजेशन के लिए तैयार अनुभवी और सक्रिय जमीनी टीमें।'
  },
  {
    title: 'Data Collection & Quality Verification',
    titleHi: 'डेटा संग्रह एवं गुणवत्ता सत्यापन',
    desc: 'Strict multi-tier data cleaning protocols, audio auditing, and GPS-verified interviews to ensure pristine integrity.',
    descHi: 'डेटा की शुद्धता सुनिश्चित करने हेतु बहु-स्तरीय ऑडिट, ऑडियो जाँच और GPS-सत्यापित साक्षात्कार।'
  },
  {
    title: 'Regional Language Research Expertise',
    titleHi: 'क्षेत्रीय भाषाओं में शोध विशेषज्ञता',
    desc: 'Linguistically fluent investigators and moderators who understand colloquial cultural nuances across states.',
    descHi: 'विभिन्न राज्यों की स्थानीय बोलियों और सांस्कृतिक बारीकियों को समझने वाले दक्ष अन्वेषक।'
  },
  {
    title: 'Scalable PAN India Manpower Deployment',
    titleHi: 'पैन-इंडिया स्तर पर मैनपावर तैनाती',
    desc: 'Ability to deploy 500+ trained field executives and bilingual survey supervisors within 48 to 72 hours.',
    descHi: '48 से 72 घंटों के भीतर 500+ प्रशिक्षित फील्ड एग्जीक्यूटिव और पर्यवेक्षकों की तैनाती की क्षमता।'
  },
  {
    title: 'Technology-Enabled Monitoring & Reporting',
    titleHi: 'तकनीक-सक्षम निगरानी एवं रिपोर्टिंग',
    desc: 'Real-time telemetry, live war room dashboards, and continuous data pipelines from booth to strategy desk.',
    descHi: 'बूथ से रणनीति डेस्क तक रीयल-टाइम टेलीमेट्री और लाइव वॉर रूम डैशबोर्ड।'
  },
  {
    title: 'Customised Project Execution Frameworks',
    titleHi: 'अनुकूलित परियोजना क्रियान्वयन ढांचा',
    desc: 'Bespoke operational plans tailored to specific Vidhan Sabha, Lok Sabha, or regional institutional objectives.',
    descHi: 'विधानसभा, लोकसभा या क्षेत्रीय आवश्यकताओं के अनुरूप विशेष संचालन योजनाएँ।'
  }
];

export const expertiseData: ExpertiseItem[] = [
  {
    id: 'pol-intel',
    title: 'Political Intelligence',
    titleHi: 'राजनीतिक खुफिया एवं समझ',
    icon: 'eye',
    description: 'Understanding political environments through structured research and analytical assessments.',
    descriptionHi: 'संरचित अनुसंधान और विश्लेषणात्मक आकलन के माध्यम से राजनीतिक परिस्थितियों की गहरी समझ।',
    points: ['Constituency power dynamics', 'Caste & community equation mapping', 'Incumbency sentiment tracking'],
    pointsHi: ['निर्वाचन क्षेत्र के शक्ति समीकरण', 'जातीय व सामुदायिक समीकरण मानचित्रण', 'सत्ता-विरोधी/समर्थक भावना ट्रैकिंग']
  },
  {
    id: 'electoral-res',
    title: 'Electoral Research',
    titleHi: 'चुनावी अनुसंधान',
    icon: 'file-text',
    description: 'Conducting constituency-level studies, public opinion research and field assessments.',
    descriptionHi: 'निर्वाचन क्षेत्र स्तरीय अध्ययन, जनमत सर्वेक्षण और जमीनी मूल्यांकन का संचालन।',
    points: ['Representative sample design', 'Quantitative & qualitative surveys', 'Exit & opinion polling models'],
    pointsHi: ['प्रतिनिधि सैंपल डिज़ाइन', 'मात्रात्मक एवं गुणात्मक सर्वेक्षण', 'एग्जिट व ओपिनियन पोल मॉडल']
  },
  {
    id: 'data-analytics',
    title: 'Data & Analytics',
    titleHi: 'डेटा एवं एनालिटिक्स',
    icon: 'line-chart',
    description: 'Managing, processing and interpreting large-scale research datasets.',
    descriptionHi: 'बड़े पैमाने के शोध डेटासेट का प्रबंधन, प्रोसेसिंग और सटीक विश्लेषण।',
    points: ['Booth past-performance clustering', 'Voter turnout predictive models', 'Interactive intelligence dashboards'],
    pointsHi: ['पिछले बूथ प्रदर्शन की क्लस्टरिंग', 'मतदान प्रतिशत पूर्वानुमान मॉडल', 'इंटरैक्टिव इंटेलिजेंस डैशबोर्ड']
  },
  {
    id: 'grassroots-ops',
    title: 'Grassroots Operations',
    titleHi: 'जमीनी स्तर का संचालन',
    icon: 'map-pin',
    description: 'Supporting field-level coordination, constituency operations and booth-level assessments.',
    descriptionHi: 'फील्ड-स्तरीय समन्वय, निर्वाचन क्षेत्र संचालन और बूथ-स्तरीय आकलन में सहयोग।',
    points: ['Panna pramukh & booth committees', 'Volunteer onboarding & cadence', 'Micro-rally & door-to-door tracking'],
    pointsHi: ['पन्ना प्रमुख व बूथ समितियाँ', 'स्वयंसेवक समन्वय एवं कार्ययोजना', 'सूक्ष्म-रैली व घर-घर जनसंपर्क ट्रैकिंग']
  },
  {
    id: 'media-intel',
    title: 'Media Intelligence',
    titleHi: 'मीडिया इंटेलिजेंस',
    icon: 'radio',
    description: 'Monitoring media developments, analysing communication trends and supporting media strategies.',
    descriptionHi: 'मीडिया गतिविधियों की निगरानी, संचार रुझानों का विश्लेषण और मीडिया रणनीति निर्माण।',
    points: ['Digital narrative trend audits', 'Rapid response counter-framing', 'Multi-channel sentiment tracking'],
    pointsHi: ['डिजिटल नैरेटिव ट्रेंड ऑडिट', 'त्वरित प्रतिक्रिया (रैपिड रिस्पॉन्स)', 'मल्टी-चैनल जनभावना ट्रैकिंग']
  },
  {
    id: 'campaign-exec',
    title: 'Campaign Execution',
    titleHi: 'अभियान क्रियान्वयन',
    icon: 'check-circle-2',
    description: 'Integrating planning, manpower, coordination and performance monitoring.',
    descriptionHi: 'योजना, जनशक्ति, समन्वय और प्रदर्शन निगरानी का एकीकृत और प्रभावी संचालन।',
    points: ['Central war room command center', 'Candidate logistics & tour cadence', 'E-day mobilization playbook'],
    pointsHi: ['केंद्रीय वॉर रूम कमांड सेंटर', 'प्रत्याशी प्रवास व कार्यक्रम समन्वय', 'मतदान दिवस (E-day) प्रबंधन']
  }
];

export const methodologyData: MethodologyStep[] = [
  {
    step: '01',
    code: 'DISCOVERY',
    codeHi: 'खोज एवं आकलन',
    title: 'Discovery & Assessment',
    titleHi: 'परियोजना समझ एवं आकलन',
    description: 'Understanding project objectives, requirements, geography, local socio-political dynamics, and operational challenges.',
    descriptionHi: 'परियोजना के उद्देश्यों, आवश्यकताओं, भौगोलिक स्थिति, स्थानीय समीकरणों और चुनौतियों को समझना।',
    keyAction: 'Constituency & Stakeholder Scoping',
    keyActionHi: 'क्षेत्र व हितधारक विश्लेषण'
  },
  {
    step: '02',
    code: 'RESEARCH',
    codeHi: 'अनुसंधान',
    title: 'Research & Intelligence',
    titleHi: 'शोध एवं सूचना संग्रह',
    description: 'Conducting ground field research, structured questionnaires, sample stratification, and public opinion surveys.',
    descriptionHi: 'जमीनी शोध, संरचित प्रश्नावली, सैंपल डिज़ाइन और जनमत सर्वेक्षणों का संचालन।',
    keyAction: 'CAPI & CATI Field Data Gathering',
    keyActionHi: 'CAPI एवं CATI फील्ड डेटा संग्रह'
  },
  {
    step: '03',
    code: 'ANALYTICS',
    codeHi: 'विश्लेषण',
    title: 'Data Processing & Analysis',
    titleHi: 'डेटा प्रोसेसिंग एवं विश्लेषण',
    description: 'Validating information, algorithmic data cleaning, organizing booth datasets and developing predictive insights.',
    descriptionHi: 'जानकारी का सत्यापन, डेटा क्लीनिंग, बूथ डेटाबेस प्रबंधन और सटीक निष्कर्ष तैयार करना।',
    keyAction: 'Multi-Tier Quality Control',
    keyActionHi: 'बहु-स्तरीय गुणवत्ता नियंत्रण'
  },
  {
    step: '04',
    code: 'STRATEGY',
    codeHi: 'रणनीति',
    title: 'Strategic Planning',
    titleHi: 'रणनीतिक योजना निर्माण',
    description: 'Preparing customised strategies, operational plans, messaging architecture, and booth-level mobilization roadmaps.',
    descriptionHi: 'अनुकूलित रणनीतियाँ, संचालन योजनाएँ, संदेश निर्माण और बूथ-स्तरीय रोडमैप तैयार करना।',
    keyAction: 'Bespoke Campaign Architecture',
    keyActionHi: 'विशेष अभियान रणनीति'
  },
  {
    step: '05',
    code: 'OPERATIONS',
    codeHi: 'क्रियान्वयन',
    title: 'Deployment & Execution',
    titleHi: 'तैनाती एवं क्रियान्वयन',
    description: 'Mobilising professional teams, establishing centralized war room coordination, and executing grassroots activities.',
    descriptionHi: 'पेशेवर टीमों की तैनाती, केंद्रीकृत वॉर रूम समन्वय और जमीनी अभियानों का संचालन।',
    keyAction: 'On-Ground Team Mobilization',
    keyActionHi: 'जमीनी टीम का सक्रिय संचालन'
  },
  {
    step: '06',
    code: 'EVALUATION',
    codeHi: 'मूल्यांकन',
    title: 'Monitoring & Evaluation',
    titleHi: 'निगरानी एवं मूल्यांकन',
    description: 'Tracking daily milestones, conducting ongoing quality checks, and delivering structured performance reports.',
    descriptionHi: 'दैनिक लक्ष्यों की ट्रैकिंग, निरंतर गुणवत्ता जाँच और संरचित प्रदर्शन रिपोर्ट प्रदान करना।',
    keyAction: 'Real-Time Impact Review',
    keyActionHi: 'रीयल-टाइम प्रभाव समीक्षा'
  }
];

export const projectsData: ProjectItem[] = [
  {
    id: 'proj-1',
    category: 'surveys',
    categoryLabel: 'Constituency Assessment',
    categoryLabelHi: 'निर्वाचन क्षेत्र आकलन',
    scope: 'Vidhan Sabha',
    scopeHi: 'विधानसभा',
    title: 'Assembly-Level Ground Perception Studies',
    titleHi: 'विधानसभा-स्तरीय जमीनी धारणा अध्ययन',
    description: 'Structured face-to-face sample surveys conducted across 40+ assembly constituencies evaluating anti-incumbency, candidate favorability, and welfare delivery.',
    descriptionHi: '40+ विधानसभा क्षेत्रों में सत्ता-विरोधी लहर, प्रत्याशी लोकप्रियता और जनकल्याणकारी योजनाओं पर आमने-सामने सैंपल सर्वे।',
    metric: '65,000+ Sample Interviews',
    metricHi: '65,000+ सैंपल साक्षात्कार',
    status: 'Delivered',
    statusHi: 'पूर्ण'
  },
  {
    id: 'proj-2',
    category: 'manpower',
    categoryLabel: 'PAN India Manpower',
    categoryLabelHi: 'पैन-इंडिया मैनपावर',
    scope: 'Multi-State Deployment',
    scopeHi: 'बहु-राज्य तैनाती',
    title: 'Large-Scale Field Investigator Mobilization',
    titleHi: 'बड़े पैमाने पर फील्ड अन्वेषकों की तैनाती',
    description: 'Rapid deployment of 500+ verified survey executives and bilingual supervisors across Northern and Western states within 72 hours of project signoff.',
    descriptionHi: '72 घंटों के भीतर उत्तरी और पश्चिमी राज्यों में 500+ सत्यापित सर्वे अधिकारियों एवं पर्यवेक्षकों की त्वरित तैनाती।',
    metric: '500+ On-Ground Staff',
    metricHi: '500+ फील्ड स्टाफ',
    status: 'Completed',
    statusHi: 'संपन्न'
  },
  {
    id: 'proj-3',
    category: 'data',
    categoryLabel: 'Analytics & Intelligence',
    categoryLabelHi: 'एनालिटिक्स एवं इंटेलिजेंस',
    scope: 'Constituency Suite',
    scopeHi: 'बूथ डेटा सूट',
    title: 'Booth-Level Voter Profiling & Dashboard',
    titleHi: 'बूथ-स्तरीय मतदाता प्रोफाइलिंग एवं डैशबोर्ड',
    description: 'Integration of 1,200+ polling booth voting histories with current demographic assessments and live visualization dashboards for core strategy rooms.',
    descriptionHi: '1,200+ मतदान केंद्रों के ऐतिहासिक डेटा को वर्तमान जनसांख्यिकी के साथ जोड़कर लाइव रणनीति डैशबोर्ड निर्माण।',
    metric: '1,200+ Booths Mapped',
    metricHi: '1,200+ बूथ मैप किए गए',
    status: 'Active',
    statusHi: 'सक्रिय'
  },
  {
    id: 'proj-4',
    category: 'surveys',
    categoryLabel: 'Telephonic Polling',
    categoryLabelHi: 'टेलीफोनिक सर्वे',
    scope: 'Statewide Coverage',
    scopeHi: 'राज्यव्यापी कवरेज',
    title: 'CATI Telephonic Sentiment Tracking',
    titleHi: 'CATI टेलीफोनिक जनभावना ट्रैकिंग',
    description: 'Multi-wave telephonic polling across 5 regional dialects with instant audio quality audits, assessing real-time reaction to newly declared policies.',
    descriptionHi: '5 क्षेत्रीय बोलियों में त्वरित ऑडियो ऑडिट के साथ बहु-चरणीय टेलीफोनिक सर्वे और नीतिगत प्रतिक्रिया आकलन।',
    metric: '150,000+ Calls Completed',
    metricHi: '1,50,000+ कॉल पूर्ण',
    status: 'Delivered',
    statusHi: 'पूर्ण'
  },
  {
    id: 'proj-5',
    category: 'campaign',
    categoryLabel: 'War Room Command',
    categoryLabelHi: 'वॉर रूम कमांड',
    scope: '24/7 Operations',
    scopeHi: '24/7 संचालन',
    title: 'Centralized Campaign War Room Setup',
    titleHi: 'केंद्रीकृत अभियान वॉर रूम स्थापना',
    description: 'Physical and digital setup of command centers tracking daily field schedules, viral narrative trends, counter-misinformation, and candidate travel cadence.',
    descriptionHi: 'दैनिक फील्ड कार्यक्रम, वायरल नैरेटिव, भ्रामक सूचना खंडन और प्रत्याशी प्रवास की निगरानी हेतु कमांड सेंटर।',
    metric: 'Daily Leadership Reports',
    metricHi: 'दैनिक नेतृत्व रिपोर्ट',
    status: 'Standard',
    statusHi: 'मानक'
  },
  {
    id: 'proj-6',
    category: 'manpower',
    categoryLabel: 'Quality Audit',
    categoryLabelHi: 'गुणवत्ता ऑडिट',
    scope: 'Field Verification',
    scopeHi: 'फील्ड सत्यापन',
    title: 'High-Integrity Ground Data Verification',
    titleHi: 'उच्च-शुद्धता जमीनी डेटा सत्यापन',
    description: 'Independent audit and telephonic back-check protocols on large third-party datasets, purging invalid submissions and certifying clean insights.',
    descriptionHi: 'बड़े डेटासेट पर स्वतंत्र ऑडिट और टेलीफोनिक बैक-चेक प्रोटोकॉल द्वारा अमान्य प्रविष्टियों को हटाना।',
    metric: '99.4% Accuracy Target',
    metricHi: '99.4% सटीकता लक्ष्य',
    status: 'Continuous',
    statusHi: 'निरंतर'
  },
  {
    id: 'proj-7',
    category: 'surveys',
    categoryLabel: 'Public Opinion',
    categoryLabelHi: 'जनमत अध्ययन',
    scope: 'Lok Sabha & Regional',
    scopeHi: 'लोकसभा एवं क्षेत्रीय',
    title: 'Voter Sentiment & Public Issue Assessments',
    titleHi: 'मतदाता भावना एवं जन-मुद्दा आकलन',
    description: 'Comprehensive research investigating local infrastructure, economic concerns, and caste coalitions across key parliamentary constituencies.',
    descriptionHi: 'प्रमुख संसदीय क्षेत्रों में स्थानीय बुनियादी ढांचे, आर्थिक मुद्दों और सामाजिक समीकरणों पर गहन शोध।',
    metric: '25+ Key Lok Sabha Seats',
    metricHi: '25+ प्रमुख लोकसभा सीटें',
    status: 'Delivered',
    statusHi: 'पूर्ण'
  },
  {
    id: 'proj-8',
    category: 'data',
    categoryLabel: 'Digital Analytics',
    categoryLabelHi: 'डिजिटल एनालिटिक्स',
    scope: 'Social & Narrative',
    scopeHi: 'सोशल एवं नैरेटिव',
    title: 'Digital Communication & Narrative Buildup',
    titleHi: 'डिजिटल संचार एवं नैरेटिव निर्माण',
    description: 'End-to-end social media strategy, graphic production, regional video campaigns, and digital perception audits during high-stakes election cycles.',
    descriptionHi: 'चुनावी चक्र के दौरान सोशल मीडिया रणनीति, ग्राफिक्स, क्षेत्रीय वीडियो अभियान और डिजिटल छवि ऑडिट।',
    metric: '35M+ Digital Reach',
    metricHi: '3.5 करोड़+ डिजिटल पहुंच',
    status: 'Completed',
    statusHi: 'संपन्न'
  },
  {
    id: 'proj-9',
    category: 'campaign',
    categoryLabel: 'Grassroots Ops',
    categoryLabelHi: 'जमीनी संचालन',
    scope: 'Booth Management',
    scopeHi: 'बूथ प्रबंधन',
    title: 'Micro-Booth Volunteer Coordination Network',
    titleHi: 'सूक्ष्म-बूथ स्वयंसेवक समन्वय नेटवर्क',
    description: 'Structured ground-level volunteer onboarding, booth committee formation, and voter turnout management protocols on polling day.',
    descriptionHi: 'मतदान दिवस पर मतदाता संपर्क और बूथ समितियों के गठन हेतु संरचित जमीनी स्वयंसेवक नेटवर्क।',
    metric: '3,500+ Booths Covered',
    metricHi: '3,500+ बूथ कवर',
    status: 'Delivered',
    statusHi: 'पूर्ण'
  }
];

export const careerRolesData: CareerRole[] = [
  {
    id: 'role-1',
    title: 'Political Consultant',
    titleHi: 'राजनीतिक सलाहकार (पॉलिटिकल कंसल्टेंट)',
    dept: 'Strategy',
    deptLabel: 'Strategy',
    deptLabelHi: 'रणनीति',
    type: 'Full-Time',
    typeHi: 'पूर्णकालिक',
    location: 'New Delhi / Regional Deployment',
    locationHi: 'नई दिल्ली / क्षेत्रीय तैनाती',
    description: 'Develop constituency assessment plans, coordinate campaign managers, analyze local political dynamics, and prepare candidate briefings.',
    descriptionHi: 'निर्वाचन क्षेत्र आकलन योजना बनाना, अभियान प्रबंधकों के साथ समन्वय करना और स्थानीय राजनीतिक विश्लेषण तैयार करना।',
    requirements: ['2+ years political consulting experience', 'Strong Hindi & English communication', 'Experience with election cycles']
  },
  {
    id: 'role-2',
    title: 'Research Associate / Senior RA',
    titleHi: 'रिसर्च एसोसिएट / सीनियर आरए',
    dept: 'Research',
    deptLabel: 'Research & Surveys',
    deptLabelHi: 'अनुसंधान एवं सर्वे',
    type: 'Full-Time',
    typeHi: 'पूर्णकालिक',
    location: 'State Capitals / On-Site',
    locationHi: 'राज्य राजधानियाँ / ऑन-साइट',
    description: 'Design survey tools and structured questionnaires, lead Focus Group Discussions (FGDs), supervise field quotas, and synthesize research reports.',
    descriptionHi: 'सर्वे प्रश्नावली डिज़ाइन करना, फोकस ग्रुप चर्चा (FGD) का नेतृत्व करना और शोध रिपोर्ट संकलित करना।',
    requirements: ['Master in Social Sciences / Public Policy', 'Survey methodology expertise', 'Experience with FGDs & KIIs']
  },
  {
    id: 'role-3',
    title: 'Data Analyst',
    titleHi: 'डेटा एनालिस्ट',
    dept: 'Analytics',
    deptLabel: 'Data Analytics',
    deptLabelHi: 'डेटा एनालिटिक्स',
    type: 'Full-Time',
    typeHi: 'पूर्णकालिक',
    location: 'Hybrid / Central Office',
    locationHi: 'हाइब्रिड / केंद्रीय कार्यालय',
    description: 'Process survey datasets with Python/R/SQL, manage booth databases, build regression models on voting history, and create interactive BI dashboards.',
    descriptionHi: 'Python/SQL के साथ सर्वे डेटा प्रोसेस करना, बूथ डेटाबेस संभालना और इंटरैक्टिव डैशबोर्ड बनाना।',
    requirements: ['Proficiency in Python, SQL, Tableau / PowerBI', 'Experience with large survey datasets', 'Knowledge of electoral data']
  },
  {
    id: 'role-4',
    title: 'Campaign Manager',
    titleHi: 'अभियान प्रबंधक (कैंपेन मैनेजर)',
    dept: 'Strategy',
    deptLabel: 'Strategy',
    deptLabelHi: 'रणनीति',
    type: 'Full-Time',
    typeHi: 'पूर्णकालिक',
    location: 'Assembly Field HQ',
    locationHi: 'विधानसभा फील्ड मुख्यालय',
    description: 'Oversee day-to-day candidate scheduling, coordinate volunteer cadence, manage rally setups, and ensure seamless war room alignment.',
    descriptionHi: 'प्रत्याशी के दैनिक कार्यक्रम, स्वयंसेवक समन्वय, रैलियों की व्यवस्था और वॉर रूम तालमेल की देखरेख।',
    requirements: ['Demonstrated leadership in election campaigns', 'Ground crisis management skills', 'High availability during election phase']
  },
  {
    id: 'role-5',
    title: 'Ground Research Executive',
    titleHi: 'ग्राउंड रिसर्च एग्जीक्यूटिव',
    dept: 'Field',
    deptLabel: 'Field Operations',
    deptLabelHi: 'फील्ड संचालन',
    type: 'Project Based',
    typeHi: 'परियोजना-आधारित',
    location: 'Multiple Indian States',
    locationHi: 'विभिन्न भारतीय राज्य',
    description: 'Administer tablet-based CAPI surveys in villages and urban wards, record voter issues, adhere to sampling routes, and ensure high-integrity interviews.',
    descriptionHi: 'गाँवों और शहरी वार्डों में टैबलेट-आधारित CAPI सर्वे करना, मतदाता मुद्दे दर्ज करना और सैंपल मार्गों का पालन करना।',
    requirements: ['Fluency in local state language', 'Familiarity with CAPI apps', 'Integrity and discipline in field surveying']
  },
  {
    id: 'role-6',
    title: 'Social Media Manager',
    titleHi: 'सोशल मीडिया मैनेजर',
    dept: 'Media',
    deptLabel: 'Media & Creative',
    deptLabelHi: 'मीडिया एवं क्रिएटिव',
    type: 'Full-Time',
    typeHi: 'पूर्णकालिक',
    location: 'New Delhi / Central Desk',
    locationHi: 'नई दिल्ली / सेंट्रल डेस्क',
    description: 'Manage digital campaign handles, craft viral political narratives, supervise paid promotion strategies, and monitor trending socio-political debates.',
    descriptionHi: 'डिजिटल अभियान हैंडल संभालना, प्रभावी राजनीतिक नैरेटिव तैयार करना और ट्रेंडिंग बहसों की निगरानी करना।',
    requirements: ['Proven track record managing political or public affairs accounts', 'Deep understanding of meme culture & regional narratives']
  },
  {
    id: 'role-7',
    title: 'Research Analyst',
    titleHi: 'रिसर्च एनालिस्ट',
    dept: 'Research',
    deptLabel: 'Research & Surveys',
    deptLabelHi: 'अनुसंधान एवं सर्वे',
    type: 'Full-Time',
    typeHi: 'पूर्णकालिक',
    location: 'New Delhi HQ',
    locationHi: 'नई दिल्ली मुख्यालय',
    description: 'Conduct secondary research on constituency demographics, past voting patterns, local welfare schemes, and candidate track records.',
    descriptionHi: 'निर्वाचन क्षेत्र जनसांख्यिकी, पिछले मतदान पैटर्न, स्थानीय योजनाओं और प्रत्याशी ट्रैक रिकॉर्ड पर शोध।',
    requirements: ['Strong analytical writing', 'Comfortable working with electoral statistical publications and Census datasets']
  },
  {
    id: 'role-8',
    title: 'Media Analyst',
    titleHi: 'मीडिया एनालिस्ट',
    dept: 'Media',
    deptLabel: 'Media & Creative',
    deptLabelHi: 'मीडिया एवं क्रिएटिव',
    type: 'Full-Time',
    typeHi: 'पूर्णकालिक',
    location: 'New Delhi',
    locationHi: 'नई दिल्ली',
    description: 'Monitor television news, print coverage, and digital forums across regions to provide daily media intelligence dossiers for leadership.',
    descriptionHi: 'टीवी, प्रिंट और डिजिटल मीडिया कवरेज की निगरानी कर नेतृत्व के लिए दैनिक मीडिया इंटेलिजेंस रिपोर्ट तैयार करना।',
    requirements: ['Bilingual fluency', 'Fast synthesis skills', 'Keen political acumen']
  },
  {
    id: 'role-9',
    title: 'Content Writer (Hindi & English)',
    titleHi: 'कंटेंट राइटर (हिन्दी एवं अंग्रेजी)',
    dept: 'Media',
    deptLabel: 'Media & Creative',
    deptLabelHi: 'मीडिया एवं क्रिएटिव',
    type: 'Full-Time',
    typeHi: 'पूर्णकालिक',
    location: 'New Delhi HQ',
    locationHi: 'नई दिल्ली मुख्यालय',
    description: 'Draft punchy political speeches, campaign manifestos, press releases, social media copy, and regional pamphlets.',
    descriptionHi: 'प्रभावशाली राजनीतिक भाषण, घोषणापत्र, प्रेस विज्ञप्ति, सोशल मीडिया कॉपी और क्षेत्रीय सामग्री लिखना।',
    requirements: ['Exceptional written Hindi & English', 'Ability to match tone to diverse voter demographics']
  },
  {
    id: 'role-10',
    title: 'Graphic Designer',
    titleHi: 'ग्राफिक डिज़ाइनर',
    dept: 'Media',
    deptLabel: 'Media & Creative',
    deptLabelHi: 'मीडिया एवं क्रिएटिव',
    type: 'Full-Time',
    typeHi: 'पूर्णकालिक',
    location: 'Central Creative Studio',
    locationHi: 'सेंट्रल क्रिएटिव स्टूडियो',
    description: 'Design high-impact election posters, infographics, social media carousels, candidate brand identities, and campaign collateral.',
    descriptionHi: 'चुनावी पोस्टर, इन्फोग्राफिक्स, सोशल मीडिया क्रिएटिव और अभियान प्रचार सामग्री डिज़ाइन करना।',
    requirements: ['Proficiency in Adobe Suite, Illustrator, Photoshop, Figma', 'Strong portfolio of political / editorial graphics']
  },
  {
    id: 'role-11',
    title: 'Video Editor & Motion Designer',
    titleHi: 'वीडियो एडिटर एवं मोशन डिज़ाइनर',
    dept: 'Media',
    deptLabel: 'Media & Creative',
    deptLabelHi: 'मीडिया एवं क्रिएटिव',
    type: 'Full-Time',
    typeHi: 'पूर्णकालिक',
    location: 'Central Creative Studio',
    locationHi: 'सेंट्रल क्रिएटिव स्टूडियो',
    description: 'Edit fast-paced campaign reels, candidate documentary shorts, ground interview clips, and broadcast-ready advertisements.',
    descriptionHi: 'प्रभावशाली अभियान रील्स, डॉक्यूमेंट्री शॉर्ट्स, ग्राउंड इंटरव्यू क्लिप और प्रसारण विज्ञापन संपादित करना।',
    requirements: ['Premiere Pro, After Effects, DaVinci Resolve', 'Strong sense of pacing, music, and emotional storytelling']
  },
  {
    id: 'role-12',
    title: 'Project Coordinator',
    titleHi: 'प्रोजेक्ट कोऑर्डिनेटर',
    dept: 'Management',
    deptLabel: 'Management',
    deptLabelHi: 'प्रबंधन',
    type: 'Full-Time',
    typeHi: 'पूर्णकालिक',
    location: 'Regional Desks',
    locationHi: 'क्षेत्रीय डेस्क',
    description: 'Maintain field schedules, track manpower logistics, coordinate between central war rooms and district supervisors, and manage project timelines.',
    descriptionHi: 'फील्ड शेड्यूल, मैनपावर लॉजिस्टिक्स और केंद्रीय वॉर रूम व जिला पर्यवेक्षकों के बीच समयबद्ध समन्वय।',
    requirements: ['Strong organizational & multitasking skills', 'Excel/Sheets proficiency', 'Prior agency or campaign coordination experience']
  },
  {
    id: 'role-13',
    title: 'Survey Executive (CATI / CAPI)',
    titleHi: 'सर्वे एग्जीक्यूटिव (CATI / CAPI)',
    dept: 'Field',
    deptLabel: 'Field Operations',
    deptLabelHi: 'फील्ड संचालन',
    type: 'Contract / Project',
    typeHi: 'अनुबंध / परियोजना',
    location: 'PAN India State Desks',
    locationHi: 'पैन-इंडिया राज्य डेस्क',
    description: 'Conduct telephonic voter interviews with high accuracy and empathy, adhere to research protocols, and verify voter demographics.',
    descriptionHi: 'शोध प्रोटोकॉल का पालन करते हुए सटीकता से टेलीफोनिक एवं व्यक्तिगत मतदाता साक्षात्कार आयोजित करना।',
    requirements: ['Clear telephonic speaking skills', 'Regional dialect proficiency', 'Basic computer/tablet operation skills']
  }
];

export const whyWorkWithKRAC = [
  {
    title: 'Professional Learning Environment',
    titleHi: 'पेशेवर शिक्षण वातावरण',
    desc: 'Work alongside premier political scientists, senior consultants, and data analysts on high-stakes national and state projects.',
    descHi: 'राष्ट्रीय एवं राज्य स्तरीय परियोजनाओं पर अनुभवी राजनीतिक विश्लेषकों और डेटा विशेषज्ञों के साथ काम करने का अवसर।'
  },
  {
    title: 'Exposure to Diverse Research Projects',
    titleHi: 'विविध शोध परियोजनाओं का अनुभव',
    desc: 'Engage with multifaceted challenges spanning Vidhan Sabha elections, Lok Sabha elections, public policy assessments, and governance audits.',
    descHi: 'विधानसभा व लोकसभा चुनावों, सार्वजनिक नीति आकलन और शासन ऑडिट से जुड़ी बहुआयामी चुनौतियों पर कार्य।'
  },
  {
    title: 'Opportunities Across Multiple States',
    titleHi: 'विभिन्न राज्यों में कार्य के अवसर',
    desc: 'PAN India operations offering real field exposure to diverse cultural, linguistic, and electoral terrains across India.',
    descHi: 'भारत के विभिन्न सांस्कृतिक, भाषाई और चुनावी क्षेत्रों में प्रत्यक्ष जमीनी अनुभव प्राप्त करने का अवसर।'
  },
  {
    title: 'Collaborative Working Culture',
    titleHi: 'सहयोगात्मक कार्य संस्कृति',
    desc: 'A merit-based, flat structure where creative ideas and data-driven insights are valued and rapidly put into action.',
    descHi: 'योग्यता-आधारित कार्य संस्कृति जहाँ रचनात्मक विचारों और डेटा-आधारित अंतर्दृष्टि को त्वरित क्रियान्वयन मिलता है।'
  },
  {
    title: 'Professional Development Opportunities',
    titleHi: 'व्यावसायिक विकास के अवसर',
    desc: 'Continuous training in modern statistical tools, GIS mapping, qualitative research methodology, and strategic communication.',
    descHi: 'आधुनिक सांख्यिकीय उपकरणों, GIS मैपिंग, शोध पद्धति और रणनीतिक संचार में निरंतर प्रशिक्षण।'
  },
  {
    title: 'Exposure to Strategic & Operational Assignments',
    titleHi: 'रणनीतिक एवं संचालन दायित्वों का अनुभव',
    desc: 'Direct visibility into how ground research informs state-level political strategy, candidate campaigns, and leadership decisions.',
    descHi: 'यह प्रत्यक्ष अनुभव कि जमीनी शोध किस प्रकार राज्य-स्तरीय राजनीतिक रणनीति और नेतृत्व निर्णयों को दिशा देता है।'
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
