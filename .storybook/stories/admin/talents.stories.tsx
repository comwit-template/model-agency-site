import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { adminRoutes } from '../../../src/lib/admin-routes'
import Page from '../../../src/services/admin/page/talents'

const meta = {
  id: 'admin-talents',
  title: '어드민/모델',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.talents } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
