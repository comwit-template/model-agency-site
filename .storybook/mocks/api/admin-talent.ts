import { fn } from 'storybook/test'
import { sampleTalent } from '../../../src/lib/sample-site'
import type { AdminTalentAPI } from '../../../src/services/admin/api/talent'

export const talent = {
  findAll: fn<AdminTalentAPI['findAll']>(sampleTalent.findAll),
  find: fn<AdminTalentAPI['find']>(sampleTalent.find),
  save: fn<AdminTalentAPI['save']>(async (id) => id ?? 'new-talent'),
  move: fn<AdminTalentAPI['move']>(async () => {}),
  remove: fn<AdminTalentAPI['remove']>(async () => {}),
} satisfies AdminTalentAPI
