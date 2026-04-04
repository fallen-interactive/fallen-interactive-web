import { getPayload, Payload } from 'payload'
import config from '@/payload.config'

import { beforeAll, describe, expect, it } from 'vitest'

let payload: Payload

describe('API', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  })

  it('fetches the studio site global', async () => {
    const studioSite = await payload.findGlobal({
      slug: 'studio-site',
    })

    expect(studioSite).toBeDefined()
  })

  it('fetches users collection', async () => {
    const users = await payload.find({
      collection: 'users',
    })

    expect(users).toBeDefined()
  })
})
