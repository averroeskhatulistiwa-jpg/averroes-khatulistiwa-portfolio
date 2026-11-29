export const profile = {
  name: 'Averroes Khatulistiwa',
  email: 'averroeskhatulistiwa@gmail.com',
  /** From the CV: SMA Welas Asih, Garut. */
  location: { en: 'Garut, West Java, Indonesia', id: 'Garut, Jawa Barat, Indonesia' },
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
    id: 'instagram',
    label: 'Instagram',
    value: '@averroes_kh',
    href: 'https://instagram.com/averroes_kh',
    enabled: true,
  },
  {
    // Number given by Averroes (29 Nov 2026); opens a chat directly in WhatsApp.
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+62 878-7359-0762',
    href: 'https://wa.me/6287873590762',
    enabled: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: '',
    href: '',
    enabled: false,
  },
]
