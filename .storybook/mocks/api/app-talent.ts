import { fn } from 'storybook/test'
import { sampleTalent } from '../../../src/lib/sample-site'
import type { TalentAPI } from '../../../src/services/app/api/talent'

export const talent = {
  find: fn<TalentAPI['find']>(sampleTalent.find),
  findAll: fn<TalentAPI['findAll']>(sampleTalent.findAll),
} satisfies TalentAPI
