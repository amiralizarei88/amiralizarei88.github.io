/**
 * ALL biography text, roles, project titles/descriptions/statuses/tags/links,
 * certificate facts, chapter reflections, full essays, skills, formulas and
 * copyright copy below are preserved verbatim from https://amiralizarei88.github.io/
 * and its linked project/essay pages (audited and archived before redesign).
 */

export const identity = {
  name: 'Amirali Zarei',
  brandName: 'AMIRALI ZAREI',
  initials: 'A.Z',
  siteUrl: 'https://amiralizarei88.github.io/',
  github: 'https://github.com/amiralizarei88',
  email: 'amirali.zarei.88.ir@gmail.com',
  emailHref: 'mailto:amirali.zarei.88.ir@gmail.com',
  gradeLabel: '12th Grade — Math & Physics Track',
  role: 'High School Student & Aspiring Industrial Engineer',
  heroBio:
    '12th-grade Math & Physics student with a deep passion for analytical problem-solving, algorithm development, and systems engineering. Preparing for higher education in Industrial Engineering and Logistics & Supply Chain.',
  heroFocus: ['Python programming', 'AI concepts', 'Systems thinking', 'Industrial Engineering'],
  aboutLabel: '01 / About',
  aboutTitle: 'A structured, analytical mind',
  aboutBody:
    "I approach problems the way I approach physics: break them into components, find the underlying logic, and build toward a clean solution. That mindset drives everything I do — from optimizing how I study, to learning Python and building small digital tools, to preparing for global academic programs in Industrial Engineering and Logistics & Supply Chain. I care about continuous growth and structural thinking, and I'm always looking for the next system worth understanding or improving.",
  contactLabel: '05 / Contact',
  contactKicker: "Let's Connect",
  contactTitle: "LET'S BUILD SOMETHING MEANINGFUL.",
  contactSubtitle:
    'Open to discussions on technology, systems engineering, and academic collaborations.',
  copyright: '© 2026 Amirali Zarei. Built with precision.',
  formulas: ['E = mc²', 'F = ma', 'v = u + at', 'λ = h / p', '∮E·dA = Q/ε₀', 'ψ(x,t)'],
};

export const aboutParts = {
  lead: 'I approach problems the way I approach physics: ',
  phrases: [
    'break them into components',
    'find the underlying logic',
    'build toward a clean solution',
  ],
  between1: ', ',
  between2: ', and ',
  after: ". That mindset drives everything I do — from optimizing how I study, to learning Python and building small digital tools, to preparing for global academic programs in Industrial Engineering and Logistics & Supply Chain. I care about continuous growth and structural thinking, and I'm always looking for the next system worth understanding or improving.",
};

export const aboutSegments: { text: string; node?: number }[] = [
  { text: aboutParts.lead },
  { text: aboutParts.phrases[0], node: 0 },
  { text: aboutParts.between1 },
  { text: aboutParts.phrases[1], node: 1 },
  { text: aboutParts.between2 },
  { text: aboutParts.phrases[2], node: 2 },
  { text: aboutParts.after },
];

export interface ChapterNote {
  label: string;
  quote: string;
}

export interface Chapter {
  number: string;
  title: string;
  concepts: string;
  notes: ChapterNote[];
}

export interface ProjectItem {
  id: string;
  number: string;
  status: string;
  title: string;
  description: string;
  tags: string[];
  url: string | null;
  ctaLabel: string | null;
  readerKey?: 'cs50' | 'elements';
}

export const projects: ProjectItem[] = [
  {
    id: 'project-python',
    number: '01',
    status: 'Published',
    title: 'Python & Logic Algorithms — Harvard University',
    description:
      "Certificate, final project video, and code from CS50's Introduction to Programming with Python.",
    tags: ['Python', 'Algorithms', 'Problem Solving'],
    url: 'https://amiralizarei88.github.io/projects/python-cs50.html',
    ctaLabel: 'View Details',
    readerKey: 'cs50',
  },
  {
    id: 'project-jarvis',
    number: '02',
    status: 'Coming Soon',
    title: 'Jarvis — Personal AI Agent',
    description:
      "An agentic AI assistant I'm currently designing and building. Full write-up and demo will be published here in the coming days.",
    tags: ['AI Agents', 'In Development'],
    url: null,
    ctaLabel: null,
  },
  {
    id: 'project-elements',
    number: '03',
    status: 'Published',
    title: 'Elements of AI — University of Helsinki',
    description:
      'Certificate and chapter-by-chapter analytical reflections from the "Elements of AI" course by the University of Helsinki & Reaktor.',
    tags: ['AI Fundamentals', 'Ethics', 'Analytical Writing'],
    url: 'https://amiralizarei88.github.io/projects/elements-of-ai.html',
    ctaLabel: 'View Details',
    readerKey: 'elements',
  },
  {
    id: 'project-ganjifeh',
    number: '04',
    status: 'Published',
    title: 'Ganjifeh Card Collection',
    description:
      'A personal collection and research archive on Ganjifeh, the traditional Persian playing cards — covering their history, artistry, and how the game is played.',
    tags: ['Collection', 'History Research', 'Persian Culture'],
    url: 'https://amirali-collection.hashiyeh.workers.dev/',
    ctaLabel: 'Explore Collection',
  },
];

export const cs50Details = {
  courseTitle: 'Python & Logic Algorithms',
  subtitle: 'CS50P: Introduction to Programming with Python — Harvard University',
  lead: "Certificate, final project, and code — completed as part of Harvard's CS50P course.",
  story:
    "Python is where I turn analytical thinking into something that actually runs. Over nine problem sets and a final project, I moved from basic syntax to writing structured, tested, real-world programs — and it's become the main tool I use to explore ideas in math, logic, and data.",
  canBuildTitle: 'What I Can Build With It',
  capabilities: [
    'Functions & Control Flow',
    'File I/O & Data Processing',
    'Exception Handling',
    'Object-Oriented Programming',
    'Regular Expressions',
    'Unit Testing',
    'Working with Libraries & APIs',
    'Command-Line Programs',
  ],
  useNote:
    'I use these to build small tools that solve real problems for me — from automating repetitive tasks to prototyping the logic behind mathematical and physics-related ideas before turning them into something bigger.',
  certAlt: 'CS50P Certificate — Amirali Zarei',
  issuer: 'Harvard University (CS50)',
  verificationLabel: 'Verification ID',
  verificationId: 'e45550ea-6566-462b-9cef-0b69bcb50377',
  completionLabel: 'Completion Date',
  completionDate: '2026',
  scopeLabel: 'Course Scope',
  scope: 'Introduction to Programming with Python — 9 problem sets + final project',
  verifyLabel: 'Verify Certificate',
  verifyUrl: 'https://cs50.harvard.edu/certificates/e45550ea-6566-462b-9cef-0b69bcb50377',
  videoTitle: 'Final Project — Video Walkthrough',
  youtubeWatch: 'https://www.youtube.com/watch?v=p3opb0EcqPY',
  youtubeEmbed: 'https://www.youtube.com/embed/p3opb0EcqPY',
  codeTitle: 'Code',
  codeNote: 'All problem sets and the final project are on my GitHub profile.',
  githubLabel: 'View GitHub Profile',
};

export const elementsDetails = {
  issuerLine: 'University of Helsinki & Reaktor',
  detailTitle: 'Elements of AI — Certificate & Analytical Deep Dive',
  lead: 'A 2 ECTS credit course on the fundamentals and implications of artificial intelligence, with my own analysis and reflections on every chapter.',
  certAlt: 'Elements of AI Certificate — Amirali Zarei',
  issuer: 'University of Helsinki & MinnaLearn',
  verificationId: 'nsz1j2gvcn',
  completionDate: 'August 22, 2026',
  scope: '2 ECTS Credits — Elements of AI',
  verifyLabel: 'Verify Certificate',
  verifyUrl: 'https://certificates.mooc.fi/validate/nsz1j2gvcn',
  analysisTitle: 'Chapter-by-Chapter Analysis',
  analysisIntro: 'Six chapters, six sets of questions I sat with. Click any chapter to expand my reflections.',
  chapters: [
    {
      number: '01',
      title: 'What is AI?',
      concepts: 'Autonomy, Adaptivity, the Turing Test / Chinese Room',
      notes: [
        {
          label: 'My Definition',
          quote:
            'To me, AI is best defined as a system capable of making rational, human-like decisions in varying scenarios — acting precisely as a wise human would when facing similar context and constraints.',
        },
        {
          label: 'My Perspective on Consciousness',
          quote:
            "Consciousness is an unsolved concept even in human biology, making it challenging to define for machines. Machine intelligence shouldn't be viewed as absolute consciousness, but rather as an emergent intelligence derived from active behavioral simulation. We cannot dismiss its intelligence when it produces intelligent outcomes. After all, human knowledge isn't entirely innate either — we learn, adapt, and build intelligence continuously from our environment.",
        },
      ],
    },
    {
      number: '02',
      title: 'Problem Solving & Games',
      concepts: 'State Spaces, Search Algorithms, the Minimax Algorithm',
      notes: [
        {
          label: 'On Real-World State Spaces',
          quote:
            'Modeling real-world problems into state spaces is highly effective, but complex human decisions require having lived the human experience. When humans feed data to AI, there is a high chance of missing critical nuances or deeply subconscious factors that humans cannot easily articulate.',
        },
        {
          label: 'On Minimax & Human Irrationality',
          quote:
            'Minimax is designed for zero-sum environments where every player acts with pure rationality. However, real human decision-making is often emotional, unpredictable, and flawed. Applying Minimax to real-world human interactions falls short; we require far larger statistical and probabilistic models to account for human emotion and irrationality.',
        },
      ],
    },
    {
      number: '03',
      title: 'Uncertainty & Probability',
      concepts: "Probabilistic AI, Uncertainty Management, Bayes' Rule",
      notes: [
        {
          label: 'On Probabilistic Models',
          quote:
            "Transitioning from binary right/wrong outputs to probabilistic margins makes AI substantially more accurate. Accounting for a 20% margin of uncertainty ensures humans aren't surprised by unforeseen outcomes and forces us to consider every single variable.",
        },
        {
          label: 'On a Bayesian Mindset in Personal Life',
          quote:
            'I am highly adaptable, provided I reach a genuine conviction that a new approach is superior. If I am already satisfied with my current method, I do not take blind risks — I require clear evidence of higher efficiency before switching. However, if I am unsatisfied with a process, I readily embrace risks and update my approach.',
        },
      ],
    },
    {
      number: '04',
      title: 'Machine Learning',
      concepts: 'Supervised vs. Unsupervised Learning, Clustering, Overfitting',
      notes: [
        {
          label: 'On Unsupervised Data',
          quote:
            'Unsupervised learning bridges the gap created by expensive labeled data. By allowing AI to first discover structural patterns and clusters within vast amounts of cheap, unlabeled data, we drastically reduce our reliance on human-labeled datasets.',
        },
        {
          label: 'On Overfitting & Generalization',
          quote:
            'To prevent overfitting (memorization), the fundamental goal must shift from answering static questions to deep comprehension. Both humans and AI must be evaluated on entirely unseen edge cases and diverse variations to prove genuine understanding rather than simple memorization.',
        },
      ],
    },
    {
      number: '05',
      title: 'Neural Networks & Deep Learning',
      concepts: 'ANN Architectures, Deep Learning, the Black Box Dilemma',
      notes: [
        {
          label: 'On the Black Box Problem',
          quote:
            'In critical fields like medicine or legal decision-making, high accuracy alone is insufficient. We should not blindly trust a black-box model when even the most sophisticated systems can make inexplicable errors. Transparency is non-negotiable.',
        },
        {
          label: 'On Brain vs. Artificial Neural Networks',
          quote:
            'While both adjust connection weights through learning, the human brain generalizes remarkably fast from minimal data (e.g., seeing just a few examples) with minimal energy consumption, whereas artificial networks require massive datasets and computing power.',
        },
      ],
    },
    {
      number: '06',
      title: 'Ethics & Future Impact',
      concepts: 'Algorithmic Bias, Accountability, Societal Transformation',
      notes: [
        {
          label: 'On Error Liability',
          quote:
            'Attributing fault for AI errors is multifaceted: if an AI product explicitly guarantees safety and fails, the liability falls on the software developer and owning company. If an error occurs in an undefined, complex edge case where safety was never explicitly guaranteed, no single party is solely to blame — it represents a collective system risk across developers, companies, and users who acknowledged the implicit risks.',
        },
        {
          label: 'On the Future of AI & Jobs',
          quote:
            'AI is 100% an empowering tool rather than a replacement for human work. Without humans, AI systems are incomplete — they cannot truly step into human shoes, understand deep contextual nuance, or establish genuine human connection.',
        },
      ],
    },
  ] as Chapter[],
};

export interface EssayBullet {
  lead?: string;
  text: string;
}

export interface EssaySection {
  id: string;
  number: string;
  title: string;
  formula?: string;
  paragraphs: string[];
  bullets?: EssayBullet[];
}

export interface EssayItem {
  id: string;
  number: string;
  status: string;
  title: string;
  category: string;
  topic: string;
  subtitle?: string;
  author: string;
  url: string;
  excerpt: string;
  sections: EssaySection[];
  conclusion: string;
}

export const writing = {
  label: '03 / Writing',
  title: 'Analytical Essays',
  intro: "Short-form thinking on physics, systems, and technology. New pieces added as they're written.",
};

export const essays: EssayItem[] = [
  {
    id: 'essay-circuits',
    number: '01',
    status: 'Published',
    title: 'From Circuits to Systems: Bridging High School Physics and Systems Engineering',
    category: 'Physics & Thinking',
    topic: 'Physics & Systems Thinking',
    subtitle:
      'Conceptual Analysis of 11th-Grade Physics (Electricity & Circuits) through Systems Thinking and Optimization',
    author: 'By Amirali Zarei',
    url: 'https://amiralizarei88.github.io/essays/circuits-to-systems.html',
    excerpt:
      'Physics is often reduced to a set of rigid mathematical formulas meant solely for standardized exams. However, when viewed through the lens of Systems Thinking, the fundamental laws governing electrical circuits closely mirror the principles behind industrial processes, supply chain logistics, and organizational workflows.',
    sections: [
      {
        id: 'c-s1',
        number: '01',
        title: 'Current, Voltage, and Signal Propagation: The Filled Hose Analogy',
        paragraphs: [
          'A common conceptual challenge in electromagnetism is understanding how an electric signal travels near the speed of light while electron drift velocity remains remarkably slow.',
          'The most intuitive physical model is a water hose pre-filled with water:',
        ],
        bullets: [
          {
            text: 'When a hose is already filled, applying pressure at one end instantly causes water to spill out from the opposite end. One does not need to wait for a single water molecule to travel the full length of the hose.',
          },
          {
            lead: 'The Voltage Source (Battery):',
            text: 'Functions as the pump, creating the necessary potential difference (ΔV) to drive movement.',
          },
          {
            lead: 'Electric Current (I):',
            text: 'Represents the systemic flow rate in response to that initial pressure gradient.',
          },
        ],
      },
      {
        id: 'c-s2',
        number: '02',
        title: 'Resistance as a Control Mechanism',
        formula: 'V = IR',
        paragraphs: [
          'Far from being merely an undesirable source of energy loss, resistance (R) is a fundamental tool for intelligent flow distribution.',
          "Electric current inherently follows the path of least resistance. In a multi-branch parallel circuit, we utilize Ohm's Law to regulate resource distribution:",
        ],
        bullets: [
          {
            lead: 'Practical Demonstration:',
            text: 'Consider a circuit with three parallel branches, each containing a resistor of a different value (high, medium, and low) connected to identical light bulbs. Upon closing the switch, the bulbs illuminate at varying brightness levels (dim, moderate, and bright).',
          },
          {
            lead: 'Systems Takeaway:',
            text: 'Resistance allows engineers to dictate how much resource (current) each subsystem receives, preventing overload and ensuring operational stability.',
          },
        ],
      },
      {
        id: 'c-s3',
        number: '03',
        title: 'Series vs. Parallel Architecture: Designing for Resilience',
        paragraphs: [
          'The structural distinction between series and parallel circuits provides a crucial lesson in engineering reliability:',
        ],
        bullets: [
          {
            lead: 'Series Circuits (Single Point of Failure):',
            text: 'If one component fails, the entire loop breaks. This is analogous to a rigid process reliant solely on a single strategy with no fallback options.',
          },
          {
            lead: 'Parallel Circuits (Redundancy & Plan B):',
            text: 'In a parallel architecture, the failure of one branch does not halt the entire system. Modern engineering design relies heavily on parallel structures to ensure continuity when individual components fail.',
          },
        ],
      },
      {
        id: 'c-s4',
        number: '04',
        title: "Energy Dissipation and Joule's Law",
        formula: 'P_loss = I²R · P_out = εI − I²R',
        paragraphs: [
          'In any real-world system, energy loss cannot be reduced to absolute zero; however, it can be minimized.',
          'In industrial and organizational workflows, "resistance" translates to bureaucratic friction, redundant intermediaries, and operational bottlenecks.',
        ],
        bullets: [
          {
            lead: 'Optimization Strategy:',
            text: 'By removing unnecessary intermediaries and leveraging modern technology — such as integrating Artificial Intelligence for repetitive computational tasks — we reduce systemic friction (R) and maximize overall efficiency (P_out).',
          },
        ],
      },
      {
        id: 'c-s5',
        number: '05',
        title: "Kirchhoff's Current Law: Conservation and System Equilibrium",
        formula: 'Σ I_in = Σ I_out',
        paragraphs: ['This is an expression of conservation within a closed system:'],
        bullets: [
          {
            lead: 'Performance Balance:',
            text: 'High-quality systemic output cannot exist without proportional input. The value generated by a system is a direct function of the energy, effort, and resources injected into it.',
          },
          {
            lead: 'Process Management:',
            text: 'In logistics nodes or urban traffic networks, an imbalance between incoming and outgoing flow leads to systemic congestion or stagnation.',
          },
        ],
      },
      {
        id: 'c-s6',
        number: '06',
        title: 'Capacitors as Systemic Buffers',
        paragraphs: [
          'Capacitors store electrical energy in an electric field and release it when fluctuations occur, stabilizing the voltage across a circuit.',
        ],
        bullets: [
          {
            lead: 'Supply Chain Equivalent:',
            text: 'In logistics and supply chain management, Safety Stock (Buffer Inventory) performs the exact function of a capacitor. Maintaining critical buffer stock absorbs sudden demand surges or supply chain disruptions, preventing total operational shutdown.',
          },
        ],
      },
    ],
    conclusion:
      'Physics is not merely the mathematics of matter; it is the modeling language of complex networks. A rigorous conceptual understanding of voltage, resistance, conservation laws, and capacitive buffering provides a strong analytical foundation for solving complex problems in Industrial Engineering, Logistics, and Systems Optimization.',
  },
  {
    id: 'essay-ai-systems',
    number: '02',
    status: 'Published',
    title: 'The Intersection of Systems Engineering and Modern AI',
    category: 'Tech & Systems',
    topic: 'Tech & Systems Optimization',
    author: 'By Amirali Zarei',
    url: 'https://amiralizarei88.github.io/essays/ai-systems-intersection.html',
    excerpt:
      'The rapid evolution of Artificial Intelligence has sparked continuous debates about the future of engineering roles. While AI excels at executing repetitive tasks, processing massive datasets, and automating routine code, it lacks a critical human dimension: Systems Thinking, Contextual Problem-Solving, and Human Communication.',
    sections: [
      {
        id: 'a-s1',
        number: '01',
        title: 'The Real Role of AI: Tool vs. Orchestrator',
        paragraphs: ['An engineer is still required to:'],
        bullets: [
          {
            lead: 'Define the Problem:',
            text: 'Formulate the right questions and boundary conditions for complex physical and operational networks.',
          },
          {
            lead: 'Interpret the Output:',
            text: 'Translate AI-generated analytics into actionable business decisions and real-world strategies.',
          },
          {
            lead: 'Bridge Human and Machine Systems:',
            text: "Lead teams, negotiate with stakeholders, and manage organizational change — qualities that algorithms cannot replicate.",
          },
        ],
      },
      {
        id: 'a-s2',
        number: '02',
        title: 'AI as a Scalability Engine in Systems & Logistics',
        paragraphs: [
          'When integrated into Systems Engineering and Supply Chain Management, modern AI transforms static models into dynamic, predictive systems:',
        ],
        bullets: [
          {
            lead: 'Predictive Inventory Management:',
            text: 'Machine learning models predict demand spikes, allowing engineers to maintain optimal buffer stocks (Safety Stock) without over-allocating capital.',
          },
          {
            lead: 'Dynamic Route Optimization:',
            text: 'Algorithms process real-time traffic and geopolitical data to adapt supply routes instantly, reducing fuel consumption and systemic friction.',
          },
          {
            lead: 'Process Automation:',
            text: 'By handing off routine computational and data-entry tasks to AI tools, engineers can focus on high-level architecture and strategic optimization.',
          },
          {
            lead: 'Systems Takeaway:',
            text: "AI doesn't remove the need for engineers — it raises the ceiling of what one engineer can architect and oversee.",
          },
        ],
      },
      {
        id: 'a-s3',
        number: '03',
        title: 'The Winning Formula for the Next Decade',
        formula: 'Systems Thinking + AI/Python Proficiency + Interpersonal Leadership',
        paragraphs: [
          'The future does not belong to pure coders who only write standard scripts, nor does it belong to managers who ignore technology. The competitive advantage belongs to those who master the intersection of three core pillars:',
        ],
      },
    ],
    conclusion:
      'Artificial Intelligence will not replace systems engineers; however, engineers who leverage AI effectively will inevitably replace those who do not. By combining a strong analytical mindset in industrial processes with modern AI tools and strong communication skills, we can design more resilient, efficient, and human-centric systems for the future.',
  },
];

export const essayIntroParagraphs: Record<string, string[]> = {
  'essay-circuits': [
    'Physics is often reduced to a set of rigid mathematical formulas meant solely for standardized exams. However, when viewed through the lens of Systems Thinking, the fundamental laws governing electrical circuits closely mirror the principles behind industrial processes, supply chain logistics, and organizational workflows.',
    'In this article, I re-examine core concepts from high school physics to construct analytical frameworks for understanding real-world systems.',
  ],
  'essay-ai-systems': [
    'The rapid evolution of Artificial Intelligence has sparked continuous debates about the future of engineering roles. While AI excels at executing repetitive tasks, processing massive datasets, and automating routine code, it lacks a critical human dimension: Systems Thinking, Contextual Problem-Solving, and Human Communication.',
    'In this article, I explore why modern AI is not a replacement for systems and industrial engineers, but rather the ultimate force multiplier for those who know how to bridge technology with real-world operations.',
  ],
};

export interface SkillGroup {
  title: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    title: 'Technical',
    items: [
      'Python Programming',
      'Web Basics (HTML/CSS)',
      'Mathematical Modeling',
      'Data Analysis (In Progress)',
      'Applied AI & Machine Learning Concepts',
    ],
  },
  {
    title: 'Core Competencies',
    items: [
      'Analytical Thinking',
      'Systems Optimization',
      'Problem Solving',
      'Project Management',
    ],
  },
  {
    title: 'Languages',
    items: ['English — B2 Upper-Intermediate'],
  },
];

export const navItems = [
  { label: 'About', href: '#about', number: '01' },
  { label: 'Projects', href: '#projects', number: '02' },
  { label: 'Writing', href: '#writing', number: '03' },
  { label: 'Skills', href: '#skills', number: '04' },
  { label: 'Contact', href: '#contact', number: '05' },
];

export const promptPhrase = 'build toward a clean solution';
