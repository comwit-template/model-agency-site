import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import { siteCopy } from '../../../src/lib/site'
import { contactSheet } from '../../../src/lib/site/sheet'
import Page from '../../../src/services/app/page/home'

const { talents } = sampleData
const [first] = contactSheet(talents)
const meta = {
  id: 'app-home',
  title: '사용자/홈',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/' } } },
  beforeEach: () => localStorage.removeItem('site:picks'),
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '필름 다섯 줄' }
export const Circled: Story = {
  name: '후보에 동그라미',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const { talent, number } = first
    const frame = await canvas.findByRole('button', {
      name: `${talent.name}, ${talent.height}cm, ${number}번 칸`,
    })
    await expect(frame.querySelector('svg')).toBeNull()
    await userEvent.click(frame)
    await expect(frame).toHaveAttribute('aria-pressed', 'true')
    const tray = await canvas.findByRole('link', { name: new RegExp(siteCopy.label.casting) })
    await waitFor(() => expect(tray).toBeVisible())
    await userEvent.click(frame)
    await expect(frame).toHaveAttribute('aria-pressed', 'false')
  },
}
export const Filtered: Story = {
  name: '키와 분야로 추리기',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const [field] = first.talent.fields
    const fits = talents.filter((talent) => talent.fields.includes(field)).length
    await userEvent.click(await canvas.findByRole('button', { name: field }))
    await expect(canvas.getByRole('status')).toHaveTextContent(`${fits}명`)
  },
}
