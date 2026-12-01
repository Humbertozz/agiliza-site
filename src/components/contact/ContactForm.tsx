import { useState, type FormEvent, type ReactNode } from 'react'
import {
  INTERESTS,
  contactIsValid,
  emptyContact,
  validateContact,
  type ContactErrors,
  type ContactInput,
} from '../../domain/contact.ts'

interface ContactOption {
  id: string
  name: string
}

interface ContactFormProps {
  developments: readonly ContactOption[]
  initialDevelopmentId?: string
  idPrefix?: string
}

export function ContactForm({
  developments,
  initialDevelopmentId = '',
  idPrefix = 'contato',
}: ContactFormProps) {
  const [values, setValues] = useState<ContactInput>(() => emptyContact(initialDevelopmentId))
  const [errors, setErrors] = useState<ContactErrors>({})
  const [sent, setSent] = useState(false)
  const ids = developments.map((item) => item.id)

  function update<K extends keyof ContactInput>(key: K, value: ContactInput[K]) {
    setValues((current) => ({ ...current, [key]: value }))
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateContact(values, ids)
    setErrors(nextErrors)
    if (!contactIsValid(nextErrors)) return
    setSent(true)
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <h2>Interesse registrado neste protótipo.</h2>
        <p>Nenhum dado foi enviado. A mensagem ficou apenas nesta tela.</p>
        <button
          className="button button-ghost"
          type="button"
          onClick={() => {
            setValues(emptyContact(initialDevelopmentId))
            setErrors({})
            setSent(false)
          }}
        >
          Enviar outra mensagem
        </button>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      {Object.keys(errors).length > 0 ? (
        <p className="form-alert" role="alert">
          Revise os campos destacados.
        </p>
      ) : null}
      <div className="form-grid">
        <Field
          id={`${idPrefix}-name`}
          label="Nome"
          error={errors.name}
          className="span-2"
        >
          <input
            id={`${idPrefix}-name`}
            name="name"
            autoComplete="name"
            value={values.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
            onChange={(event) => update('name', event.target.value)}
          />
        </Field>
        <Field id={`${idPrefix}-email`} label="E-mail" error={errors.email}>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? `${idPrefix}-email-error` : undefined}
            onChange={(event) => update('email', event.target.value)}
          />
        </Field>
        <Field id={`${idPrefix}-phone`} label="Telefone" error={errors.phone}>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="(79) 90000-0000"
            value={values.phone}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? `${idPrefix}-phone-error` : undefined}
            onChange={(event) => update('phone', event.target.value)}
          />
        </Field>
        <Field id={`${idPrefix}-development`} label="Empreendimento" error={errors.developmentId}>
          <select
            id={`${idPrefix}-development`}
            name="development"
            value={values.developmentId}
            aria-invalid={errors.developmentId ? true : undefined}
            aria-describedby={errors.developmentId ? `${idPrefix}-development-error` : undefined}
            onChange={(event) => update('developmentId', event.target.value)}
          >
            <option value="">Nenhum empreendimento específico</option>
            {developments.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </Field>
        <Field id={`${idPrefix}-interest`} label="Assunto" error={errors.interest}>
          <select
            id={`${idPrefix}-interest`}
            name="interest"
            value={values.interest}
            aria-invalid={errors.interest ? true : undefined}
            aria-describedby={errors.interest ? `${idPrefix}-interest-error` : undefined}
            onChange={(event) => update('interest', event.target.value)}
          >
            {INTERESTS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id={`${idPrefix}-message`} label="Mensagem" error={errors.message} className="span-2">
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            rows={5}
            value={values.message}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? `${idPrefix}-message-error` : undefined}
            onChange={(event) => update('message', event.target.value)}
          />
        </Field>
      </div>
      <div className="form-actions">
        <button className="button" type="submit">
          Registrar interesse
        </button>
        <p>A mensagem não sai deste navegador.</p>
      </div>
    </form>
  )
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string
  label: string
  error?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className ? `field ${className}` : 'field'}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  )
}
