export async function POST(): Promise<Response> {
  return new Response('Seed endpoint is disabled for this site.', { status: 410 })
}
