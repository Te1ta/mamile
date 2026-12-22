export const titles = {
  privacy: 'Privacy Policy',
  'terms-of-use': 'Terms of Use',
  'terms-of-service': 'Terms of Service',
}

export default function PolicyLinks({current}) {
  return <div className="policies" lang="en" dir="ltr">
    {Object.entries(titles).map(([slug,title]) =>
      <a key={slug} href={'/'+slug} aria-current={current===slug?'page':undefined}>{title}</a>
    )}
  </div>
}
