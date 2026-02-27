import type { ExtractedSkills, RoundMapping, ChecklistItem, DayPlan, HistoryEntry } from '../types';
import { extractSkills, getSkillCategoriesPresent, getAllSkills } from './skillExtractor';
import { getCompanyIntel } from './companyIntel';
import { v4 as uuidv4 } from 'uuid';

export function generateRoundMapping(
  skills: ExtractedSkills,
  company?: string
): RoundMapping[] {
  const hasDSA = skills.coreCS.includes('DSA') || skills.languages.length > 0;
  const hasWeb = skills.web.length > 0;
  const hasCloud = skills.cloud.length > 0;
  const companySize = company ? getCompanyIntel(company).sizeCategory : 'Startup';

  const rounds: RoundMapping[] = [];

  if (companySize === 'Enterprise') {
    rounds.push({
      roundTitle: 'Round 1: Online Assessment',
      focusAreas: ['Aptitude', 'Basic Programming', 'Logical Reasoning'],
      whyItMatters: 'Filters large candidate pools. Focus on speed and accuracy.',
    });

    if (hasDSA) {
      rounds.push({
        roundTitle: 'Round 2: DSA & Problem Solving',
        focusAreas: ['Data Structures', 'Algorithms', 'Complexity Analysis', 'Coding'],
        whyItMatters: 'Tests core computer science fundamentals. Most critical round for tech roles.',
      });
    }

    rounds.push({
      roundTitle: `Round ${rounds.length + 1}: Technical Deep Dive`,
      focusAreas: [
        ...skills.web.slice(0, 2),
        ...skills.data.slice(0, 2),
        'System Design (basics)',
        'Projects Discussion',
      ].filter(Boolean),
      whyItMatters: 'Evaluates hands-on experience with your tech stack.',
    });

    rounds.push({
      roundTitle: `Round ${rounds.length + 1}: Managerial & HR`,
      focusAreas: ['Behavioral Questions', 'Culture Fit', 'Career Goals', 'Salary Discussion'],
      whyItMatters: 'Assesses alignment with company values and long-term potential.',
    });
  } else {
    // Startup/Small company rounds
    rounds.push({
      roundTitle: 'Round 1: Practical Coding',
      focusAreas: ['Problem Solving', 'Code Quality', ...skills.languages.slice(0, 2)],
      whyItMatters: 'Startups value immediate productivity. Show clean, working code.',
    });

    if (hasWeb || hasCloud) {
      rounds.push({
        roundTitle: 'Round 2: System & Architecture',
        focusAreas: [
          ...skills.web.slice(0, 3),
          ...skills.cloud.slice(0, 2),
          'Architecture Discussion',
        ].filter(Boolean),
        whyItMatters: 'Tests ability to build and scale products end-to-end.',
      });
    }

    rounds.push({
      roundTitle: `Round ${rounds.length + 1}: Culture & Fit`,
      focusAreas: ['Startup Mindset', 'Ownership', 'Adaptability', 'Team Collaboration'],
      whyItMatters: 'Startups need self-starters who thrive in ambiguity.',
    });
  }

  return rounds;
}

export function generateChecklist(skills: ExtractedSkills): ChecklistItem[] {
  const allSkills = getAllSkills(skills);
  const checklist: ChecklistItem[] = [];

  // Round 1: Basics
  checklist.push({
    roundTitle: 'Round 1: Aptitude & Basics',
    items: [
      'Practice 50+ aptitude questions (quant, logical, verbal)',
      'Review basic programming syntax',
      'Time management strategies',
      'Mock online test practice',
    ],
  });

  // Round 2: DSA + Core CS
  const dsaItems = [
    'Arrays & Strings: 20+ problems',
    'Linked Lists: 10+ problems',
    'Trees & Graphs: 10+ problems',
    'Dynamic Programming basics',
    'Sorting & Searching algorithms',
  ];
  if (skills.coreCS.includes('DSA') || skills.languages.length > 0) {
    checklist.push({
      roundTitle: 'Round 2: DSA + Core CS',
      items: dsaItems,
    });
  }

  // Round 3: Tech Stack
  const techItems: string[] = [];
  if (skills.web.length > 0) {
    techItems.push(...skills.web.slice(0, 3).map((s) => `${s}: Key concepts & common questions`));
  }
  if (skills.data.length > 0) {
    techItems.push(...skills.data.slice(0, 2).map((s) => `${s}: Schema design & queries`));
  }
  if (skills.cloud.length > 0) {
    techItems.push(...skills.cloud.slice(0, 2).map((s) => `${s}: Basics & use cases`));
  }
  techItems.push('Project deep dive: Know every detail', 'System design basics');

  if (techItems.length > 2) {
    checklist.push({
      roundTitle: 'Round 3: Technical Interview',
      items: techItems,
    });
  }

  // Round 4: HR
  checklist.push({
    roundTitle: 'Round 4: Managerial / HR',
    items: [
      'Prepare STAR format stories',
      'Research company thoroughly',
      'Prepare questions to ask interviewer',
      'Salary negotiation research',
      'Why this company? Why this role?',
    ],
  });

  return checklist;
}

export function generate7DayPlan(skills: ExtractedSkills): DayPlan[] {
  const hasDSA = skills.coreCS.includes('DSA') || skills.languages.length > 0;
  const hasWeb = skills.web.length > 0;
  const hasData = skills.data.length > 0;

  const plan: DayPlan[] = [
    {
      day: 1,
      focus: 'Core CS Fundamentals',
      tasks: [
        'Review OOP concepts: Encapsulation, Inheritance, Polymorphism',
        'DBMS: Normalization, Indexing, Transactions',
        'OS: Processes, Threads, Memory Management',
        'Networks: OSI Model, TCP/IP, HTTP/HTTPS',
      ],
    },
    {
      day: 2,
      focus: 'Aptitude & Problem Solving',
      tasks: [
        'Practice quantitative aptitude (30 questions)',
        'Logical reasoning puzzles',
        'Verbal ability practice',
        'Time-bound mock tests',
      ],
    },
    {
      day: 3,
      focus: 'DSA - Data Structures',
      tasks: hasDSA
        ? [
            'Arrays & Strings: 5 problems',
            'Linked Lists: 3 problems',
            'Stacks & Queues: 2 problems',
            'Trees: Traversals & basic problems',
          ]
        : ['Basic coding practice', 'Simple algorithm problems', 'Code readability exercises'],
    },
    {
      day: 4,
      focus: 'DSA - Algorithms',
      tasks: hasDSA
        ? [
            'Sorting algorithms: Quick, Merge, Heap',
            'Binary Search variations',
            'Graph BFS/DFS',
            'Dynamic Programming intro',
          ]
        : ['Problem-solving patterns', 'Pseudo-code practice', 'Debugging exercises'],
    },
    {
      day: 5,
      focus: 'Projects & Resume',
      tasks: [
        'Review all projects: Tech stack, challenges, outcomes',
        'Prepare project explanations (2 minutes each)',
        'Update resume with keywords from JD',
        'Prepare portfolio/GitHub links',
      ],
    },
    {
      day: 6,
      focus: 'Tech Stack Deep Dive',
      tasks: [
        ...(hasWeb ? skills.web.slice(0, 3).map((s) => `${s} core concepts`) : []),
        ...(hasData ? skills.data.slice(0, 2).map((s) => `${s} interview questions`) : []),
        'System design basics',
        'Mock technical interview',
      ].filter(Boolean),
    },
    {
      day: 7,
      focus: 'Revision & Mock Interview',
      tasks: [
        'Review weak areas from practice',
        'Full mock interview with friend/mentor',
        'Company research: Products, culture, recent news',
        'Prepare questions for interviewers',
        'Rest and stay calm',
      ],
    },
  ];

  return plan;
}

export function generateQuestions(skills: ExtractedSkills): string[] {
  const questions: string[] = [];
  const allSkills = getAllSkills(skills);

  // DSA questions
  if (skills.coreCS.includes('DSA') || skills.languages.length > 0) {
    questions.push(
      'Explain the time and space complexity of quicksort. When would you prefer it over mergesort?',
      'How would you find the middle element of a linked list in one pass?',
      'Explain how you would detect a cycle in a linked list.',
      'What is the difference between BFS and DFS? When would you use each?',
      'How would you optimize search in a sorted array?'
    );
  }

  // Language-specific questions
  if (skills.languages.includes('Java')) {
    questions.push(
      'Explain the difference between == and .equals() in Java.',
      'What is the difference between ArrayList and LinkedList?'
    );
  }
  if (skills.languages.includes('Python')) {
    questions.push(
      'Explain list comprehensions in Python.',
      'What are decorators and how do they work?'
    );
  }
  if (skills.languages.includes('JavaScript') || skills.languages.includes('TypeScript')) {
    questions.push(
      'Explain closures in JavaScript.',
      'What is the event loop and how does it work?'
    );
  }

  // Web questions
  if (skills.web.includes('React')) {
    questions.push(
      'Explain the virtual DOM and how React uses it.',
      'What are hooks? Explain useState and useEffect.',
      'How would you manage state in a large React application?'
    );
  }
  if (skills.web.includes('Node.js')) {
    questions.push(
      'How does the Node.js event loop work?',
      'What is middleware in Express.js?'
    );
  }

  // Database questions
  if (skills.data.includes('SQL') || skills.data.includes('MySQL') || skills.data.includes('PostgreSQL')) {
    questions.push(
      'Explain indexing in databases and when it helps.',
      'What is normalization? Explain 1NF, 2NF, 3NF.',
      'How would you optimize a slow-running query?'
    );
  }
  if (skills.data.includes('MongoDB')) {
    questions.push(
      'When would you choose MongoDB over SQL databases?',
      'Explain the concept of sharding in MongoDB.'
    );
  }

  // Cloud questions
  if (skills.cloud.includes('AWS') || skills.cloud.includes('Azure') || skills.cloud.includes('GCP')) {
    questions.push(
      'Explain the difference between IaaS, PaaS, and SaaS.',
      'What is auto-scaling and why is it important?'
    );
  }
  if (skills.cloud.includes('Docker')) {
    questions.push(
      'What is containerization and how does Docker work?',
      'Explain the difference between a Docker image and container.'
    );
  }

  // Core CS questions
  if (skills.coreCS.includes('OOP')) {
    questions.push(
      'Explain the four pillars of OOP with examples.',
      'What is the difference between abstraction and encapsulation?'
    );
  }
  if (skills.coreCS.includes('DBMS')) {
    questions.push(
      'What are ACID properties? Explain each.',
      'Explain the difference between INNER JOIN and LEFT JOIN.'
    );
  }

  // General questions
  questions.push(
    'Tell me about a challenging bug you faced and how you solved it.',
    'How do you keep up with new technologies?',
    'Describe a project you are most proud of and why.',
    'How do you handle conflicts in a team?'
  );

  // Ensure we have exactly 10 questions
  return questions.slice(0, 10);
}

export function calculateReadinessScore(
  jdText: string,
  company?: string,
  role?: string
): number {
  let score = 35;

  const skills = extractSkills(jdText);
  const categories = getSkillCategoriesPresent(skills);

  // +5 per detected category (max 30)
  score += Math.min(categories.length * 5, 30);

  // +10 if company provided
  if (company && company.trim().length > 0) {
    score += 10;
  }

  // +10 if role provided
  if (role && role.trim().length > 0) {
    score += 10;
  }

  // +10 if JD length > 800 chars
  if (jdText.length > 800) {
    score += 10;
  }

  // Cap at 100
  return Math.min(score, 100);
}

export function createAnalysisEntry(
  jdText: string,
  company: string,
  role: string
): HistoryEntry {
  const skills = extractSkills(jdText);
  const baseScore = calculateReadinessScore(jdText, company, role);
  const allSkills = getAllSkills(skills);

  // Initialize all skills as "need practice"
  const skillConfidenceMap: Record<string, 'know' | 'practice'> = {};
  allSkills.forEach((skill) => {
    skillConfidenceMap[skill] = 'practice';
  });

  return {
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    company: company.trim(),
    role: role.trim(),
    jdText,
    extractedSkills: skills,
    roundMapping: generateRoundMapping(skills, company),
    checklist: generateChecklist(skills),
    plan7Days: generate7DayPlan(skills),
    questions: generateQuestions(skills),
    baseScore,
    skillConfidenceMap,
    finalScore: baseScore,
  };
}

export function updateFinalScore(entry: HistoryEntry): number {
  let score = entry.baseScore;

  // +2 for each skill marked "I know"
  // -2 for each skill marked "Need practice"
  Object.entries(entry.skillConfidenceMap).forEach(([skill, confidence]) => {
    if (confidence === 'know') {
      score += 2;
    } else {
      score -= 2;
    }
  });

  // Bounds: 0-100
  return Math.max(0, Math.min(100, score));
}
