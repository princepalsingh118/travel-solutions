import type { Route, FleetVehicle, Testimonial, FAQ, Stat, Feature, GalleryImage } from "@/types";

// ─── Navigation Links ─────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Routes", href: "#routes" },
  { label: "Our Fleet", href: "#fleet" },
  { label: "Reviews", href: "#reviews" },
] as const;

// ─── Trust Tags ───────────────────────────────────────────────────────────────
export const TRUST_TAGS = [
  { icon: "support_agent", label: "24/7 Support" },
  { icon: "verified_user", label: "Verified Drivers" },
  { icon: "payments", label: "No Hidden Fees" },
  { icon: "sanitizer", label: "Sanitized Cars" },
] as const;

// ─── Stats ────────────────────────────────────────────────────────────────────
export const STATS: Stat[] = [
  { id: "1", icon: "groups", value: "10,000+", label: "Happy Customers" },
  { id: "2", icon: "commute", value: "25,000+", label: "Trips Completed" },
  { id: "3", icon: "explore", value: "50+", label: "Destinations" },
  { id: "4", icon: "stars", value: "4.8/5", label: "Google Rating" },
];

// ─── Popular Routes ───────────────────────────────────────────────────────────
export const POPULAR_ROUTES: Route[] = [
  {
    id: "delhi-dehradun",
    from: "Delhi",
    to: "Dehradun",
    price: 4499,
    journeyType: "One Way",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCIcZcY3Xajob_ss77-U3YmiH0qKjmIyW8vuoQso-1uOdOGCSwuHdkAW-onjiraY3IpjK_NzwQdARU2joWkVJ-UQr4y9zYSdLr1_sfgr0D2Okx90RHkne_tl-c6BwparupgsG20rsXwHOxElODcHgjuC6rtPLckEQBnsuBWty6dsun2QAOAmkTz9nOuRDMNh3qsFvb_p5eTPmKIv8M6Kfbi73VQXUCgMBEyZlTtCFuJ7SiAHjInwEcXBDnnEdKH-cRiPDfOIVzHZII",
    imageAlt: "A panoramic view of Dehradun valley with its distinct urban sprawl nestled amidst the green Himalayan foothills.",
  },
  {
    id: "delhi-rishikesh",
    from: "Delhi",
    to: "Rishikesh",
    price: 4199,
    journeyType: "One Way",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBHQLxvq5I8oLrzr9-K0wm42weRLeHvabNYg-DUTUor2EndHLB4ttmgHd_6Teo7eJWF0vINWDaOLzVBnjbW6Fz5K-Ls8qkGe07niqGXNguI0mshvct43oq2KBuTDhKpbtnP9yMVVvYgPtjNjy6W-a3mk4OPSU8mj2CS-_IZbk39zxF8IptnphRrtsDh0Zm8L0lGYD0BOLN1LZM9TAOymXDye_f1H6CRu636BoO4HOgyitxpyQCJAIeAvNAggBENP0wd3rOOOZwNuJI",
    imageAlt: "The iconic Lakshman Jhula suspension bridge over the turquoise Ganges River in Rishikesh.",
  },
  {
    id: "delhi-mussoorie",
    from: "Delhi",
    to: "Mussoorie",
    price: 5499,
    journeyType: "One Way",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBx5Hjrh7QiGTipfBRCtYvoeFZZim7ylMYU6PiD52POrCSAkp2fKCPHzigiKKwZasCRQUjJ_89FNxJJBuGADibRaKhCMs0ppIuoBIhPWCkxaqJHeN8nPSTHi54xt7_wEr4fU5KsZjiesMfX4Tu7DJmHum6IXjRn_zzfeUt21pa9UDvXjdUzPYWygPaeOG4zQJWhAq_s46g0lWz7o6jcr-yLDxASdfTTxKBNX7msNuDHtl3Hff1AIbtEwAoFgGRgS_4pHM5TnV7p3ag",
    imageAlt: "A drone view of Mussoorie hill station, often called the Queen of Hills.",
  },
  {
    id: "delhi-nainital",
    from: "Delhi",
    to: "Nainital",
    price: 6499,
    journeyType: "One Way",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBs7eBsCBuEYLuWhsuim3DZQ1l0CDwsrTYwFw0vKKQ_JpmT3EeqMXyxNhvBCVhkrAlSaDo3NzUTpHm7JQRrQbwGquZbT4yfmNzUhGoAIk2zPIGyIjFCymfzsZ5NrVr2T1D7my5_ikM_ysStyGWcy-5spIA3HZtZl5iGsTxVdsKwilqJuvOUXs0KLE6uRO6DKnZum8muXFJZWXcl3s1pf66vjql6dgkr-44vQw_XQoc80gDB9kEnYjs7XJzZpJBHtaj-VtjIZ3lUwVg",
    imageAlt: "The crescent-shaped Naini Lake surrounded by colorful hillside houses and dense emerald forests.",
  },
  {
    id: "delhi-haridwar",
    from: "Delhi",
    to: "Haridwar",
    price: 4199,
    journeyType: "One Way",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXbGn4tAvikROtR5leuTIUoOVHzGNoue05wK5WC8YF1ReLyVYZR5jAC5vF3N1Vg8C-D1TeB92x3J_OccET6UVrUQPf_sVvWJ9SR5jNzAKT5LnakyG_Rdar1kTB5cKTwyNJE39OQxZfiDEGwMVY4KzVH9Llv7vheht_lUV4JQuoLFKVToJSB4re1vK9_5HvHTbaOiWqML7cpDHpdndtZ2BJPThQD86D5vTHu7U2K38uHwRANwEqW3-s1u_ZVDfePk2KuvVM4gQVLDw",
    imageAlt: "A grand view of Har Ki Pauri ghat in Haridwar during the evening Ganga Aarti.",
  },
];

// ─── Fleet ────────────────────────────────────────────────────────────────────
export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: "sedan",
    name: "Sedan",
    seats: "4 Seater",
    acType: "AC",
    pricePerKm: 12,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCe_Yba6kxw7dlEBoT9VlmVgvlYBIX4T8Wi2zHPYSnQaXiUSCBVJONmzDsWOZ8xeQQ24zdtuFJbT0w5aAXteHUqX0rJiYs93cceK7cG-nNfIk_DdSBsg0OzWUF8gKxtwXZrnDLBPdQC82ceg2H6N5MqXyO9iBKJI-nmbsBiN61N54FDk0LKh-WJ54Jqx9HYvz8yaSOeaK2yZOa-Bs_xezcAPZvfofwwK3QbLfb9DKnsi-ybavtfQCy4CVik7LuZO4cKwNQmxLLPZ6g",
    imageAlt: "A sleek white modern sedan taxi displayed on a clean professional studio background.",
  },
  {
    id: "ertiga",
    name: "Ertiga",
    seats: "6 Seater",
    acType: "AC",
    pricePerKm: 15,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcfnJnksLIcK0icKcoOW8X-lt-6vMgIgO1HUHOhDTE_m5uG6MlXlGTV-sX83Mr9WtTs7sNWaMJrdBfdYavOtjeA81pVVX2zDGvgE5xtfVgXN0rJhvyo_IM1X-eTfy6MwIVtpRRadk8wHr8_8paZSNsK8XUKXSc6Kv4h1hpMBRNq5QOeDKK4QR3nlZ2ytbQcxl2jMc7FGvKWMIR5zfgPTnnABy8JVksadZgARCswCOZYNbbKvALBxShmFnFMCTBsa9aBco0MOJqyp8",
    imageAlt: "A silver Suzuki Ertiga MUV taxi parked against a clean backdrop, perfect for family trips.",
  },
  {
    id: "innova-crysta",
    name: "Innova Crysta",
    seats: "7 Seater",
    acType: "Premium AC",
    pricePerKm: 18,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIZqOVgo9ANkNFefl1wFOzPqIqd4RMMpQr241LATm8A3U_LNqWCORW6HWhz69YkedEfU_eqwwOD7qzEsAE272umn3xu-4u43nIdOzjD176aZHP5cXGHG42gLJQ7z8QvSjYiwGu4skA8lna8v51Cdleg9OyGB39jxNnNwZrQfXcJOBnuT5aUa0t6fIV4mndrucngzBjoR7aNddfExT2xL2p7ALnaQn_Y86fjob9YJeGV3_fxe4AiNMIweXZCm_OAdzShBsm_LY0WMk",
    imageAlt: "A premium white Toyota Innova Crysta, signifying luxury and reliability in the Indian taxi market.",
    featured: true,
  },
  {
    id: "innova-hycross",
    name: "Innova Hycross",
    seats: "7 Seater",
    acType: "Luxury AC",
    pricePerKm: 22,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9Sq85BtOmtUsK3r0hP_n_6PEpdT2bKYq5OGmt10Lk63dob45AOOxEDdI4ut69KBGF4VKKV0Izt4nVxU5SbRe_ZazrrEdePEH4euWRjE5jdm1ovgTjVs2OfM0bKzShF3RAj5QD9sMoZJtNd8FdpIMd45mgUQVhGEEdU-4iz1TWhXFq3qJ8m9E_EktirE6o8mZtslJ81S6neDhJesPtYkJvc7z-3BCi79R-BsxxLn4A5Ow5GY_sj2sWk-uJ7iEwBxyhCkiiLnOnYg4",
    imageAlt: "The latest model Toyota Innova Hycross in a sparkling pearl finish representing top-tier comfort.",
  },
  {
    id: "tempo-traveller",
    name: "Tempo Traveller",
    seats: "12-17 Seater",
    acType: "Luxury",
    pricePerKm: 25,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEnUQ-QC7V_-sxdN0PrKpxdS_g7ttDrT8XLKqR78KegItUcLqBLJ1t9t5uxWJg_-eefjo9k_GFEwrBcMi1vHuv6GfT1NiS3YALqd1r4XC1GUuuPNkTPMhtf3q2C0soZWHTewdtFWhb35hr4V8n-xjp7Qs-UhBW1QoUd8JpxC-hsmEsUhoHUbdbThtAFKvrvcmuwdfH3Y3k-bjJAx_ylhnYEek5mRQJIt8KDe8kWxOnKnfWRv--E6AWuapQ-U0GQvMxUWMWyn9m2v0",
    imageAlt: "A modern Force Tempo Traveller van parked in a scenic mountain area designed for group travel.",
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Rohit Sharma",
    location: "Gurgaon",
    initials: "RS",
    rating: 5,
    review:
      "Excellent service! Driver was punctual and very polite. The Crysta was in pristine condition. Highly recommended for family trips to the mountains.",
  },
  {
    id: "2",
    name: "Priya Mehta",
    location: "Delhi",
    initials: "PM",
    rating: 5,
    review:
      "Very comfortable journey to Mussoorie. Safe driving even on narrow roads. The transparent pricing saved us from the usual taxi-stand bargaining.",
  },
  {
    id: "3",
    name: "Aman Verma",
    location: "Noida",
    initials: "AV",
    rating: 5,
    review:
      "Best taxi service for Uttarakhand trips. Booking was seamless and the customer support team followed up throughout our trip. Will book again!",
  },
];

// ─── FAQs ─────────────────────────────────────────────────────────────────────
export const FAQS: FAQ[] = [
  {
    id: "1",
    question: "Is toll tax included in the fare?",
    answer:
      "No, toll taxes are not included in the fare. They are paid separately at the toll plazas during the journey. We ensure full transparency with all charges.",
  },
  {
    id: "2",
    question: "Do you provide one way taxi service?",
    answer:
      "Yes, we provide both one-way and round-trip taxi services. Our one-way fares are highly competitive and include all standard inclusions.",
  },
  {
    id: "3",
    question: "Is night charge extra?",
    answer:
      "Yes, a nominal night charge may apply for trips that start or end between 10 PM and 6 AM. This will be clearly mentioned in your quote.",
  },
  {
    id: "4",
    question: "Do you provide taxi for Char Dham Yatra?",
    answer:
      "Absolutely! We provide specialized Char Dham Yatra packages with experienced drivers who know the mountain routes well. Contact us for custom packages.",
  },
  {
    id: "5",
    question: "What payment methods are accepted?",
    answer:
      "We accept all major payment methods including cash, UPI (GPay, PhonePe, Paytm), credit/debit cards, and NEFT bank transfers.",
  },
];

// ─── Features / Why Choose Us ─────────────────────────────────────────────────
export const FEATURES: Feature[] = [
  {
    id: "1",
    icon: "verified_user",
    title: "Experienced Drivers",
    description:
      "Trained, Verified & Experienced in Himalayan terrains for a safe journey.",
  },
  {
    id: "2",
    icon: "shield_with_heart",
    title: "Safe & Reliable",
    description:
      "Your safety is our top priority. All vehicles are tracked via GPS real-time.",
  },
  {
    id: "3",
    icon: "sell",
    title: "Transparent Pricing",
    description:
      "No hidden charges whatsoever. What you see is exactly what you pay.",
  },
  {
    id: "4",
    icon: "support_agent",
    title: "24/7 Customer Support",
    description:
      "We are here to help you anytime, anywhere during your journey.",
  },
];

// ─── Gallery ──────────────────────────────────────────────────────────────────
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "1",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVu5nQjVOp_MGAbxt6CHyaCpWhEVrKYbctwirFhyMM5Rc3K93vc6gLuLrYdlvkxpq-dCoq925Qd2Bpe1bomXZq7OwU9ZOuYNq8Wg9Njm_WE4XQV9-r5d0NGH6VquMznTLSr40RBcJnFB1IWncG6efs2i0kxTMJZBCHk6sEzuNafU3xq0jy415s5dE3mCgWLwqVi8udAg2egPQO6Pkd5ZGH2msV6L4V71IPtaEOBVIPOHzkimJuPerD_K4OzQkaAA9xalo2vwy_MW0",
    alt: "A premium taxi parked at a scenic viewpoint overlooking the snow-capped Himalayan peaks.",
  },
  {
    id: "2",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBbQ1mwrF0t1enS62iDg5zgV_dvaPySAnTAyCgSuqElPb97m3hggyU__-cvn69WiMJ-ahOGyRq_NTd-Ft0vHredrlCihQ0UGnU2bXSsVT3TI6CTcIO19zlEqpoXTo2ukDPsFG7SW_qtQyk_7pDBDdDbRTNDFSzTBVY6KPGK6ZRYobZNxPiGNeUZKiLHDipOWEuAYwqPO0VTnl6BBhVNxdEkILCn1qZMWAszLpQSIMD6QnEeS5AzlBeN7vOnNIe-NJp_BQZbPnTCv2Y",
    alt: "A group of happy travelers taking a photo next to a clean white Innova Crysta taxi in front of an ancient temple.",
  },
  {
    id: "3",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2lORuRYxAy1vNE41dbdEYFwa3vzvqPNaz-sErzS8IfaPLBaqloiG5tKGVzGbx_RPSea7bbx0_079T6PZZsMBBebhwNLOUJSV_Em2J1Zx-tMyy0nSjuN-LQQ8TU6aiUPHNspmnGz9C04MDHXe7_huyAUcGdT3vewm70dJuc5fGvTyRJWybPbDdesa_k_AfFQ1JoJyt7ZRptbonG6LobhJt_8cPqaKjyap5BEjSI3r0NJZsFY8wlQLbJ6O5jBUxqIdeuIrkqA3A-0U",
    alt: "A drone shot of a luxury tempo traveller navigating a winding road amidst a dense pine forest.",
  },
  {
    id: "4",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7YWfP4ENlQfQzZd1LZ5Aj3UX7P5NPNwZC_STkUB13x4B26aND17h4B6gdPV2N3n-9n4ZT3-iu1bxmaj6FjwMR0Wm-hUnWRnLEBwKh9654HDuNcDtTguEbPeqkQSJPh2i3XkKWvagLmAZ8fgWudPjdRtWgGJ7oFSYidcZZol-ed9Jwxr9N9ef27wabnkfVZ6LuQWXgSAuEAeD1xx_eoRiaTzIZsnt-ar647JNg3Yb53WmcqTmHM-2cf-Uiu-jrgnQkYKoIkXU9GxY",
    alt: "The serene reflection of mountains in a calm lake at sunrise with a premium car parked on the lakeshore.",
  },
];

// ─── Quick Links ──────────────────────────────────────────────────────────────
export const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "#" },
  { label: "Routes", href: "#routes" },
  { label: "Our Fleet", href: "#fleet" },
  { label: "About Us", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact Us", href: "#contact" },
];

export const FOOTER_POPULAR_ROUTES = [
  { label: "Delhi to Dehradun", href: "#" },
  { label: "Delhi to Rishikesh", href: "#" },
  { label: "Delhi to Mussoorie", href: "#" },
  { label: "Delhi to Nainital", href: "#" },
  { label: "Delhi to Haridwar", href: "#" },
];

// ─── Contact Info ─────────────────────────────────────────────────────────────
export const CONTACT_INFO = {
  phone: "+91 8888888888",
  email: "info@travelsolution.in",
  address: "Kashipur,Uttarakhand, India",
};
