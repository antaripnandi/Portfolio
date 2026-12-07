export interface SongTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  audioUrl?: string;
  spotifyUrl?: string;
  duration: string;
  genre: string;
  year: string;
}

export interface SubProject {
  name: string;
  year: string;
  stack: string;
  summary: string;
  githubUrl?: string;
}

export interface CaseStudyVisual {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudyFeatureGroup {
  title: string;
  items: string[];
}

export interface ProjectCaseStudy {
  typeLabel: string;
  heroImage?: string;
  heroAlt?: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  whatDoesItDo: string[];
  calloutQuote?: string;
  visuals?: CaseStudyVisual[];
  featureGroups: CaseStudyFeatureGroup[];
  engineeringSummary: string[];
  stackServices: string[];
  ideaBehind: string[];
}

export interface Project {
  id: string;
  title: string;
  year: string;
  category: string;
  description: string;
  tags: string[];
  longDescription?: string;
  features?: string[];
  tradeOffs?: string[];
  architecture?: string;
  githubUrl?: string;
  liveUrl?: string;
  modrinthUrl?: string;
  previewImage?: string;
  previewAlt?: string;
  subProjects?: SubProject[];
  demoType?: 'sakido' | 'poppy-preview' | 'minecraft-mod' | 'small-projects';
  caseStudy?: ProjectCaseStudy;
}

export interface Interest {
  id: string;
  title: string;
  description: string;
  tag: string;
  highlight?: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  tag: string;
}

export interface NowTopic {
  title: string;
  items: {
    icon: string;
    text: string;
    detail?: string;
  }[];
}
