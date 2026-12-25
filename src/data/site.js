export const site = {
  name: 'Royal Sparkle London',
  shortName: 'Royal Sparkle',
  tagline: 'A Cleaner Home. A Royal Standard.',
  supportTagline: 'A Little Sparkle. A Royal Difference.',
  whatsapp: 'https://wa.me/message/YQSUPCIBI3ELP1',
  instagram: 'https://www.instagram.com/royalsparklelondon/',
  instagramHandle: '@royalsparklelondon',
  logo: '/media/logo.jpg',
}

/** The short link WhatsApp gives the business; prefilled text is appended where useful. */
export const whatsappLink = (message) =>
  message ? `${site.whatsapp}?text=${encodeURIComponent(message)}` : site.whatsapp

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Our Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Work', to: '/our-work' },
  { label: 'Contact', to: '/contact' },
]

export const services = [
  {
    slug: 'residential-cleaning',
    title: 'Residential Cleaning',
    summary:
      'Professional cleaning for homes and residential spaces, helping create a fresh, comfortable and welcoming environment.',
    detail:
      'Bedrooms, living spaces, kitchens and bathrooms, cleaned with the care you would give them yourself. Whether it is a regular visit or a one-off reset, we work through each room methodically and finish the details that make a space feel looked after.',
    image: '/media/bedroom-grey.jpg',
    imageAlt: 'A freshly made bed with folded towels in a cleaned London bedroom',
    theme: 'photo',
    message: "Hi Royal Sparkle London, I'd like a quote for residential cleaning.",
  },
  {
    slug: 'commercial-cleaning',
    title: 'Commercial Cleaning',
    summary:
      'Reliable cleaning services for commercial environments, helping businesses maintain clean and presentable spaces.',
    detail:
      'Offices and business spaces need to look presentable every day. We agree the scope with you up front, work around your hours where needed, and keep the spaces your clients and team see in the condition they should be.',
    image: null,
    theme: 'navy',
    message: "Hi Royal Sparkle London, I'd like a quote for commercial cleaning.",
  },
  {
    slug: 'kitchen-cleaning',
    title: 'Kitchen Cleaning',
    summary:
      'Careful, detail-led cleaning for the room that works hardest in any home.',
    detail:
      'Worktops, cupboards, splashbacks, sinks and the outside of appliances, along with the corners, handles and edges that are easy to overlook. We treat your kitchen surfaces with care and leave the room genuinely usable again.',
    image: '/media/kitchen-cream.jpg',
    imageAlt: 'A cream shaker kitchen with wiped worktops and a clear sink after cleaning',
    theme: 'photo',
    message: "Hi Royal Sparkle London, I'd like a quote for kitchen cleaning.",
  },
  {
    slug: 'bathroom-cleaning',
    title: 'Bathroom Cleaning',
    summary:
      'Thorough cleaning for bathrooms, from tiles and fixtures to the finishing touches.',
    detail:
      'Baths, showers, basins, tiles and fittings cleaned and polished, with the surfaces dried down so the room feels fresh rather than merely wiped over.',
    image: '/media/bathroom-tiles.jpg',
    imageAlt: 'A tiled bathroom with a polished bath, clear mirror and folded towel',
    theme: 'photo',
    message: "Hi Royal Sparkle London, I'd like a quote for bathroom cleaning.",
  },
  {
    slug: 'detail-deep-cleaning',
    title: 'Detail & Deep Cleaning',
    summary:
      'For spaces that need more than a routine clean, we work through the details others miss.',
    detail:
      'Inside the fridge, behind the appliances, along the skirting and in the places a weekly tidy never reaches. This is the work that changes how a room feels, and it is the part of cleaning we enjoy most.',
    image: '/media/poster-detail-clean.jpg',
    imageAlt: 'A gloved hand at work during a detailed clean in a London apartment',
    theme: 'photo',
    message: "Hi Royal Sparkle London, I'd like to talk about a deep clean.",
  },
]

export const gallery = [
  {
    id: 'living-room',
    type: 'image',
    src: '/media/living-room.jpg',
    alt: 'A London living room with a striped rug, green armchairs and clear, polished surfaces after cleaning',
    title: 'A living room brought back to its best',
    category: 'Living Spaces',
  },
  {
    id: 'bedroom-white',
    type: 'image',
    src: '/media/bedroom-white.jpg',
    alt: 'A guest bedroom with crisp white bedding, folded towels and a freshly vacuumed rug',
    title: 'A guest bedroom, reset and made ready',
    category: 'Bedrooms',
  },
  {
    id: 'bathroom-tiles',
    type: 'image',
    src: '/media/bathroom-tiles.jpg',
    alt: 'A tiled bathroom with a polished bath, streak-free mirror and folded towel',
    title: 'Bathroom detailed, tiles to towel rail',
    category: 'Bathrooms',
  },
  {
    id: 'kitchen-cream',
    type: 'image',
    src: '/media/kitchen-cream.jpg',
    alt: 'A cream shaker kitchen with wiped worktops, a clear sink and a freshly mopped floor',
    title: 'Kitchen cleaned, worktop to floor',
    category: 'Kitchens',
  },
  {
    id: 'transformation',
    type: 'video',
    src: '/media/transformation.mp4',
    poster: '/media/poster-transformation.jpg',
    alt: 'Video walkthrough of a London apartment after a detailed clean',
    title: 'The transformation of a home after a detailed clean',
    category: 'Cleaning Process',
    caption: 'From the Royal Sparkle London Instagram',
  },
  {
    id: 'bedroom-grey',
    type: 'image',
    src: '/media/bedroom-grey.jpg',
    alt: 'A bedroom with a made bed, rolled towels and dusted bedside tables',
    title: 'The finishing touches that make a room',
    category: 'Bedrooms',
  },
  {
    id: 'detail-clean',
    type: 'video',
    src: '/media/detail-clean.mp4',
    poster: '/media/poster-detail-clean.jpg',
    alt: 'Video of a detailed clean in progress in a London apartment',
    title: 'A detailed clean in progress',
    category: 'Cleaning Process',
    caption: 'From the Royal Sparkle London Instagram',
  },
  {
    id: 'kitchen-dining',
    type: 'image',
    src: '/media/kitchen-dining.jpg',
    alt: 'A kitchen and dining area with a wiped table, clear worktops and a swept tiled floor',
    title: 'Kitchen and dining, ready for the day',
    category: 'Kitchens',
  },
]

export const galleryFilters = ['All Work', 'Living Spaces', 'Bedrooms', 'Kitchens', 'Bathrooms', 'Cleaning Process']

export const values = [
  {
    title: 'Attention to Detail',
    text: 'We believe the little details make all the difference.',
    icon: 'detail',
  },
  {
    title: 'Residential & Commercial',
    text: 'Cleaning solutions for homes and commercial spaces.',
    icon: 'buildings',
  },
  {
    title: 'Fast & Affordable',
    text: 'A straightforward approach to professional cleaning.',
    icon: 'clock',
  },
  {
    title: 'A Fresh Standard',
    text: 'Helping spaces look cleaner, fresher and more welcoming.',
    icon: 'sparkle',
  },
]

export const steps = [
  {
    number: '01',
    title: 'Get in Touch',
    text: 'Tell us about the space and the cleaning service you need.',
  },
  {
    number: '02',
    title: 'Discuss Your Requirements',
    text: "We'll discuss your requirements and the next steps.",
  },
  {
    number: '03',
    title: 'Arrange Your Cleaning',
    text: 'Confirm the details and arrange a suitable time.',
  },
]

export const faqs = [
  {
    question: 'What cleaning services do you offer?',
    answer:
      'Royal Sparkle London provides residential and commercial cleaning. Our work covers bedrooms, living spaces, kitchens and bathrooms, along with the more detailed cleaning that everyday routines miss. If you are unsure which service fits your space, message us and we will talk it through.',
  },
  {
    question: 'Do you provide residential and commercial cleaning?',
    answer:
      'Yes. We clean homes — houses and apartments — as well as commercial environments such as offices and other business spaces.',
  },
  {
    question: 'How can I request a quote?',
    answer:
      'Send us a message on WhatsApp or complete the quote form on our contact page. Share the type of space, the cleaning you need and your location, and we will come back to you to discuss it.',
  },
  {
    question: 'Do you cover my area?',
    answer:
      'We work across London. Share your postcode or area when you get in touch and we will confirm whether we can cover your location.',
  },
  {
    question: 'How can I arrange a cleaning?',
    answer:
      'Get in touch, tell us about the space and your requirements, and we will agree the details and arrange a time that suits you.',
  },
  {
    question: 'How much do your cleaning services cost?',
    answer:
      'Every quote is based on the space, its condition and the cleaning required, so we do not publish fixed prices. Tell us what you need and we will discuss the cost with you directly.',
  },
]

export const cleaningTypes = ['Residential Cleaning', 'Commercial Cleaning', 'Other / Not Sure']
export const propertyTypes = ['House', 'Apartment', 'Office', 'Other']
