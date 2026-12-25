import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Page from '../../../src/services/app/page/models'
import { talent } from '../../mocks/api/app-talent'

const meta = {
  id: 'app-models',
  title: '사용자/모델',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/models' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Empty: Story = {
  name: '모델 없음',
  beforeEach: () => {
    talent.findAll.mockResolvedValueOnce({ items: [], total: 0, page: 1, limit: 200, totalPages: 0 })
  },
}
