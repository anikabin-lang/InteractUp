/** Every outbound destination in one place. All were taken from interactup.in and checked on 24 Dec 2026. */
const WHATSAPP_NUMBER = '918383848516'

export const whatsappMessage = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

export const links = {
  community: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
  phoneDisplay: '+91 83838 48516',
  contact: whatsappMessage('Hi InteractUp team, I have a question about the community.'),
  immersion: 'https://interactup.in/immersion.html',
  streakArena: 'https://interactup.in/streak',
  gallery: 'https://interactup.in/gallery',
  committee: 'https://interactup.in/committee',
  officialSite: 'https://interactup.in/',
  /** Asks for a Google sign-in before it opens. */
  startupPitch: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  volunteer: whatsappMessage(
    'I want to volunteer for the NGO, please let me know if there is any space and also let me know Round 1 of selection process.',
  ),
  forms: {
    connectCircle: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
    fluency: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
    mindNutrients: 'https://forms.gle/HPDf9FKAobU9k91t7',
    theatre: 'https://forms.gle/PW6s6u4vn4RMKpxs8',
    cityMeetups: 'https://forms.gle/VrsZXdP883nYTSEh6',
    referrals: 'https://forms.gle/LbWEk6DzjZNLBHP2A',
    linkedinBranding: 'https://lnkd.in/dD9iUi76',
  },
} as const
