// Dirección pública del sitio. Si NEXT_PUBLIC_SITE_URL no está definida
// (por ejemplo, en Vercel), se usa el dominio de producción y no localhost.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.juliagomezg.com').replace(/\/$/, '')
