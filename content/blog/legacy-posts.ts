import type { BlogPost } from '@/lib/blog';
import { LEGACY_BLOG_POSTS_1 } from './legacy-posts-1';
import { LEGACY_BLOG_POSTS_2 } from './legacy-posts-2';
import { LEGACY_BLOG_POSTS_3 } from './legacy-posts-3';

/** All 15 legacy posts migrated from Supabase into repo-local content. */
export const LEGACY_BLOG_POSTS: BlogPost[] = [
  ...LEGACY_BLOG_POSTS_1,
  ...LEGACY_BLOG_POSTS_2,
  ...LEGACY_BLOG_POSTS_3,
];
