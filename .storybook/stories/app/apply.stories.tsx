import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { siteCopy } from '../../../src/lib/site'
import Page from '../../../src/services/app/page/apply'

const meta = {
  id: 'app-apply',
  title: '사용자/지원',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/apply' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Minor: Story = {
  name: '미성년자',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const year = String(new Date().getFullYear() - 17)
    await userEvent.type(await canvas.findByLabelText(siteCopy.form.birthYear.label), year)
    await expect(canvas.getByLabelText(siteCopy.form.guardianName.label)).toBeVisible()
  },
}
