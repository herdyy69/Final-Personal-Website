import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'https://herdyansah.my.id'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL
  const currentDate = new Date()

  // Static pages (single language: English only)
  const staticPages = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/profile`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/expertise`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/builds`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/collaboration`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
  ]

  // TODO: Add dynamic project pages from builds/[slug] if needed
  // You can fetch project slugs from your CMS or API here
  // Example:
  // const projects = await getProjects()
  // const projectPages = projects.map((project) => ({
  //   url: `${baseUrl}/builds/${project.slug}`,
  //   lastModified: project.updatedAt || currentDate,
  //   changeFrequency: 'monthly' as const,
  //   priority: 0.6,
  // }))

  return staticPages
}
