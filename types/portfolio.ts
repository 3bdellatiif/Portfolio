export interface Metric { label: string; value: string }
export interface Experience { role: string; place: string; period: string }
export type ProjectLink = { kind: 'live'; url: string } | { kind: 'repo'; url: string }
export interface Project { id: string;image?: string; title: string; summary: string; highlights: string[]; metrics: Metric[]; tags: string[]; links: ProjectLink[]; hidden?: boolean }
export interface TechStack { name: string; items: string[] }
export interface SocialLink { label: string; handle: string; url: string }
export type ContactResult = { ok: true; mailto: string } | { ok: false; errors: string[] }
