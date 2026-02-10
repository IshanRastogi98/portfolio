import { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://localhost:3000'

export default function robots() {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: [
                    '/admin',
                    '/admin/',
                    '/admin/dashboard',
                    '/admin/dashboard/',
                    '/admin/dashboard/profile',
                    '/admin/dashboard/projects',
                    '/admin/dashboard/skills',
                    '/admin/dashboard/timeline',
                ],
            },
        ],
        sitemap: `${BASE_URL}/sitemap.xml`,
    }
}
