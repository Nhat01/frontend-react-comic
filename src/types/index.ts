export interface Comic {
  _id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  chapterCount?: number;
}

export interface Chapter {
  _id: string;
  comicId: string;
  title: string;
  chapterNumber: number;
  pages: string[];
}

export interface ChapterNav {
  prev?: {
    _id: string;
    chapterNumber: number;
  };
  next?: {
    _id: string;
    chapterNumber: number;
  };
}