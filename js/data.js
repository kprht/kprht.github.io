const portfolioData = {
  profile: {
    name: "Kritika Purohit",
    title: "Software Development Engineer | Aspiring Product Manager",
    headline: "<p>An aspiring Product Manager,<br>leveraging network security<br>and compliance knowledge.</p><p>Backed by 4+ years of direct<br>customer experience translating<br>engineering constraints into<br>high-impact feature roadmaps.</p>",
    email: "a3ByaHQuYXBwbHlAZ21haWwuY29t", // Base64 obfuscated to prevent bot harvesting
    linkedin: "https://www.linkedin.com/in/kritika-prht",
    github: "https://github.com/kritika-purohit",
    location: "Bengaluru, India",
    resumeUrl: "#",
    about: {
      paragraphs: [
        "I am a Software Development Engineer with a strong track record of owning critical product features end-to-end. Combining deep engineering execution with a Product Management mindset, I specialize in navigating the space between 'technically possible' and 'practically deliverable.'",
        "At Trellix, I lead features on the Network Security (IPS) roadmap, coordinate cross-functional teams, and collaborate directly with enterprise customers to solve complex technical challenges. My academic background is rooted in advanced computing, having graduated as a Department Gold Medallist in AI & Data Science from IIT Dhanbad.",
        "This portfolio itself reflects my belief in leveraging state-of-the-art tools—it was built in collaboration with an agentic AI coding assistant, demonstrating my interest and capabilities in Agentic AI and prompt-driven engineering."
      ],
      strengths: [
        {
          title: "Product-Minded Engineering",
          description: "Evaluating complex system architectures and AI models to make informed trade-off decisions that align engineering delivery with business goals."
        },
        {
          title: "Cross-functional Coordination",
          description: "Aligning software developers, QA teams, customer support, and product management to deliver seamless product updates and features."
        },
        {
          title: "Enterprise Customer Alignment",
          description: "Translating high-pressure client escalations from Fintech, Healthcare, and Government sectors into permanent, scalable product roadmap enhancements."
        },
        {
          title: "Agentic AI Integration",
          description: "Exploring and applying agentic workflows and prompt-driven systems to automate workflows, accelerate development, and build intelligent features."
        }
      ]
    }
  },
  skills: {
    categories: [
      {
        name: "Product Management",
        items: [
          "Tools: Jira, Confluence, Figma, Miro, Notion, Canva",
          "AI Tools: Claude, Copilot, Antigravity, NotebookLM",
          "Concepts: Customer Feedback Analysis, Research, Prioritization, Cross Functional Communication, Prototyping, Technical Documentation"
        ]
      },
      {
        name: "Technical",
        items: [
          "Tools: Trellix Network Security Suite (IPS, NX, NDR), GitHub, MySQL, VSCode",
          "Languages: C, C++, Python, Bash",
          "Concepts: Network & Data Security, AI/ML, Agentic AI Development & Automation"
        ]
      }
    ]
  },
  experience: [
    {
      role: "SDE 2",
      company: "Trellix",
      duration: "Aug 2024 - Present",
      location: "Bengaluru, India",
      bullets: [
        "Led cross-functional AI enablement by conducting <strong>AI-Driven Bug Triage</strong> training sessions for <strong>30 QA and Escalation</strong> engineers to optimize team troubleshooting throughput.",
        "Built a one-click <strong>Latency Troubleshooting</strong> feature for IPS, reducing log collection timelines from <strong>days to seconds</strong>. It includes an <strong>incognito mode</strong> to bypass the 5-user shell window bottleneck.",
        "Upgraded IPS performance monitoring capabilities, slashing visibility delays by <strong>83% (from 3m to 30s)</strong> and introducing <strong>3 new critical throughput metrics</strong> to enhance real-time sensor tracking.",
        "Served as engineering and escalation lead for <strong>120+ Sev 1/2</strong> cases and delivered <strong>6 core production fixes</strong> under tight deadlines.",
        "Resolved legacy technical debt by <strong>simplifying the TLV creation process</strong> and resolving <strong>20 critical FFP cases</strong> to enhance system stability."
      ]
    },
    {
      role: "SDE 1",
      company: "Trellix",
      duration: "Feb 2022 - Jul 2024",
      location: "Bengaluru, India",
      bullets: [
        "Owned end-to-end feature development for <strong>Malware External Reputation</strong>, translating unstructured <strong>user feedback and customer requests</strong> into functional product specifications to scale the IPS security suite.",
        "Managed a 16-sensor testing rack as the <strong>malware escalations owner</strong>, debugging critical issues and answering technical queries across a 7-engine malware suite.",
        "Improved personal average resolution time by <strong>50%</strong> across 40+ high-stakes Sev 2/3 escalations by driving <strong>data-driven prioritization</strong> across Sales, Engineering, and QA."
      ]
    },
    {
      role: "Co-founder",
      company: "Infinity",
      duration: "Feb 2020 - Apr 2021",
      location: "Remote / Rural India",
      bullets: [
        "Bootstrapped a <strong>profitable, zero investment</strong> D2C gifting startup from 0-to-1 concept to delivery, serving <strong>100+ customers</strong> under severe rural resource constraints."
      ]
    }
  ],
  projects: [
    {
      id: "stegra-crypto",
      title: "Stegra (Patent Filed)",
      category: "AI & Security",
      summary: "Novel AI steganography algorithm using dynamic LLM cover text generation, prototyped using Claude.",
      description: "Conceptualized a novel steganography algorithm with dynamic LLM cover text generation for <strong>enhanced data security</strong>. Leveraged <strong>Claude to prototype</strong> a demo app with automated, zero-effort text encryption and decryption workflows, <strong>eliminating manual user friction</strong> and real-time <strong>mathematical and security metrics reporting</strong>.",
      metrics: [
        { label: "Status", value: "Patent Filed" },
        { label: "Prototyped With", value: "Claude & LLMs" }
      ],
      tags: ["Steganography", "Generative AI", "Information Security", "Rapid Prototyping"]
    },
    {
      id: "infinity-startup",
      title: "Infinity: Bootstrapped E-Commerce",
      category: "0-to-1 Projects",
      summary: "Co-founded a bootstrapped astronomy-themed startup, validating product-market fit via pre-orders with zero upfront capital.",
      description: "Under tight geographical resource constraints, I co-founded and launched a bootstrapped astronomy-themed product line. I validated product-market fit by driving a pre-order campaign before manufacturing. Managed the entire operation including customer discovery, MVP validation, supply logistics, custom product design (both digital and physical), and word-of-mouth social media marketing.",
      metrics: [
        { label: "Customers", value: "100+" },
        { label: "Upfront Capital", value: "₹0" },
        { label: "Business Model", value: "Bootstrapped" }
      ],
      tags: ["0-to-1 Product", "MVP Validation", "Logistics", "Marketing"]
    },
    {
      id: "atelier-media",
      title: "Atelier, NIT Nagaland",
      category: "0-to-1 Projects",
      summary: "Spearheaded 0-to-1 launch of the official campus magazine from concept to publication, scaling to 25K+ students.",
      description: "Spearheaded <strong>0-to-1 launch</strong> of the official campus magazine from concept to publication, scaling distribution to <strong>25K+ students in 9 regional colleges</strong> leading to <strong>27% website and 30% LinkedIn</strong> traffic surge. Led cross-functional teams (<strong>30 members across content, design & journalism</strong>), optimizing editorial workflows, product delivery cycles, and mentoring.",
      metrics: [
        { label: "Student Reach", value: "25,000+" },
        { label: "Website Traffic", value: "+27%" },
        { label: "LinkedIn Growth", value: "+30%" }
      ],
      tags: ["Founder & Product Lead", "Cross-functional Leadership", "Content Strategy", "Operations"]
    }
  ],
  education: [
    {
      degree: "Master of Technology (M.Tech) in CSE (AI & Data Science)",
      school: "Indian Institute of Technology (IIT), Dhanbad",
      duration: "2024 - 2026",
      details: "<strong>Gold Medallist</strong>: Department. Specialized in Artificial Intelligence, Neural Networks, and advanced analytics."
    },
    {
      degree: "Bachelor of Technology (B.Tech) in Electronics & Instrumentation",
      school: "National Institute of Technology (NIT), Nagaland",
      duration: "2018 - 2022",
      details: "<strong>2x Gold Medallist</strong>: Institute & Department (Institute Rank 1 & Branch Rank 1)."
    }
  ],
  honors: [
    {
      title: "Gold Medallist (Department)",
      issuer: "IIT Dhanbad",
      date: "2026",
      description: "Ranked 1st in the Master of Technology (AI & Data Science) program, receiving the Department Gold Medal."
    },
    {
      title: "Full Scholarship: SheFi Season 16",
      issuer: "SheFi & Base (Coinbase)",
      date: "2026",
      description: "Selected from global applicants for an intensive cohort program focusing on Web3 product management, DeFi, and digital assets."
    },
    {
      title: "10x Corporate Peer Recognitions",
      issuer: "Trellix",
      date: "2026",
      description: "Received 10 separate corporate recognition awards for cross-functional delivery, customer escalation leadership, and product ownership milestone successes."
    },
    {
      title: "2x Gold Medallist (Institute & Department)",
      issuer: "NIT Nagaland",
      date: "2022",
      description: "Awarded both the Institute Gold Medal for securing Rank 1 across all engineering departments, and the Branch Gold Medal for Rank 1 in Electronics & Instrumentation Engineering."
    }
  ]
};

// Export to window object for pure JS loading
if (typeof window !== 'undefined') {
  window.portfolioData = portfolioData;
}
