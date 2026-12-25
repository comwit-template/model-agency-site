import 'server-only'
import type { ImageAsset } from '../../src/lib/image'
import type { SiteContent } from '../../src/lib/site'
import { sampleData } from '../../src/lib/sample-site'
import { siteRepository, talentRepository } from '../../src/server/repository'

const { content, talents } = sampleData

/** 견본이 쓰는 사진. 키는 `/site/iseo-1.webp` 같은 화면 주소, 값은 파일 위치다. */
export function samplePhotos(): Record<string, string> {
  const { hero, about, contact } = content
  const images = [
    hero.photo,
    hero.photoTall,
    about.photo,
    about.photoTall,
    ...about.scenes.map(({ image }) => image),
    contact.photo,
    contact.photoTall,
    ...talents.flatMap(({ portrait, full, frames }) => [
      portrait,
      full,
      ...frames.map(({ image }) => image),
    ]),
  ].filter((image) => image !== null)
  return Object.fromEntries(images.map(({ url }) => [url, `public${url}`]))
}

/**
 * 견본 정보, 화면, 모델을 DB로 옮긴다. 중간에 멈춰도 다시 실행하면 없는 것만 채운다.
 * 관리자가 고친 내용은 덮지 않고, 지운 모델을 되살리지 않는다.
 */
export async function seedSite(photos: Record<string, ImageAsset>) {
  const stored = ({ url }: ImageAsset) => photos[url]
  let added = 0
  for (const [index, { id, ...talent }] of talents.entries()) {
    if (await talentRepository.exists(id)) continue
    await talentRepository.create(
      {
        ...talent,
        portrait: stored(talent.portrait),
        full: talent.full && stored(talent.full),
        frames: talent.frames.map((frame) => ({ ...frame, image: stored(frame.image) })),
      },
      id,
      index,
    )
    added += 1
  }

  const siteKept = (await siteRepository.find()) !== null
  if (!siteKept) {
    const { hero, about, contact } = content
    await siteRepository.save({
      ...content,
      hero: {
        ...hero,
        photo: stored(hero.photo),
        photoTall: hero.photoTall && stored(hero.photoTall),
      },
      about: {
        ...about,
        photo: stored(about.photo),
        photoTall: about.photoTall && stored(about.photoTall),
        scenes: about.scenes.map((scene) => ({ ...scene, image: stored(scene.image) })),
      },
      contact: {
        ...contact,
        photo: stored(contact.photo),
        photoTall: contact.photoTall && stored(contact.photoTall),
      },
    } satisfies SiteContent)
  }
  return { added, siteKept }
}
