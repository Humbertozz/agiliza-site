import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ContactForm } from './ContactForm.tsx'

describe('ContactForm', () => {
  it('blocks an empty message and then confirms it stayed on the page', async () => {
    const user = userEvent.setup()
    render(
      <ContactForm
        developments={[{ id: 'agilize-orla', name: 'Agilize Orla' }]}
        initialDevelopmentId="agilize-orla"
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Registrar interesse' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Revise os campos destacados.')
    expect(screen.getByLabelText('Nome')).toHaveAttribute('aria-invalid', 'true')

    await user.type(screen.getByLabelText('Nome'), 'Ana Lima')
    await user.type(screen.getByLabelText('E-mail'), 'ana@example.com')
    await user.type(screen.getByLabelText('Telefone'), '79999990000')
    await user.type(screen.getByLabelText('Mensagem'), 'Quero visitar a planta de 3 dormitórios.')
    await user.click(screen.getByRole('button', { name: 'Registrar interesse' }))

    expect(screen.getByRole('status')).toHaveTextContent('Nenhum dado foi enviado')
    await user.click(screen.getByRole('button', { name: 'Enviar outra mensagem' }))
    expect(screen.getByLabelText('Nome')).toHaveValue('')
  })
})
