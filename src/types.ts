export interface Resource {
  id: string
  title: string
  desc: string
  url: string
  category: 'basics' | 'frontend' | 'backend' | 'mobile' | 'infra' | 'ai' | 'opencourses'
  tags: string[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  free: boolean
  lang: 'zh' | 'en' | 'both'
  type: 'course' | 'book' | 'docs' | 'video' | 'tool' | 'practice'
  icon?: string
  tab?: string
  school?: string
}

export interface Direction {
  id: string
  name: string
  icon: string
  desc: string
  color: string
  bgColor: string
  borderColor: string
  route: string
}
