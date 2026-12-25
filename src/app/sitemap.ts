import { TALENTS_PER_PAGE } from '@/lib/site'
import type { MetadataRoute } from 'next'
import { connection } from 'next/server'
import { config } from '@/server/config'
import { talentApi } from '@/services/app/state/source'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection()
  const base = config.SITE_URL
  if (!base) return []
  const paths = ['/', '/models', '/about', '/apply', '/contact']
  for (let page = 1; ; page++) {
    const talents = await talentApi.findAll({ page, limit: TALENTS_PER_PAGE })
    paths.push(...talents.items.map((talent) => `/models/${talent.id}`))
    if (page >= talents.totalPages) break
  }
  return paths.map((path) => ({ url: new URL(path, base).href }))
}
