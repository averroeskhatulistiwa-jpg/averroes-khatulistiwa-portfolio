export const profile = {
  name: 'Averroes Khatulistiwa',
  email: 'averroeskhatulistiwa@gmail.com',
}

export interface ContactChannel {
  id: string
  label: string
  value: string
  href: string
  /** Flip to true and fill in `value`/`href` once this channel is finalized. */
  enabled: boolean
}

export const contactChannels: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    enabled: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: '',
    href: '',
    enabled: false,
  },
  // WhatsApp intentionally omitted — number not yet finalized.
]
