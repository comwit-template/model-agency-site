import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { siteCopy } from '../../../src/lib/site'
import Page from '../../../src/services/app/page/contact'
import { inquiry } from '../../mocks/api/app-inquiry'

const { form, submit, consent } = siteCopy
const meta = {
  id: 'app-contact',
  title: '사용자/문의',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/contact' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Sent: Story = {
  name: '보낸 뒤',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(await canvas.findByLabelText(form.contactNote.label), '안녕하세요')
    await userEvent.type(canvas.getByLabelText(form.name.label), '홍길동')
    await userEvent.type(canvas.getByLabelText(form.phone.label), '01000000000')
    await userEvent.click(canvas.getByLabelText(consent.label))
    await userEvent.click(canvas.getByRole('button', { name: submit.contact }))
    await expect(inquiry.create).toHaveBeenCalled()
    await expect(await canvas.findByText('일반 문의를 접수했습니다')).toBeVisible()
  },
}
