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

export interface Project {
  id: string;
  title: string;
  year: string;
  category: string;
  description: string;
  tags: string[];
  longDescription?: string;
  features?: string[];
  architecture?: string;
  githubUrl?: string;
  liveUrl?: string;
  modrinthUrl?: string;
  previewImage?: string;
  previewAlt?: string;
  subProjects?: SubProject[];
  demoType?: 'sakido' | 'poppy-preview' | 'minecraft-mod' | 'small-projects';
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
