import { company } from '../domain/company.ts'
import { developments } from '../domain/developments.ts'
import { ContactForm } from '../components/contact/ContactForm.tsx'
import { usePageTitle } from '../hooks/usePageTitle.ts'

export function ContactPage() {
  usePageTitle('Contato · Agilize Empreendimentos')
  const options = developments.map((item) => ({ id: item.id, name: item.name }))

  return (
    <div className="page">
      <div className="container contact-layout">
        <section>
          <header className="page-intro">
            <p className="eyebrow">Contato</p>
            <h1>Fale com a Agilize</h1>
            <p className="lede">
              Diga o empreendimento, a planta e o melhor horário. Nesta versão a mensagem não é enviada.
            </p>
          </header>
          <ContactForm developments={options} />
        </section>
        <aside className="office">
          <h2>Escritório</h2>
          <p>
            {company.addressLines[0]}
            <br />
            {company.addressLines[1]}
          </p>
          <dl className="facts">
            <div>
              <dt>Horário</dt>
              <dd>{company.hours}</dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </dd>
            </div>
            <div>
              <dt>Telefone</dt>
              <dd>
                {company.phone}
                <br />
                <span className="fine-print">{company.phoneNote}</span>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  )
}
