import { basicsResources } from './basics'
import { frontendResources } from './frontend'
import { backendResources } from './backend'
import { mobileResources } from './mobile'
import { infraResources } from './infra'
import { aiResources } from './ai'
import { opencoursesResources } from './opencourses'
import type { Direction } from '../types'

export const allResources = [
  ...basicsResources,
  ...frontendResources,
  ...backendResources,
  ...mobileResources,
  ...infraResources,
  ...aiResources,
  ...opencoursesResources,
]

export const directions: Direction[] = [
  {
    id: 'basics',
    name: '计算机基础',
    icon: '🖥️',
    desc: '操作系统、命令行、Git、计算机网络、数据结构与算法',
    color: '#3B82F6',
    bgColor: '#EFF6FF',
    borderColor: '#3B82F6',
    route: '/basics'
  },
  {
    id: 'frontend',
    name: '前端开发',
    icon: '🎨',
    desc: 'HTML/CSS/JS 基础、Vue/React 框架、工程化、性能优化',
    color: '#F97316',
    bgColor: '#FFF7ED',
    borderColor: '#F97316',
    route: '/frontend'
  },
  {
    id: 'backend',
    name: '后端开发',
    icon: '⚙️',
    desc: 'Python/Node.js/Java/Go、API 设计、数据库操作',
    color: '#22C55E',
    bgColor: '#F0FDF4',
    borderColor: '#22C55E',
    route: '/backend'
  },
  {
    id: 'mobile',
    name: '移动开发',
    icon: '📱',
    desc: 'Android/iOS 原生开发、Flutter/React Native 跨平台',
    color: '#A855F7',
    bgColor: '#FAF5FF',
    borderColor: '#A855F7',
    route: '/mobile'
  },
  {
    id: 'infra',
    name: '数据库 & 服务器',
    icon: '🗄️',
    desc: 'MySQL/PostgreSQL/Redis、Linux 服务器、Docker、云服务',
    color: '#06B6D4',
    bgColor: '#ECFEFF',
    borderColor: '#06B6D4',
    route: '/infra'
  },
  {
    id: 'ai',
    name: 'AI & 机器学习',
    icon: '🤖',
    desc: '数据科学、机器学习、深度学习、大模型应用、数学基础',
    color: '#EC4899',
    bgColor: '#FDF2F8',
    borderColor: '#EC4899',
    route: '/ai'
  },
  {
    id: 'opencourses',
    name: '名校公开课',
    icon: '🎓',
    desc: '哈佛 CS50、MIT、Stanford、吴恩达课程等顶级资源',
    color: '#EAB308',
    bgColor: '#FEFCE8',
    borderColor: '#EAB308',
    route: '/opencourses'
  }
]

export { basicsResources, frontendResources, backendResources, mobileResources, infraResources, aiResources, opencoursesResources }
