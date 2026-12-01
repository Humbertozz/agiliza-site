import { describe, expect, it } from 'vitest'
import { contactIsValid, emptyContact, validateContact } from './contact.ts'

const ids = ['agilize-orla']

function input(partial: Partial<ReturnType<typeof emptyContact>> = {}) {
  return {
    ...emptyContact(),
    name: 'Ana Lima',
    email: 'ana@example.com',
    phone: '(79) 99999-0000',
    message: 'Quero visitar a planta de 3 dormitórios.',
    ...partial,
  }
}

describe('validateContact', () => {
  it('accepts a complete message and an empty development', () => {
    const errors = validateContact(input(), ids)
    expect(contactIsValid(errors)).toBe(true)
  })

  it('accepts a known development and a masked phone', () => {
    const errors = validateContact(input({ developmentId: 'agilize-orla', phone: '79999990000' }), ids)
    expect(errors).toEqual({})
  })

  it('reports each invalid field', () => {
    const errors = validateContact(
      input({
        name: '  Al ',
        email: 'ana@',
        phone: '123',
        interest: 'ligacao',
        developmentId: 'nao-existe',
        message: 'oi',
      }),
      ids,
    )
    expect(errors.name).toMatch(/nome/)
    expect(errors.email).toMatch(/e-mail/)
    expect(errors.phone).toMatch(/DDD/)
    expect(errors.interest).toMatch(/contato/)
    expect(errors.developmentId).toMatch(/lista/)
    expect(errors.message).toMatch(/10/)
  })

  it('trims the name before measuring it', () => {
    expect(validateContact(input({ name: '  Ana  ' }), ids).name).toBeUndefined()
  })
})
