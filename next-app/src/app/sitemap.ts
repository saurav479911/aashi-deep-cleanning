import { MetadataRoute } from 'next'
import fs from 'fs'
import path from 'path'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://aashideepcleaning.com' // Replace with actual domain

  // Base routes
  const routes = [
    '',
    '/about-us',
    '/contact-us',
    '/gallery',
    '/reviews'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  // Dynamic service routes
  const dataPath = path.join(process.cwd(), "src", "data", "services.json");
  let services = [];
  try {
    services = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  } catch (e) {
    console.error("Could not load services for sitemap");
  }

  const serviceRoutes = services.map((service: any) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  return [...routes, ...serviceRoutes]
}
