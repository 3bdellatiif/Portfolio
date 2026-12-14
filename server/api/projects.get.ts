import { projects } from '~/data/portfolio'
export default defineEventHandler(() => projects.filter(p => !p.hidden))
