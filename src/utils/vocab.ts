import type { Article } from '../types/app'

export function articleColorClass(article: Article): string {
  if (!article) return 'word-neutral'
  return article.includes('/') ? 'word-dual' : `word-${article}`
}
