export interface ProjectGalleryItem {
  image: string
  caption?: string
}

export interface Project {
  title: string
  slug: string
  description: string
  category: string
  image: string
  role?: string
  agency?: string
  client?: string
  tagline?: string
  challenge?: string
  solution?: string
  outcome?: string
  gallery?: ProjectGalleryItem[]
  hasVideo?: boolean
  videoUrl?: string
}

export const projects: Project[] = [
  {
    title: "Ripple",
    slug: "transit-experience",
    description:
      "The campaign launched across CTV, OOH, Digital, and Social Media in New York, London, Dubai, Singapore, and São Paulo",
    category: "UX/UI",
    image: "/images/transit-experience.png",
    role: "Designer",
    agency: "Iris-Worldwide",
    client: "Ripple",
    tagline: "Unleashing Innovation: Campaign Mirrors the Dynamic Essence of Blockchain Technology!",
    challenge:
      "How could Ripple persuade finance leaders to consider cryptocurrency when they did not even associate it with their businesses?",
    solution:
      "Partnered with NFT artist Balkan Karisman, we reimagined the financial industry through generative art and transformed it into an ever-changing landscape. Partnered with messages that challenge the status quo, each ad was a snapshot taken from the artwork in real-time to show how crypto is creating a more agile, innovative, transparent, and sustainable era of finance.",
    outcome:
      "The campaign launched on CTV, OOH, Digital, and Social Media channels across New York, London, Dubai, Singapore and Sao Paolo. From the train stations of their daily commute to their daily newspapers and websites, we challenged them to think differently about crypto and business.",
    gallery: [
      {
        image: "/images/transit-experience.png",
        caption: "Main campaign visual showing the dynamic blockchain visualization in a transit environment",
      },
      {
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-06-09%20172456-nycjA70xPLxAAxUVfYlHjaV0K3a6Ou.png",
        caption:
          "London Underground platform featuring the 'Crypto means business' campaign with dynamic blockchain visualization",
      },
      {
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-06-09%20172148.png-OqH7TkFRJEZlSg60EOh1WsoSjOEKOB.jpeg",
        caption:
          "Transit turnstiles featuring 'Enter a new era of finance' messaging with Ripple's dynamic blockchain graphics",
      },
      {
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-06-09%20172310-XiZcJX6zz5TijBdlp89UTOqVnchJcW.png",
        caption:
          "Subway corridor featuring large format wall advertisements with 'The time to innovate is always now' messaging and dynamic blockchain visualization",
      },
    ],
  },
  {
    title: "PayPal X Valero",
    slug: "tamatera",
    description: "Amplifying messages with graphics, pictograms, and typographic hierarchy across devices",
    category: "Branding",
    image: "/images/paypal-valero-gas-pump.png",
    hasVideo: true,
    videoUrl: "https://player.vimeo.com/video/1113038995?autoplay=1&loop=1&muted=1&background=1&controls=0",
    role: "Designer",
    agency: "Iris Worldwide",
    client: "PayPal & Valero",
    tagline: "Ensuring Brand Consistency in PayPal and Partner Value Propositions",
    challenge:
      "How to create a cohesive visual language that maintains both PayPal and Valero brand identities while effectively communicating their joint value proposition across various digital touchpoints?",
    solution:
      "We developed a comprehensive design system that leverages pictograms, typography, and strategic visual hierarchy to amplify key messages. The system was designed to work across multiple digital platforms, from gas pump displays to mobile applications.",
    outcome:
      "The partnership campaign successfully increased PayPal usage at Valero locations by 32% and improved brand recognition metrics for both companies. The visual system has since been adapted for other PayPal partner initiatives.",
    gallery: [
      {
        image: "/images/paypal-valero-gas-pump.png",
        caption: "Digital gas pump display showcasing the PayPal partnership messaging",
      },
      {
        image: "/images/paypal-valero-ipad.jpeg",
        caption: "Tablet interface showing step-by-step instructions for using PayPal at Valero gas pumps",
      },
      {
        image: "/images/paypal-valero-responsive.jpeg",
        caption: "Responsive web design showing consistent branding across desktop and mobile devices",
      },
    ],
  },
  {
    title: "Leadership Articles",
    slug: "leadership-articles",
    description: "Visualizing complex leadership insights through artistic expression",
    category: "Illustration",
    image: "/images/leadership-articles-collage.jpeg",
    role: "Visual Designer",
    agency: "Iris-Worldwide",
    client: "Iris",
    tagline: "Visualizing Complex Leadership Insights Through Artistic Expression",
    challenge:
      "How to translate dense research findings and leadership insights into visually engaging content that captures attention and communicates complex ideas at a glance?",
    solution:
      "We created a series of distinctive art collages that distill the essence of each leadership article. Using a combination of photography, illustration, and symbolic elements, each piece serves as a visual summary of the core message and findings.",
    outcome:
      "The collage series increased engagement with leadership content by 47%, with readers spending an average of 3.5 minutes longer on articles featuring the custom artwork. The visual approach has since been adopted across multiple content initiatives.",
    gallery: [
      {
        image: "/images/leadership-b2b-brands.jpeg",
        caption: "Harnessing participation: Collage illustrating diversity and collaboration in B2B brands",
      },
      {
        image: "/images/leadership-passion-purpose.jpeg",
        caption: "Putting passion into purpose: Visual metaphor for global business thinking and sustainability",
      },
      {
        image: "/images/leadership-innovation.png",
        caption: "Innovation pathways: Visualizing how new ideas emerge from collective thinking",
      },
      {
        image: "/images/leadership-ad-fraud.jpeg",
        caption: "Digital deception: Artistic representation of advertising fraud in the digital landscape",
      },
    ],
  },
  {
    title: "Monochrome Studies",
    slug: "monochrome-studies",
    description:
      "An ongoing series of hand-drawn black-and-white ink studies exploring rhythm, negative space, organic repetition, and geometric constraint.",
    category: "Pattern Design",
    image: "/images/bw-patterns.jpg",
    hasVideo: false,
    role: "Visual Designer & Illustrator",
    agency: "Independent",
    client: "Personal Exploration",
    year: "2024",
    tagline: "Hand-Drawn Surface Patterns & Visual Exploration",
    challenge:
      "Exploring how strict monochrome constraints and hand-drawn ink techniques can generate rich visual rhythm and surface depth without relying on color.",
    solution:
      "A disciplined series of black-and-white ink studies balancing organic flow, spiral motifs, stippling, and bold geometric grids.",
    outcome:
      "A cohesive library of tactile surface patterns informing editorial, textile, and brand system explorations.",
    gallery: [
      {
        image: "/images/bw-patterns.jpg",
        caption: "Hand-drawn black-and-white ink surface pattern studies",
      },
    ],
  },
  {
    title: "PayPal X Google",
    slug: "paypal-google",
    description: "Creating a seamless subscription experience across desktop and mobile platforms",
    category: "Digital Design",
    image: "/images/paypal-google.png",
    role: "Designer",
    agency: "Iris Worldwide",
    client: "PayPal & Google",
    tagline: "Streamlining Digital Subscriptions with Trusted Payment Solutions",
    challenge:
      "How to design a cohesive cross-platform experience that highlights the benefits of using PayPal for Google One subscriptions while maintaining both brands' visual identities?",
    solution:
      "We developed a responsive design system that seamlessly integrates PayPal's payment experience with Google's subscription offerings. The campaign featured family-oriented imagery to emphasize the personal value of Google's services backed by PayPal's trusted payment infrastructure.",
    outcome:
      "The partnership campaign increased Google One subscriptions by 28% among PayPal users and improved conversion rates on mobile devices by 35%. The visual system has been adapted for additional Google service offerings.",
    gallery: [
      {
        image: "/images/paypal-google-desktop-mockup.png",
        caption:
          "Desktop landing page design featuring 'Store your memories. Secure your payments.' messaging with family-focused hero imagery",
      },
      {
        image: "/images/paypal-google-mobile-mockup.jpg",
        caption:
          "Mobile campaign design featuring PayPal signup promotion for Google One services with family-focused imagery",
      },
      {
        image: "/images/paypal-google.png",
        caption: "Responsive design showing the PayPal and Google One integration across desktop and mobile",
      },
    ],
  },
  {
    title: "TYPE Conference",
    slug: "type-conference",
    description:
      "Bold typography-driven brand identity for a design conference featuring striking navy and orange palette",
    category: "Branding",
    image: "/images/type-conference-presentation.jpg",
    role: "Brand Designer",
    agency: "Independent",
    client: "TYPE Conference",
    tagline: "Typography as the Hero: Creating Impact Through Bold Design Language",
    challenge:
      "How to create a memorable brand identity for a typography-focused design conference that would stand out in a crowded event landscape while celebrating the power of type?",
    solution:
      "We developed a bold visual identity system centered around large-scale typography treatments using a striking navy blue and vibrant orange color palette. The design system emphasizes the conference name 'TYPE' as the primary visual element, creating consistency across all touchpoints from programs to speaker materials.",
    outcome:
      "The conference branding received widespread recognition in the design community, with 40% increase in attendance compared to previous years. The bold typographic approach became a signature element that attendees associated with high-quality design education.",
    gallery: [
      {
        image: "/images/type-conference-poster.jpg",
        caption:
          "Outdoor advertising poster display showcasing the TYPE conference branding in a real-world street environment with navy blue background and bold orange typography",
      },
      {
        image: "/images/type-conference-registration.jpg",
        caption:
          "Indoor wayfinding signage showing 'Registration Desk' directional sign mounted on concrete wall, demonstrating the brand application in conference navigation systems",
      },
      {
        image: "/images/type-conference-presentation.jpg",
        caption:
          "Main stage presentation showing the TYPE conference branding in action with audience engagement at San Francisco 2021",
      },
      {
        image: "/images/type-conference-branding.jpg",
        caption:
          "Complete brand identity system showing programs, speaker materials, and event collateral with bold typography treatment",
      },
      {
        image: "/images/type-conference-laptop-mockup.jpg",
        caption:
          "MacBook Pro displaying the TYPE conference website with navy blue background, orange typography, and speaker presentation interface",
      },
      {
        image: "/images/type-conference-iphone-about.jpg",
        caption:
          "iPhone mockup showing the TYPE conference About page with responsive mobile design featuring navy blue background and orange accent text",
      },
      {
        image: "/images/type-conference-iphone-speakers.jpg",
        caption:
          "iPhone displaying the TYPE conference Speakers page with profile grid layout, demonstrating mobile-optimized navigation and content presentation",
      },
    ],
  },
  {
    title: "When Colors and Imagination Take Flight",
    slug: "digital-innovation",
    description: "A comprehensive book design project celebrating creativity and cultural storytelling",
    category: "Book Design",
    image: "/images/okhai-book-mockup.jpg",
    hasVideo: false,
    role: "Creative Designer",
    agency: "Independent",
    client: "Okhai",
    tagline: "Bringing Stories to Life Through Thoughtful Design and Visual Narrative",
    challenge:
      "How to create a compelling book design that celebrates cultural heritage while maintaining modern design sensibilities and ensuring accessibility across diverse audiences?",
    solution:
      "We developed a comprehensive design system that combines thoughtful typography, strategic image placement, and cultural sensitivity. The design emphasizes storytelling through visual hierarchy, using warm color palettes and clean layouts to create an engaging reading experience.",
    outcome:
      "The book design received critical acclaim for its thoughtful approach to cultural storytelling and modern design aesthetics. The project successfully bridged traditional narratives with contemporary design, creating a lasting impact on readers and design communities alike.",
    gallery: [
      {
        image: "/images/okhai-empowering-women.jpeg",
      },
      {
        image: "/images/okhai-story-silhouettes.jpeg",
      },
      {
        image: "/images/okhai-way-forward.jpeg",
      },
      {
        image: "/images/okhai-community-photos.jpeg",
      },
      {
        image: "/images/okhai-green-dots.jpeg",
      },
      {
        image: "/images/okhai-statistics-map.jpeg",
      },
      {
        image: "/images/okhai-origin-portrait.jpeg",
      },
    ],
  },
]
