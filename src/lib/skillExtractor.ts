import type { ExtractedSkills } from '../types';

const SKILL_CATEGORIES = {
  coreCS: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks', 'Operating Systems', 'Database Management', 'Computer Networks'],
  languages: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go', 'Golang', 'Rust', 'PHP', 'Ruby', 'Swift', 'Kotlin'],
  web: ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL', 'HTML', 'CSS', 'Angular', 'Vue', 'Django', 'Flask', 'Spring Boot'],
  data: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Elasticsearch', 'Cassandra', 'DynamoDB', 'Oracle', 'SQLite'],
  cloud: ['AWS', 'Azure', 'GCP', 'Google Cloud', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Terraform', 'Jenkins', 'GitHub Actions'],
  testing: ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest', 'Jest', 'Mocha', 'Cucumber', 'TestNG'],
};

export function extractSkills(jdText: string): ExtractedSkills {
  const text = jdText.toLowerCase();
  const skills: ExtractedSkills = {
    coreCS: [],
    languages: [],
    web: [],
    data: [],
    cloud: [],
    testing: [],
    other: [],
  };

  // Extract skills from each category
  Object.entries(SKILL_CATEGORIES).forEach(([category, keywords]) => {
    keywords.forEach((keyword) => {
      const regex = new RegExp(`\\b${keyword.toLowerCase().replace(/\s+/g, '\\s+')}\\b`, 'i');
      if (regex.test(text) && !skills[category as keyof ExtractedSkills].includes(keyword)) {
        skills[category as keyof Omit<ExtractedSkills, 'other'>].push(keyword);
      }
    });
  });

  // If no skills detected, populate with defaults
  const hasAnySkills = Object.values(skills).some((arr) => arr.length > 0);
  if (!hasAnySkills) {
    skills.other = ['Communication', 'Problem solving', 'Basic coding', 'Projects'];
  }

  return skills;
}

export function getAllSkills(skills: ExtractedSkills): string[] {
  return [
    ...skills.coreCS,
    ...skills.languages,
    ...skills.web,
    ...skills.data,
    ...skills.cloud,
    ...skills.testing,
    ...skills.other,
  ];
}

export function getSkillCategoriesPresent(skills: ExtractedSkills): string[] {
  const categories: string[] = [];
  if (skills.coreCS.length > 0) categories.push('coreCS');
  if (skills.languages.length > 0) categories.push('languages');
  if (skills.web.length > 0) categories.push('web');
  if (skills.data.length > 0) categories.push('data');
  if (skills.cloud.length > 0) categories.push('cloud');
  if (skills.testing.length > 0) categories.push('testing');
  return categories;
}
