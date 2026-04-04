import configPromise from '@payload-config'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import type { Media } from '@/payload-types'

import { getMediaUrl } from '@/utilities/getMediaUrl'
import { getServerSideURL } from '@/utilities/getURL'

export const dynamic = 'force-dynamic'

type ArtworkItem = {
  altOverride?: string | null
  image?: Media | number | null
  sortOrder?: number | null
}

function isMediaDoc(
  value: ArtworkItem['image'] | Media | number | null | undefined,
): value is Media {
  return Boolean(value && typeof value === 'object' && 'url' in value)
}

function sortArtwork(a: ArtworkItem, b: ArtworkItem) {
  const sortA = a.sortOrder ?? Number.MAX_SAFE_INTEGER
  const sortB = b.sortOrder ?? Number.MAX_SAFE_INTEGER

  if (sortA !== sortB) {
    return sortA - sortB
  }

  return 0
}

export default async function HomePage() {
  const payload = await getPayload({ config: configPromise })
  const studioSite = await payload.findGlobal({
    slug: 'studio-site',
    depth: 1,
  })

  const artwork = [...(studioSite.featuredGame?.artwork || [])].sort(sortArtwork)
  const logo = isMediaDoc(studioSite.logo) ? studioSite.logo : null
  const backgroundImage = isMediaDoc(studioSite.backgroundImage) ? studioSite.backgroundImage : null
  const heroArtwork = artwork[0]
  const galleryArtwork = artwork.slice(1)

  return (
    <main className="relative flex-1 overflow-hidden bg-[#09090b] text-white">
      {backgroundImage?.url ? (
        <div className="absolute inset-0">
          <Image
            alt=""
            aria-hidden
            className="h-full w-full scale-110 object-cover opacity-30 blur"
            fill
            priority
            sizes="100vw"
            src={getMediaUrl(backgroundImage.url, backgroundImage.updatedAt)}
          />
        </div>
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_35%),linear-gradient(180deg,#111827_0%,#09090b_55%,#09090b_100%)]" />
      )}

      <section className="relative container py-8 md:py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:gap-10">
          {logo?.url ? (
            <div className="px-6 py-8 md:px-12 md:py-10 flex-col flex col-span-1 items-center">
              <Image
                alt={logo.alt}
                className="h-auto max-h-28 w-full max-w-4xl object-contain"
                height={logo.height || 240}
                priority
                sizes="(max-width: 1024px) 100vw, 1100px"
                src={getMediaUrl(logo.url, logo.updatedAt)}
                width={logo.width || 1400}
              />
              {studioSite.links?.length ? (
                <nav aria-label="Studio links" className="mt-6 flex flex-wrap gap-3">
                  {studioSite.links.map((link, index) => (
                    <Link
                      className="rounded-full border border-white/14 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/18"
                      href={link.url}
                      key={`${link.url}-${index}`}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              ) : null}
            </div>
          ) : null}

          <div className="w-max-7xl flex items-center justify-center">
            <div className=" max-w-xl">
              {studioSite.featuredGame?.steamUrl && heroArtwork ? (
                (() => {
                  if (!isMediaDoc(heroArtwork.image) || !heroArtwork.image.url) {
                    return null
                  }

                  const image = heroArtwork.image
                  const alt = heroArtwork.altOverride || image.alt

                  return (
                    <Link
                      aria-label={alt}
                      className="group block"
                      href={studioSite.featuredGame.steamUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <div className="overflow-hidden mr-6">
                        <Image
                          alt={alt}
                          className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                          height={image.height || 900}
                          priority
                          sizes="(max-width: 1024px) 100vw, 900px"
                          src={getMediaUrl(image.url, image.updatedAt)}
                          width={image.width || 1600}
                        />
                      </div>
                    </Link>
                  )
                })()
              ) : (
                <div className="rounded-[1.5rem] border border-dashed border-white/15 px-6 py-16 text-sm text-white/60">
                  Add at least one featured game image to populate the homepage.
                </div>
              )}
            </div>

            <aside>
              {studioSite.featuredGame?.steamUrl && galleryArtwork.length ? (
                <div>
                  {galleryArtwork.map((item, index) => {
                    if (!isMediaDoc(item.image) || !item.image.url) {
                      return null
                    }

                    const image = item.image
                    const alt = item.altOverride || image.alt

                    return (
                      <Link
                        aria-label={alt}
                        className="group rounded-[1.5rem] border border-white/10 bg-white/8 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl"
                        href={studioSite.featuredGame.steamUrl}
                        key={`${image.id}-${index + 1}`}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <div className="overflow-hidden rounded-[1rem]">
                          <Image
                            alt={alt}
                            className="aspect-[10/14] h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            height={image.height || 800}
                            sizes="(max-width: 1024px) 50vw, 280px"
                            src={getMediaUrl(image.url, image.updatedAt)}
                            width={image.width || 600}
                          />
                        </div>
                      </Link>
                    )
                  })}
                </div>
              ) : null}
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  title: 'Fallen Interactive',
}
