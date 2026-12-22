import {approved, contact, provider, documents, jurisdiction} from '../legalDetails'
import PolicyLinks, {titles} from '../PolicyLinks'

import {policies} from '../policies'

export const dynamicParams = false
export function generateStaticParams() {
  return Object.keys(policies).map(policy => ({policy}))
}

export async function generateMetadata({params}) {
  const {policy} = await params
  return {title: titles[policy]+' | MAMILE', description: policies[policy][0][1]}
}

function Details({heading, fields}) {
  return <div>
    <h2>{heading}</h2>
    <dl>{Object.entries(fields).map(([label,value]) =>
      <div key={label}>
        <dt>{label}</dt>
        <dd>{value.trim() || <span>[To be confirmed]</span>}</dd>
      </div>
    )}</dl>
  </div>
}

export default async function Policy({params}) {
  const {policy} = await params
  const fields = policy === 'privacy' ? documents[policy] : {...documents[policy], ...jurisdiction}
  const draft = !approved[policy] || Object.values({...provider, ...fields}).some(value => !value.trim())
  return <main className="legal">
    <a href="/">← MAMILE</a>
    <h1>{titles[policy]}</h1>
    {draft && <p className="draft"><strong>Draft for review.</strong> Pending approval. Bracketed fields require confirmation. This draft is not an offer or a request for consent.</p>}
    <p className="identity">MAMILE is the service name. “We” refers to {provider['Registered name and legal form'] || 'the provider identified below'}.</p>
    <div className="legal-jump"><a href="#contact">Contact us</a><a href="#provider">Provider and terms</a></div>
    {policy === 'privacy' && <div className="privacy-questions">
      <strong>Common questions</strong>
      {policies[policy].map(([heading,,id]) => id && <a key={id} href={'#'+id}>{heading}</a>)}
    </div>}
    {policies[policy].map(([heading,body,id]) =>
      <div key={heading}><h2 id={id}>{heading}</h2><p>{body}</p></div>
    )}
    <h2 id="contact">Contact us</h2>
    <address>
      <a href={`mailto:${contact.email}`}>{contact.email}</a>
      <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
    </address>
    <div id="provider"><Details heading="Service provider" fields={provider}/></div>
    <Details heading={policy === 'privacy' ? 'Data processing details' : 'Contract details'} fields={fields}/>
    <PolicyLinks current={policy}/>
  </main>
}
