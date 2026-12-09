import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { Questionnaire, QuestionnaireItem, QuestionnaireTitle, QuestionnaireChoices, QuestionnaireChoice, QuestionnaireActions, QuestionnaireSubmit } from './questionnaire'

const meta = preview.meta({ component: Questionnaire })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <Questionnaire className="max-w-72">
      <QuestionnaireItem name="frequencia" required>
        <QuestionnaireTitle>Quando deseja receber o resumo do projeto?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="semanal">Uma vez por semana</QuestionnaireChoice>
          <QuestionnaireChoice value="mensal">Uma vez por mês</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireActions><QuestionnaireSubmit>Salvar frequência</QuestionnaireSubmit></QuestionnaireActions>
      </QuestionnaireItem>
    </Questionnaire>
  ),
  play: async ({ canvas, userEvent }) => {
    const option = canvas.getByRole('radio', { name: /uma vez por mês/i })
    await userEvent.click(option)
    await expect(option).toBeChecked()
  },
})
