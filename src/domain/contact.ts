export const INTERESTS = [
  { value: 'visita', label: 'Agendar visita' },
  { value: 'informacoes', label: 'Receber informações' },
  { value: 'planta', label: 'Pedir a planta' },
  { value: 'outro', label: 'Outro assunto' },
] as const

export type Interest = (typeof INTERESTS)[number]['value']

export interface ContactInput {
  name: string
  email: string
  phone: string
  developmentId: string
  interest: string
  message: string
}

export type ContactField = keyof ContactInput
export type ContactErrors = Partial<Record<ContactField, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function emptyContact(developmentId = ''): ContactInput {
  return {
    name: '',
    email: '',
    phone: '',
    developmentId,
    interest: 'visita',
    message: '',
  }
}

export function validateContact(
  input: ContactInput,
  developmentIds: readonly string[],
): ContactErrors {
  const errors: ContactErrors = {}
  if (input.name.trim().length < 3) {
    errors.name = 'Informe seu nome completo.'
  }
  if (!EMAIL.test(input.email.trim())) {
    errors.email = 'Informe um e-mail válido.'
  }
  const digits = input.phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 11) {
    errors.phone = 'Informe um telefone com DDD.'
  }
  if (!INTERESTS.some((item) => item.value === input.interest)) {
    errors.interest = 'Escolha o tipo de contato.'
  }
  if (input.developmentId !== '' && !developmentIds.includes(input.developmentId)) {
    errors.developmentId = 'Escolha um empreendimento da lista.'
  }
  if (input.message.trim().length < 10) {
    errors.message = 'Escreva uma mensagem com pelo menos 10 caracteres.'
  }
  return errors
}

export function contactIsValid(errors: ContactErrors): boolean {
  return Object.keys(errors).length === 0
}
