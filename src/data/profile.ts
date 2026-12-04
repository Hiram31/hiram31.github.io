export type LinkItem = {
  label: string;
  href: string;
};

export type ResearchItem = {
  area: string;
  summary: string;
};

export type EducationItem = {
  degree: string;
  school: string;
  period: string;
  details: string[];
};

export type AppointmentItem = {
  role: string;
  institution: string;
  location: string;
  period: string;
  countsTowardIndustryExperience?: boolean;
  highlights: string[];
  stack: string[];
};

export type PublicationMediaItem = {
  src: string;
  alt: string;
};

export type PublicationItem = {
  title: string;
  venue: string;
  year: string;
  summary: string;
  href: string;
  codeHref?: string;
  tags: string[];
  media: PublicationMediaItem[];
};

export type JournalArticleItem = {
  citation: string;
  href?: string;
};

export type HighlightStat = {
  label: string;
  value?: string;
};

export type ProceedingItem = {
  citation: string;
  href?: string;
  status?: "Accepted" | "Presented";
};

export type ManuscriptItem = {
  title: string;
  venue: string;
  status: string;
};

export type PresentationItem = {
  event: string;
  title: string;
  location: string;
  year: string;
  note?: string;
};

export type OutreachItem = {
  date: string;
  title: string;
  organization: string;
  location: string;
  summary: string;
};

export type LeadershipItem = {
  role: string;
  institution: string;
  location: string;
  period: string;
  highlights: string[];
};

export type CertificationItem = {
  kind: "Certification" | "Teaching";
  title: string;
  institution: string;
  location: string;
  period: string;
  details: string[];
};

export type MediaCoverageItem = {
  title: string;
  source: string;
  year: string;
  summary: string;
  href?: string;
};

export type ServiceGroup = {
  category: string;
  entries: string[];
};

export type FundingItem = {
  source: string;
  details: string;
};

export type AwardItem = {
  name: string;
  organization: string;
  year: string;
};

export const profile = {
  name: "Jiwei Zhou, Ph.D.",
  headline: {
    start: "Computer Vision Scientist &",
    end: "Applied AI Researcher"
  },
  subheadline: "",
  focusAreas: [
    "Applied AI",
    "Computer Vision",
    "Smart Manufacturing",
    "Engineering Design"
  ],
  location: "Evansville, IN, USA",
  email: "jiwei.zhou.us@gmail.com",
  affiliation: "Computer Vision Scientist, Heliponix LLC",
  intro:
    "I develop advanced AI systems at the intersection of computer vision, multimodal large language models, and CAD for engineering design and smart manufacturing. Across industry and academic work, I focus on model-based visual inspection, design automation, and AI-assisted engineering workflows that move from research prototypes to real-world deployment.",
  links: [
    { label: "Google Scholar", href: "https://scholar.google.com/citations?hl=en&user=ophvuUEAAAAJ&view_op=list_works&gmla=AETOMgGIexRBH3CgYxkSHxTbf8OQAA0OkBXGfN86tMLoO8ffZhp_abXFUw_NFJs1fWRlspjUMewdhPL7-qCYYmnS" },
    { label: "GitHub", href: "https://github.com/Hiram31" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/zhoujiwei/" },
    { label: "CV", href: "/CV_latest.pdf" }
  ] as LinkItem[],
  stats: [
    { label: "Peer-Reviewed Publications"},
    { label: "Journal Articles"},
    { label: "Conference Proceedings"},
    { label: "Active Manuscripts"},
    { label: "Conference Presentations"},
    { label: "Public Outreach Talks"},
    { label: "Funding and Grants"},
    { label: "Industry Experience"}
  ] as HighlightStat[],
  research: [
    {
      area: "Applied AI and Machine Vision",
      summary:
        "Computer vision and deep learning systems for robust real-world deployment."
    },
    {
      area: "Generative AI for Design",
      summary:
        "Multimodal LLMs and AI agents for intuitive parametric CAD modeling and design automation."
    },
    {
      area: "Smart Manufacturing",
      summary:
        "Model-Based Definition (MBD), Digital Thread, CAPP, and Digital Manufacturing workflows."
    },
    {
      area: "Product Lifecycle and Engineering Systems",
      summary:
        "CAD and PLM-based automation pipelines that connect engineering knowledge to production."
    }
  ] as ResearchItem[],
  education: [
    {
      degree: "Ph.D. in Technology",
      school: "Purdue University, West Lafayette, IN, USA",
      period: "2019.8 - 2023.5",
      details: [
        "Graduated with GPA 3.98/4.0.",
        "Research assistant at Purdue Digital Enterprise Center (DEC).",
        "Research focus on machine vision, model-based solutions, and smart manufacturing."
      ]
    },
    {
      degree: "M.Eng. in Software Engineering",
      school: "Shanghai Jiao Tong University, Shanghai, China",
      period: "2013.4 - 2016.6",
      details: [
        "Graduate training in software engineering and systems development."
      ]
    },
    {
      degree: "B.E. in Mechanical Design and Manufacture and Automation",
      school:
        "Zhuhai College of Jilin University (now Zhuhai College of Science and Technology), Guangdong, China",
      period: "2008.9 - 2012.7",
      details: [
        "Undergraduate foundation spanning mechanical engineering and engineering design."
      ]
    }
  ] as EducationItem[],
  appointments: [
    {
      role: "Computer Vision Scientist",
      institution: "Heliponix LLC",
      location: "Evansville, IN, USA",
      period: "2023.6 - Present",
      countsTowardIndustryExperience: true,
      highlights: [
        "Conduct interdisciplinary research in applied AI to drive innovation in engineering design, smart manufacturing, and technology education.",
        "Lead deployment of AI-powered vision systems in IoT-enabled smart appliances for real-time crop monitoring and autonomous decision-making.",
        "Collaborate across hardware and software teams to design cyber-physical prototypes integrating imaging sensors, edge AI, and cloud analytics.",
        "Design and optimize machine learning and deep learning algorithms for computer vision hardware and software.",
        "Develop proposals to secure external funding for research and development."
      ],
      stack: ["Computer Vision", "Deep Learning", "IoT", "Edge-to-Cloud AI", "Precision Agriculture"]
    },
    {
      role: "Graduate Research Assistant",
      institution: "Digital Enterprise Center, Purdue University",
      location: "West Lafayette, IN, USA",
      period: "2019.8 - 2023.5",
      highlights: [
        "Developed a model-based visual inspection system (MBVIS) using GD&T from model-based definition (MBD) datasets and validated agreement against commercial inspection systems.",
        "Used OpenCV-Python and convolutional neural networks to improve efficiency in critical bottle parameter measurements.",
        "Implemented RESTful APIs in Java to support interactive work instructions and bill-of-material workflows on a product data management (PDM) system.",
        "Customized tooling management, process planning, workflow, and organizational structures on the PDM system for industry-facing demonstrations."
      ],
      stack: ["MBVIS", "Machine Vision", "GD&T", "MBD", "OpenCV", "CNN", "Java", "REST APIs", "PDM"]
    },
    {
      role: "Application Engineer",
      institution: "Siemens Industry Software",
      location: "Shanghai, China",
      period: "2012.7 - 2019.7",
      countsTowardIndustryExperience: true,
      highlights: [
        "Led Siemens NX CAD testing and development quality activities, improving product reliability and reducing reported issues by 15%.",
        "Designed automated test workflows and achieved over 95% code coverage.",
        "Supported Siemens GO PLM partner universities through CAD training and academic-industry collaboration.",
        "Mentored junior engineers and coordinated quality assurance processes across international projects."
      ],
      stack: ["Siemens NX", "CAD", "PLM", "Quality Engineering", "Automation"]
    },
    {
      role: "NX Ship QA Intern",
      institution: "Siemens Industry Software",
      location: "Shanghai, China",
      period: "2011.7 - 2012.7",
      countsTowardIndustryExperience: true,
      highlights: [
        "Tested NX Ship Manufacture modules to improve ship product quality.",
        "Created more than 300 reusable CAD parts to support drawing automation in shipbuilding workflows."
      ],
      stack: ["NX Ship", "QA Testing", "Drawing Automation", "CAD Reuse Parts"]
    }
  ] as AppointmentItem[],
  publications: [
    {
      title:
        "EngDraw-VQA: An Agent-Based Framework for Automated Visual Question Answering Generation From Engineering Drawings",
      venue: "ASME MSEC",
      year: "2026",
      summary:
        "Presents a two-stage multi-agent pipeline that generates open-ended and multiple-choice questions from engineering drawings, with correctness checks and iterative distractor refinement. Produces 620 open-ended and 620 aligned multiple-choice questions from 155 drawings across view, annotation, feature, and function reasoning, and benchmarks ten vision-language models.",
      href: "https://doi.org/10.1115/MSEC2026-182887",
      tags: ["Visual Question Answering", "Multi-Agent Systems", "Engineering Drawings", "Engineering Education"],
      media: [
        {
          src: "/media/publications/engdraw-vqa-architecture.png",
          alt: "EngDraw-VQA two-stage architecture for open-ended question generation and multiple-choice conversion through agent evaluation and distractor refinement."
        },
        {
          src: "/media/publications/engdraw-vqa-examples.png",
          alt: "Figure 3: EngDraw-VQA-generated multiple-choice questions across view, annotation, feature, and function categories, with engineering drawings, correct answers, distractors, and GPT-generated rationales."
        }
      ]
    },
    {
      title:
        "CADialogue: A Multimodal LLM-Powered Conversational Assistant for Intuitive Parametric CAD Modeling",
      venue: "Computer-Aided Design",
      year: "2026",
      summary:
        "Introduces a multimodal conversational framework for intuitive parametric CAD modeling.",
      href: "https://doi.org/10.1016/j.cad.2025.104006",
      codeHref: "https://github.com/Hiram31/CADialogue",
      tags: ["Multimodal LLM", "CAD", "Conversational Interface"],
      media: [
        {
          src: "/media/publications/cadialogue-demo.gif",
          alt: "CADialogue demo animation."
        },
        {
          src: "/media/publications/cadialogue-figure-1.png",
          alt: "CADialogue figure."
        }
      ]
    },
    {
      title:
        "Drawing-Checker: A Vision RAG Framework for Automated Comparison of Engineering Drawings",
      venue: "Procedia CIRP",
      year: "2026",
      summary:
        "Introduces a vision RAG pipeline for automated engineering drawing comparison, combining YOLO view detection, CLIP matching, and multimodal LLM reasoning to improve localized discrepancy detection.",
      href: "https://doi.org/10.1016/j.procir.2026.05.235",
      codeHref: "https://github.com/Hiram31/Drawing-Checker",
      tags: ["Drawing Comparison", "Vision RAG", "Engineering Drawings", "View Matching"],
      media: [
        {
          src: "/media/publications/drawing-checker.png",
          alt: "Drawing-Checker framework overview for engineering drawing comparison."
        }
      ]
    },
    {
      title:
        "Prompt2CAD: A Lightweight LLM Framework for Conversational CAD Generation and Iterative Refinement",
      venue: "Procedia Computer Science",
      year: "2026",
      summary:
        "Presents a lightweight conversational CAD workflow that uses LLM-driven generation and iterative refinement to support prompt-based design creation and update.",
      href: "https://doi.org/10.1016/j.procs.2026.02.204",
      tags: ["Multimodal LLM", "Programming-Based CAD", "Human-in-the-Loop Refinement"],
      media: [
        {
          src: "/media/publications/prompt2cad.png",
          alt: "Prompt2CAD figure."
        }
      ]
    },
    {
      title:
        "The status, evolution, and future challenges of multimodal large language models (LLMs) in parametric CAD",
      venue: "Expert Systems with Applications",
      year: "2025",
      summary:
        "Systematic analysis of multimodal LLM applications, limitations, and opportunities in parametric CAD.",
      href: "https://doi.org/10.1016/j.eswa.2025.127520",
      tags: ["LLM", "Parametric CAD", "Literature Review"],
      media: [
        {
          src: "/media/publications/multimodal-llm-figure-1.jpg",
          alt: "Multimodal LLMs in CAD figure 1."
        },
        {
          src: "/media/publications/multimodal-llm-figure-2.jpg",
          alt: "Multimodal LLMs in CAD figure 2."
        }
      ]
    },
    {
      title:
        "An Approach to Drawing Automation of Ship Stiffeners in the Shipbuilding Industry",
      venue: "Computer-Aided Design and Applications",
      year: "2025",
      summary:
        "Presents an automation pipeline for engineering drawing generation in industrial shipbuilding workflows.",
      href: "https://doi.org/10.14733/cadaps.2025.25-41",
      tags: ["Drawing Automation", "CAD", "Shipbuilding"],
      media: [
        {
          src: "/media/publications/ship-flowchart.png",
          alt: "Ship stiffener drawing automation flowchart."
        },
        {
          src: "/media/publications/ship-figure-1.png",
          alt: "Ship drawing automation figure 1."
        },
        {
          src: "/media/publications/ship-figure-2.png",
          alt: "Ship drawing automation figure 2."
        }
      ]
    },
    {
      title:
        "A Model-Based Visual Inspection System (MBVIS) for Critical Plastic Bottle Dimensional Measurements",
      venue: "Computer-Aided Design and Applications",
      year: "2024",
      summary:
        "Introduces a model-based visual inspection framework for critical dimensional quality control.",
      href: "https://doi.org/10.14733/cadaps.2024.270-280",
      tags: ["Machine Vision", "Visual Inspection", "Manufacturing"],
      media: [
        {
          src: "/media/publications/mbvis-setup.png",
          alt: "MBVIS experimental setup."
        },
        {
          src: "/media/publications/mbvis.png",
          alt: "MBVIS figure."
        }
      ]
    },
    {
      title:
        "Computer-aided process planning in immersive environments: A critical review",
      venue: "Computers in Industry",
      year: "2021",
      summary:
        "Critical review of immersive environment approaches for computer-aided process planning.",
      href: "https://doi.org/10.1016/j.compind.2021.103547",
      tags: ["CAPP", "Immersive Environments", "Literature Review"],
      media: [
        {
          src: "/media/publications/capp-review.png",
          alt: "CAPP review figure."
        }
      ]
    }
  ] as PublicationItem[],
  journalArticles: [
    {
      citation:
        "Company, P., Camba, J. D., Zhou, J., and Contero, M. (2027). Bridging Conceptual and Embodiment Design Using Sketch-Based Modeling and Feature Recognition. Computer-Aided Design and Applications, 24(3), 308-323.",
      href: "https://doi.org/10.14733/cadaps.2027.308-323"
    },
    {
      citation:
        "Gupta, D., Camba, J. D., Fuerst, T., and Zhou, J. (2026). From Queries to Conversations: Exploring AI-Based Virtual Assistant Adoption, Usability, and Impact in Engineering Education. ASEE Computers in Education, 15(4).",
      href: "https://doi.org/10.18260/B4D7-9A-19836"
    },
    {
      citation:
        "Zhou, J., Camba, J. D., Company, P. (2026). CADialogue: A Multimodal LLM-Powered Conversational Assistant for Intuitive Parametric CAD Modeling. Computer-Aided Design, 191, 104006.",
      href: "https://doi.org/10.1016/j.cad.2025.104006"
    },
    {
      citation:
        "Zhou, J., & Camba, J. D. (2025). The status, evolution, and future challenges of multimodal large language models (LLMs) in parametric CAD. Expert Systems with Applications, 282, 127520.",
      href: "https://doi.org/10.1016/j.eswa.2025.127520"
    },
    {
      citation:
        "Zhou, J., Camba, J. D., Li, X. (2025). An Approach to Drawing Automation of Ship Stiffeners in the Shipbuilding Industry. Computer-Aided Design and Applications, 22(1), 26-41.",
      href: "https://doi.org/10.14733/cadaps.2025.25-41"
    },
    {
      citation:
        "Zhou, J., & Hartman, N. W. (2024). A Model-Based Visual Inspection System (MBVIS) for Critical Plastic Bottle Dimensional Measurements. Computer-Aided Design and Applications, 21(2), 270-280.",
      href: "https://doi.org/10.14733/cadaps.2024.270-280"
    },
    {
      citation:
        "Zhou, J., & Hartman, N. W. (2024). Development and Evaluation of a Vision Inspection System for Plastic Bottle Measurement. Advances in Science and Technology, 149, 41-50.",
      href: "https://doi.org/10.4028/p-HPT9vc"
    },
    {
      citation:
        "Zhou, J., & Camba, J. D. (2021). Computer-aided process planning in immersive environments: A critical review. Computers in Industry, 133, 103547.",
      href: "https://doi.org/10.1016/j.compind.2021.103547"
    }
  ] as JournalArticleItem[],
  conferenceProceedings: [
    {
      citation:
        'Zhou, J. and Camba, J. D. "EngDraw-Annotator: An AI-Assisted Interactive System for Evidence-Linked Engineering Drawing Annotation." CIRPE 2026.',
      status: "Presented"
    },
    {
      citation:
        "Zhou, J., Camba, J. D., Company, P., and Contero, M. (2026). \"Drawing-Checker: A Vision RAG Framework for Automated Comparison of Engineering Drawings.\" Procedia CIRP, 142, 127-132.",
      href: "https://doi.org/10.1016/j.procir.2026.05.235"
    },
    {
      citation:
        "Zhou, J. and Camba, J. D. \"MAS-DFM: A Traceable Multi-Agent Framework for Drawing-Based Manufacturability Analysis.\" 2026 8th International Conference on Industry of the Future and Smart Manufacturing (ISM).",
      status: "Presented"
    },
    {
      citation:
        "Camba, J. D., Contero, M., and Zhou, J. \"Large Language Models in Digital Manufacturing: An Empirical Study of Verification-Centered Design Cognition.\" 12th International Conference on Design Computing and Cognition (DCC'26).",
      status: "Accepted"
    },
    {
      citation:
        "Zhou, J. and Camba, J. D. \"EngDraw-Extractor: A Multi-Agent System for Information Extraction from 2D Engineering Drawings.\" IDETC-CIE 2026.",
      status: "Presented"
    },
    {
      citation:
        "Company, P., Camba, J. D., Zhou, J., and Contero, M. (2026). \"From Conceptual to Embodiment Design Using Sketch-Based Modeling and Feature Recognition Techniques.\" 23rd Annual International CAD Conference (CAD'26).",
      href: "https://cad-conference.net/files/CAD26/CAD26_50-54.pdf"
    },
    {
      citation:
        "Zhou, J., Gupta, D., and Camba, J. D. (2026). \"Prompt2CAD: A Lightweight LLM Framework for Conversational CAD Generation and Iterative Refinement.\" Procedia Computer Science, 277, 1663-1672.",
      href: "https://doi.org/10.1016/j.procs.2026.02.204"
    },
    {
      citation:
        "Zhou, J., Camba, J. D., Company, P., Contero, M. \"EngDraw-VQA: An Agent-Based Framework for Automated Visual Question Answering Generation From Engineering Drawings.\" Manufacturing Science and Engineering Conference (MSEC 2026).",
      href: "https://doi.org/10.1115/MSEC2026-182887"
    },
    {
      citation:
        "Gupta, D., Camba, J. D., Fuerst, T., and Zhou, J. (2025). \"WIP: An AI-Based Virtual Assistant for Supporting a Large Engineering Course.\" 2025 IEEE Frontiers in Education Conference (FIE).",
      href: "https://doi.org/10.1109/FIE63693.2025.11328408"
    },
    {
      citation:
        "Zhou, J., and Hartman, N. W. (2023). \"A Framework for Model-Based Visual Inspection: A Case Study of Bottle Dimensional Measurements in the Plastics Industry.\" 20th Annual International CAD Conference (CAD'23).",
      href: "https://doi.org/10.14733/cadconfP.2023.74-79"
    },
    {
      citation:
        "Zhou, J., Camba, J. D., Hartman, N. W., and Li, Z. (2022). \"An Approach to Extend the Digital Thread From Requirements to Model Geometry.\" Manufacturing Science and Engineering Conference (MSEC) 2022.",
      href: "https://doi.org/10.1115/MSEC2022-80857"
    },
    {
      citation:
        "Zhou, J., Camba, J. D., and Fuerst, T. (2022). \"A Comparative Study on the Use and Interpretation of Annotated 3D Models.\" IFIP PLM 2021. Best Paper Award Nominee.",
      href: "https://doi.org/10.1007/978-3-030-94399-8_23"
    }
  ] as ProceedingItem[],
  manuscriptsUnderReview: [
    {
      title:
        "Human–AI Co-Design from Visual Requirements to Physical Validation: A Parametric Hydroponic Adapter Case Study",
      status: "Under Review"
    }
  ] as ManuscriptItem[],
  manuscriptsSubmitted: [
    {
      title:
        "CADThread: A Dataset Linking Parametric CAD, 3D Geometry, and Engineering Drawings with a Drawing-to-CAD Benchmark",
      status: "Submitted"
    }
  ] as ManuscriptItem[],
  manuscriptsInPreparation: [
    {
      title:
        "Convenience, Confidence, and Conscience: A Mixed-Methods Study of Generative AI Use and Perception",
      venue: "Planned Submission (2026)",
      status: "In Preparation"
    },
    {
      title:
        "GenAI-Aided Design in Engineering Education: Competencies, Challenges, and Opportunities",
      venue: "Planned Submission (2026)",
      status: "In Preparation"
    }
  ] as ManuscriptItem[],
  conferencePresentations: [
    {
      event:
        "2026 8th International Conference on Industry of the Future and Smart Manufacturing (ISM)",
      title:
        "MAS-DFM: A Traceable Multi-Agent Framework for Drawing-Based Manufacturability Analysis",
      location: "Padua & Venice, Italy",
      year: "2026",
      note: "Remote presentation"
    },
    {
      event: "14th CIRP Global Web Conference (CIRPe 2026)",
      title:
        "EngDraw-Annotator: An AI-Assisted Interactive System for Evidence-Linked Engineering Drawing Annotation",
      location: "Nanyang Technological University, Singapore",
      year: "2026",
      note: "Remote presentation"
    },
    {
      event:
        "ASME 2026 International Design Engineering Technical Conferences and Computers and Information in Engineering Conference (IDETC-CIE 2026)",
      title:
        "EngDraw-Extractor: A Multi-Agent System for Information Extraction from 2D Engineering Drawings",
      location: "Houston, Texas, USA",
      year: "2026",
      note: "In-person presentation"
    },
    {
      event: "ASME MSEC 2026 Manufacturing Science and Engineering Conference",
      title:
        "EngDraw-VQA: An Agent-Based Framework for Automated Visual Question Answering Generation From Engineering Drawings",
      location: "Penn State University – State College, Pennsylvania, USA",
      year: "2026",
      note: "In-person presentation"
    },
    {
      event:
        "2025 7th International Conference on Industry of the Future and Smart Manufacturing (ISM)",
      title:
        "Prompt2CAD: A Lightweight LLM Framework for Conversational CAD Generation and Iterative Refinement",
      location: "University of Malta, Valletta Campus – Valletta, Malta",
      year: "2025",
      note: "Remote presentation"
    },
    {
      event: "North American Plant Phenotyping Network (NAPPN) Annual Conference",
      title:
        "Integrating Artificial Intelligence in Plant Growth Monitoring for Innovative Rotary Aeroponic Systems",
      location: "Donald Danforth Plant Science Center – Olivette, MO, USA",
      year: "2025",
      note: "In-person presentation"
    },
    {
      event: "10th International Conference on Mechanics, Materials and Manufacturing (ICMMM)",
      title:
        "Development and Evaluation of a Vision Inspection System for Plastic Bottle Measurement",
      location: "Washington, D.C., USA",
      year: "2023",
      note: "Remote presentation"
    },
    {
      event: "20th Annual International CAD Conference (CAD'23)",
      title:
        "A Framework for Model-Based Visual Inspection: A Case Study of Bottle Dimensional Measurements in the Plastics Industry",
      location: "Mexico City, Mexico",
      year: "2023",
      note: "Remote presentation"
    },
    {
      event: "MSEC 2022 Manufacturing Science and Engineering Conference",
      title: "An Approach to Extend the Digital Thread from Requirements to Model Geometry",
      location: "Purdue University – West Lafayette, IN, USA",
      year: "2022",
      note: "In-person presentation"
    },
    {
      event: "18th International Conference on Product Lifecycle Management (PLM 2021)",
      title: "A Comparative Study on the Use and Interpretation of Annotated 3D Models",
      location: "Virtual Conference",
      year: "2021",
      note: "Remote presentation"
    }
  ] as PresentationItem[],
  outreach: [
    {
      date: "2025.6",
      title: "Southwest Ecosystem Exchange",
      organization: "Southwest Ecosystem Exchange",
      location: "Evansville, IN",
      summary:
        "Shared startup journey and support resources including SBIR/STTR, match funding, and local partnerships."
    },
    {
      date: "2025.4",
      title: "Generative AI and Programming-Based CAD",
      organization: "Purdue University",
      location: "West Lafayette, IN",
      summary:
        "Delivered a 120-minute guest lecture on programming-based CAD and generative AI-enhanced design automation."
    },
    {
      date: "2025.3",
      title:
        "Internationally Friendly Employer Panel, CCO International Student Workshop",
      organization: "Purdue University",
      location: "West Lafayette, IN",
      summary:
        "Panelist discussing transitions from international graduate studies to U.S. technology careers."
    },
    {
      date: "2025.1",
      title: "Leveraging Artificial Intelligence for a Competitive Edge in Business",
      organization: "Indiana University",
      location: "Bloomington, IN",
      summary:
        "Keynote on AI opportunities, adoption challenges, and practical competitive strategies."
    },
    {
      date: "2025.1",
      title: "Growing Smarter: How AI Helps Plants Thrive",
      organization: "University of Evansville",
      location: "Evansville, IN",
      summary:
        "Presented AI applications for agriculture and plant growth to youth innovation audiences."
    },
    {
      date: "2024.11",
      title: "Journey from Academia to Industry",
      organization: "Purdue University in Indianapolis",
      location: "Indianapolis, IN",
      summary:
        "Presented practical guidance on career growth and skills for transitioning from academia to industry."
    },
    {
      date: "2024.11",
      title: "Seeing with Smarts: How AI Helps Plants Grow",
      organization: "Heliponix LLC",
      location: "Evansville, IN",
      summary:
        "Interactive outreach session introducing AI and computer vision concepts to middle and high school students."
    }
  ] as OutreachItem[],
  leadership: [
    {
      role: "Research Associate Supervisor",
      institution: "Heliponix LLC",
      location: "Evansville, IN, USA",
      period: "2023.6 - Present",
      highlights: [
        "Supervised a research associate, providing technical guidance and overseeing weekly progress on tasks related to plant science and computer vision."
      ]
    },
    {
      role: "Vice President",
      institution: "Christian Students at Purdue (CSaP), Purdue University",
      location: "West Lafayette, IN, USA",
      period: "2020.1 - 2023.5",
      highlights: [
        "Supervised organization operations and organized a weekly Bible study for club members."
      ]
    },
    {
      role: "Mentor",
      institution: "Siemens Industry Software",
      location: "Shanghai, China",
      period: "2012.7 - 2019.7",
      highlights: [
        "Guided junior engineers and interns on professional CAD modeling and PLM application knowledge."
      ]
    }
  ] as LeadershipItem[],
  certifications: [
    {
      kind: "Teaching",
      title: "Siemens Teamcenter Instructor",
      institution: "PLM Product Development Center (PPDC)",
      location: "Shanghai, China",
      period: "2013.7 - 2019.7",
      details: [
        "Offered formal training in CAD skills and Teamcenter applications to new employees."
      ]
    },
    {
      kind: "Certification",
      title: "Siemens Certified NX CAD Instructor",
      institution: "Siemens",
      location: "Shanghai, China",
      period: "2011.9",
      details: []
    }
  ] as CertificationItem[],
  mediaCoverage: [
    {
      title: "Southwest Ecosystem Exchange",
      source: "Southwest Ecosystem Exchange",
      year: "2025",
      summary: "Presentation on Anu's startup journey and ESO partnerships.",
      href: "https://www.linkedin.com/posts/andiehines_bedfordcollab-ugcPost-7341266010043228161-cBDH/?utm_source=share&utm_medium=member_desktop&rcm=ACoAABXmn5UBV_M6VVv0ULmmEz_qUklGvMVe-6Y"
    },
    {
      title: "International Student Career Planning Panelist",
      source:
        "Purdue University Center for Career Opportunities & Office of Professional Practice",
      year: "2024",
      summary:
        "Invited panelist discussing international student career planning and transitions into U.S. industry roles.",
      href: "https://www.linkedin.com/posts/schui-dwyer_purduecco-purdueopp-internationalstudents-ugcPost-7303057304617111553-bL3b?utm_source=share&utm_medium=member_desktop&rcm=ACoAABXmn5UBV_M6VVv0ULmmEz_qUklGvMVe-6Y"
    },
    {
      title: "MBA Consulting Project Keynote",
      source: "Indiana University Kelley School of Business",
      year: "2024",
      summary:
        "Invited keynote speaker on Food as Medicine, presenting Anu's AI-driven indoor farming approach to health and sustainability.",
      href: "https://www.linkedin.com/posts/ugcPost-7290814747510198274-hof-?utm_source=share&utm_medium=member_desktop&rcm=ACoAABXmn5UBV_M6VVv0ULmmEz_qUklGvMVe-6Y"
    },
    {
      title: "Realizing the Digital Enterprise Poster Coverage",
      source: "Purdue University",
      year: "2022",
      summary:
        "Poster presentation on Realizing the Digital Enterprise projects highlighted in university media coverage.",
      href: "https://polytechnic.purdue.edu/newsroom/student-researchers-present-realizing-digital-enterprise-projects-spring-poster-session-2"
    }
  ] as MediaCoverageItem[],
  funding: [
    {
      source:
        "National Science Foundation (NSF) SBIR Phase II (Award No. 2151495)",
      details: "Partial support for research activities at Heliponix LLC."
    },
    {
      source: "Project PID2022-137254OB-I00 (MCIN/AEI/FEDER, EU)",
      details: "Research support for peer-reviewed publications at Heliponix LLC."
    },
    {
      source:
        "Wabash Heartland Innovation Network (Grant No. 4019008000 / 8000084103)",
      details: "Research support during work at Purdue University."
    }
  ] as FundingItem[],
  proposalsSubmitted: [
    {
      source: "U.S. Department of Agriculture, National Institute of Food and Agriculture (USDA NIFA) SBIR Phase II",
      details: "Principal Investigator (PI), Heliponix LLC."
    },
    {
      source: "U.S. Environmental Protection Agency (EPA) SBIR Phase I",
      details: "Lead author of the technical narrative, Heliponix LLC."
    }
  ] as FundingItem[],
  service: [
    {
      category: "Technical Program Committee",
      entries: [
        "International Conference on Mechanics, Materials and Manufacturing (ICMMM), 2026"
      ]
    },
    {
      category: "Session Chair",
      entries: [
        "International Conference on Mechanics, Materials and Manufacturing (ICMMM), 2023"
      ]
    },
    {
      category: "Conference Reviewer",
      entries: [
        "ASEE Annual Conference & Exposition, 2023, 2024, 2026",
        "ASME International Manufacturing Science and Engineering Conference (MSEC), 2026, 2027",
        "ASME International Mechanical Engineering Congress and Exposition (IMECE), 2026",
        "IEEE Frontiers in Education Conference (FIE), 2025, 2026",
        "IEEE Visualization and Visual Analytics (VIS), 2026",
        "Institute of Industrial and Systems Engineers (IISE) Annual Conference & Expo, 2026",
        "International Conference on Industry of the Future and Smart Manufacturing (ISM), 2026"
      ]
    },
    {
      category: "Journal Reviewer",
      entries: [
        "Applied Soft Computing",
        "Artificial Intelligence and Applications",
        "ASEE Computers in Education",
        "Computer-Aided Design",
        "Computers & Graphics",
        "Computers & Industrial Engineering",
        "Computers in Human Behavior: Artificial Humans",
        "Design Studies",
        "Displays",
        "Engineering Applications of Artificial Intelligence",
        "Engineering with Computers",
        "Expert Systems with Applications",
        "Frontiers in Mechanical Engineering",
        "IEEE Transactions on Computational Social Systems",
        "Image and Vision Computing",
        "International Journal of Information Management Data Insights",
        "Journal of Industrial Information Integration",
        "Neural Networks",
        "Results in Engineering",
        "SoftwareX",
        "Transactions on Graphics"
      ]
    }
  ] as ServiceGroup[],
  awards: [
    {
      name: "Conference Attendance Award",
      organization: "NAPPN Conference 2025 (USDA NIFA DSFAS Program)",
      year: "2025"
    },
    {
      name: "Purdue Graduate Research Assistantship",
      organization: "Purdue University",
      year: "2019 - 2023"
    },
    {
      name: "Best Paper Award Nominee",
      organization: "IFIP PLM 2021",
      year: "2021"
    },
    {
      name: "High-Performance Employee Award",
      organization: "Siemens PLM Software",
      year: "2014, 2016"
    }
  ] as AwardItem[]
};

export const selectedSoftware = [
  {
    name: "CADialogue",
    description:
      "Multimodal LLM-powered conversational assistant for intuitive parametric CAD modeling.",
    href: "https://github.com/Hiram31/CADialogue"
  },
  {
    name: "WritingAssistant",
    description:
      "PopClip-style macOS writing assistant that rewrites, polishes, and drafts text anywhere with configurable AI providers.",
    href: "https://github.com/Hiram31/WritingAssistant"
  }
];

export const githubUsername: string = "Hiram31";

export const scholarLink =
  "https://scholar.google.com/citations?hl=en&user=ophvuUEAAAAJ&view_op=list_works&gmla=AETOMgGIexRBH3CgYxkSHxTbf8OQAA0OkBXGfN86tMLoO8ffZhp_abXFUw_NFJs1fWRlspjUMewdhPL7-qCYYmnS";
