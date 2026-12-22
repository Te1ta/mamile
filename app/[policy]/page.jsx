import PolicyLinks, {titles} from '../PolicyLinks'

const policies = {
  privacy: [
    ['Website demo', 'The demo uses fictional meetings and never accesses your microphone. This site saves your language preference in your browser.'],
    ['App data', 'We use your name, work role, email and login credentials to manage access. We process meeting audio, attendance, transcripts, minutes, tasks, chats, files and contract drafts to provide the features you use. Live video is streamed without recording. We do not sell data or use it for advertising.'],
    ['Voice and AI', 'With separate consent, we create a voiceprint to identify you in meetings. You can delete it in Profile. We ask for consent before sending audio to speech recognition providers and transcripts to AI providers for minutes, tasks and drafts. They may process data outside Kazakhstan. Quick recordings on iPhone may use Apple speech recognition.'],
    ['Access and storage', 'Participants and company administrators can see meeting records. Only senders and recipients see chats. MAMILE stores files and databases in Kazakhstan while your account is active unless an administrator deletes them sooner.'],
    ['Your choices', 'Use Profile → Delete account to remove your profile details and voice sample. Your company keeps minutes and tasks without your personal details. Contact us to request a copy, correction or deletion of your data, withdraw consent or ask which providers we use.'],
  ],
  'terms-of-use': [
    ['Your account', 'By using MAMILE, you agree to these rules. MAMILE is for work and is intended for users aged 16 or older. Protect your login and share invitations only with authorized participants.'],
    ['Before recording', 'Tell everyone what will be recorded, how AI will process it and who can access the results. Obtain all required permissions before recording or sharing content.'],
    ['Responsible use', 'Only access meetings, files and workspaces you have permission to use. Do not impersonate others, bypass access controls or disrupt the service.'],
    ['Review AI drafts', 'AI can misidentify speakers and miss details. Check transcripts, decisions, assignments and contract drafts before approving, sharing or relying on them.'],
  ],
  'terms-of-service': [
    ['Subscriptions', 'MAMILE provides meeting recording, transcription, AI drafts and task tracking. Your purchase sets the price and monthly or annual subscription period. The Terms of Use apply to everyone using the service.'],
    ['98% monthly uptime guarantee', 'We guarantee at least 98% availability each calendar month. Availability is the percentage of minutes during your active paid subscription that month when MAMILE is available.'],
    ['Refunds below 98%', 'If availability falls below 98%, we will refund the full monthly fee for the affected month upon request. Annual subscribers receive one-twelfth of the annual fee paid for each affected month.'],
    ['How to request a refund', 'Email or call us using the details below. Include your account email and the affected month so we can verify the outage and process your refund. Refunds require a request.'],
  ],
}

export const dynamicParams = false
export function generateStaticParams() {
  return Object.keys(policies).map(policy => ({policy}))
}

export async function generateMetadata({params}) {
  const {policy} = await params
  return {title: titles[policy]+' | MAMILE', description: policies[policy][0][1]}
}

export default async function Policy({params}) {
  const {policy} = await params
  return <main className="legal">
    <a href="/">← MAMILE</a>
    <h1>{titles[policy]}</h1>
    <time dateTime="2026-12-22">Updated 22 December 2026</time>
    {policies[policy].map(([heading,body]) =>
      <div key={heading}><h2>{heading}</h2><p>{body}</p></div>
    )}
    <address>
      <a href="mailto:info@mamile.kz">info@mamile.kz</a>
      <a href="tel:+77775746757">+7 777 574 67 57</a>
    </address>
    <PolicyLinks current={policy}/>
  </main>
}
