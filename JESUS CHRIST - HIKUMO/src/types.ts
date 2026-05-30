export interface Project {
  id: string;
  title: string;
  category: 'cgi' | 'motion' | 'spatial';
  year: string;
  client: string;
  role: string;
  software: string[];
  thumbnail: string;
  highRes: string;
  videoUrl?: string; // YouTube or Vimeo embed ID, e.g., 'vimeo_id' or 'youtube_id'
  videoLoopUrl?: string; // Seamless high-performance looping MP4/WebM
  description: string;
  details: string[];
}

export interface Inquiry {
  id: string;
  clientName: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
  createdAt: string;
}
