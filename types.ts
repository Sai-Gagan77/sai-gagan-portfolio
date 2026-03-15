export interface Profile {
  network: string;
  username: string;
  url: string;
}

export interface Location {
  city: string;
  state: string;
  country: string;
}

export interface Basics {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: Location;
  summary: string;
  profiles: Profile[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string[];
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  highlights: string[];
  link?: string;
}

export interface Education {
  institution: string;
  degree: string;
  field?: string;
  startDate?: string;
  endDate?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}

export interface PortfolioData {
  basics: Basics;
  skills: SkillCategory[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  certifications: Certification[];
  preferences: {
    preferredLocations: string[];
    openToRelocation: boolean;
    targetRoles: string[];
  };
}