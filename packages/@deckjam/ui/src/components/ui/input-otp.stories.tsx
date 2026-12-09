import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from './input-otp'

const meta = preview.meta({ component: InputOTP })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <div>
      <label htmlFor="codigo-confirmacao">Código de confirmação</label>
      <InputOTP id="codigo-confirmacao" maxLength={6} inputMode="numeric" pattern="[0-9]*">
        <InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /></InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup><InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} /></InputOTPGroup>
      </InputOTP>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Código de confirmação')
    await userEvent.type(input, '750942')
    await expect(input).toHaveValue('750942')
  },
})
