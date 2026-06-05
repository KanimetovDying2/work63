export interface Post {
  id: string;
  title: string;
  date: string;
  text: string;
}

export interface PostMutation {
  title: string;
  text: string;
}

export interface StaticPageData {
  title: string;
  content: string;
}
