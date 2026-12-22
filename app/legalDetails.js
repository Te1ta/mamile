// A blank value displays a draft field. Use “Not applicable” only after review.
// Public information only. Never enter identity documents or private identifiers.
// Set each flag only after the wording and operational commitments are approved.
export const approved = {privacy: false, 'terms-of-use': false, 'terms-of-service': false}
export const contact = {email: 'info@mamile.kz', phone: '+7 777 574 67 57'}

export const provider = {
  'Registered name and legal form': '',
  'Country of registration and registering authority': '',
  'Business identification number (BIN) or applicable public registration number': '',
  'Registered address, including postal code': '',
  'Address for formal notices and complaints': '',
  'Support hours and time zone': '',
  'Authorized representative, title and basis of authority, if applicable': '',
}

export const documents = {
  privacy: {
    'Effective date and version': '',
    'Data owner and operator for accounts and company workspaces': '',
    'Privacy contact and procedure for verifying requests': '',
    'Legal grounds by purpose, consent duration and effect of withdrawal': '',
    'Speech and AI providers, processing countries and transfer safeguards': '',
    'Transfer destinations, onward recipients and grounds for each transfer': '',
    'Voice sample and voiceprint retention after withdrawal or replacement': '',
    'Provider retention and any use of recordings or text for model training': '',
    'Storage locations and deletion periods for audio, voiceprints, archives and backups': '',
    'Website hosting logs, billing records and their retention periods': '',
  },
  'terms-of-use': {
    'Effective date, version and how users accept changes': '',
    'Additional plan restrictions on exports and generated documents, if any': '',
    'Restriction notice channel and appeal response time': '',
  },
  'terms-of-service': {
    'Effective date, version and method of acceptance': '',
    'Eligible customers, covered plans and order terms': '',
    'Billing entity, currency, taxes and payment method': '',
    'Renewal, price change notices and cancellation steps': '',
    'Termination grounds, notice, data export and deletion schedule': '',
    'Covered functions, outage measurement, time zone and partial outages': '',
    'Treatment of maintenance and third-party interruptions': '',
    'Refund verification, payment method and processing time': '',
    'Complaint handling and escalation procedure': '',
    'Any separately agreed business liability limits and exceptions': '',
  },
}

export const jurisdiction = {
  'Governing law and competent courts, subject to mandatory rights': '',
}
