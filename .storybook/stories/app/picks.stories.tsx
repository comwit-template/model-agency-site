import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import { siteCopy } from '../../../src/lib/site'
import Page from '../../../src/services/app/page/picks'
import { inquiry } from '../../mocks/api/app-inquiry'

const picks = sampleData.talents.slice(0, 3).map(({ id }, number) => ({ id, number }))
const meta = {
  id: 'app-picks',
  title: '사용자/후보',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/picks' } } },
  beforeEach: () => localStorage.setItem('site:picks', JSON.stringify(picks)),
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Empty: Story = {
  name: '후보 없음',
  beforeEach: () => localStorage.removeItem('site:picks'),
}
export const Missing: Story = {
  name: '빈칸이 있을 때',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: siteCopy.submit.casting }))
    await expect(await canvas.findByText('분야를 골라 주세요.')).toBeVisible()
    await expect(inquiry.create).not.toHaveBeenCalled()
  },
}
