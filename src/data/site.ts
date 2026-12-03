export const contactWhatsApp = { number: "6588128858" };

const carmenHeadshotAsset = { url: "/images/carmen-headshot.png" };
const carmenBannerAsset = { url: "/images/carmen-deadlift-banner.png" };
const cherylHeadshotAsset = { url: "/images/cheryl-headshot.png" };
const cherylBannerAsset = { url: "/images/cheryl-banner.png" };
const chenYueHeadshotAsset = { url: "/images/chen-yue-headshot.png" };
const chenYueBannerAsset = { url: "/images/chen-yue-banner.png" };
const cameyHeadshotAsset = { url: "/images/camey-headshot.png" };
const cameyBannerAsset = { url: "/images/camey-banner.png" };
const dominickHeadshotAsset = { url: "/images/dominick-headshot.png" };
const dominickBannerAsset = { url: "/images/dominick-banner.png" };
const sixth1Asset = { url: "/images/rf-sixth-avenue-1.png" };
const sixth2Asset = { url: "/images/rf-sixth-avenue-2.png" };
const rf6151Asset = { url: "/images/rf615-1.png" };
const rf6152Asset = { url: "/images/rf615-2.png" };
const rf6153Asset = { url: "/images/rf615-3.png" };
const rf6154Asset = { url: "/images/rf615-4.png" };
const bedok1Asset = { url: "/images/bedok-85-1.png" };
const bedok2Asset = { url: "/images/bedok-85-2.png" };
const bedok3Asset = { url: "/images/bedok-85-3.png" };
const amkSouth3Asset = { url: "/images/ang-mo-kio-south-3.png" };
const rfBugis1Asset = { url: "/images/rf-bugis-1.png" };
const rfBugis2Asset = { url: "/images/rf-bugis-2.png" };
const rfBugis3Asset = { url: "/images/rf-bugis-3.png" };
const rfBugis4Asset = { url: "/images/rf-bugis-4.png" };
const forgedTurfAsset = { url: "/images/forged-facility-turf.png" };
const forgedRowersAsset = { url: "/images/forged-facility-rowers.png" };
const forgedTreadmillsAsset = { url: "/images/forged-facility-treadmills.png" };
const forgedChamberAsset = { url: "/images/forged-facility-testing-chamber.png" };
const amkSouth1Asset = { url: "/images/ang-mo-kio-south-1.png" };
const amkSouth2Asset = { url: "/images/ang-mo-kio-south-2.png" };
const buonaVista1Asset = { url: "/images/buona-vista-1.png" };
const buonaVista2Asset = { url: "/images/buona-vista-2.png" };
const buonaVista3Asset = { url: "/images/buona-vista-3.png" };
const cineleisure1Asset = { url: "/images/cineleisure-1.png" };
const cineleisure2Asset = { url: "/images/cineleisure-2.png" };
const citySquare1Asset = { url: "/images/city-square-1.png" };
const citySquare2Asset = { url: "/images/city-square-2.png" };
const citySquare3Asset = { url: "/images/city-square-3.png" };
const citySquare4Asset = { url: "/images/city-square-4.png" };
const citySquare5Asset = { url: "/images/city-square-5.png" };
const orchard1Asset = { url: "/images/af-orchard-1.png" };
const orchard2Asset = { url: "/images/af-orchard-2.png" };
const orchard3Asset = { url: "/images/af-orchard-3.png" };
const upperThomson1Asset = { url: "/images/rf-upper-thomson-1.png" };
const upperThomson2Asset = { url: "/images/rf-upper-thomson-2.png" };
const yishun1Asset = { url: "/images/af-yishun-east-1.png" };
const yishun2Asset = { url: "/images/af-yishun-east-2.png" };
const suntec1Asset = { url: "/images/af-suntec-1.png" };
const suntec2Asset = { url: "/images/af-suntec-2.png" };
const havelock2Asset = { url: "/images/af-havelock-2.png" };
const havelock3Asset = { url: "/images/af-havelock-3.png" };
const queensway3Asset = { url: "/images/af-queensway-3.png" };
const queensway4Asset = { url: "/images/af-queensway-4.png" };
const rochester1Asset = { url: "/images/af-rochester-1.png" };
const geylangBahru1Asset = { url: "/images/af-geylang-bahru-1.png" };
// All editable site content lives here. Swap images by replacing the imports below.
const hero = "/images/hero.png";
const testimonialsBanner = "/images/testimonials-banner.png";
const teamBanner = "/images/reformd-team-2026-v2.png";
const homeHeroAsset = { url: "/images/carmen-deadlift.png" };
const trialBackgroundAsset = { url: "/images/reformd-studio-reception.png" };
const weightLossAsset = { url: "/images/sherrine-luther-training.png" };
const studio = "/images/studio.png";
const performance = "/images/performance.png";
const peakPerformanceAsset = { url: "/images/peak-performance-training.png" };
const prenatal = "/images/prenatal.png";
const prenatalPostpartumAsset = { url: "/images/prenatal-postpartum-training.png" };
const vitalityAsset = { url: "/images/zubin-longevity-training.png" };
const bftAsset = { url: "/images/rf-group-bft.svg" };
const laboratoryAsset = { url: "/images/rf-group-laboratory.png" };
const anytimeAsset = { url: "/images/rf-group-anytime.png" };
const forgedTestingAsset = { url: "/images/forged-testing.png" };
const shelterRecoveryAsset = { url: "/images/shelter-recovery.png" };

export const images = { hero, homeHero: homeHeroAsset.url, trialBackground: trialBackgroundAsset.url, studio, performance, prenatal, locationsHero: rfBugis1Asset.url, testimonialsBanner, teamBanner };

export const transformations = [
  {
    before: "/images/transformation-6month-before.png",
    after: "/images/transformation-6month-after.png",
    caption: "6-Month Muscle Growth Phase",
  },
  {
    before: "/images/transformation-5month-before.png",
    after: "/images/transformation-5month-after.png",
    caption: "5-Month Muscle Growth Phase",
  },
];

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/reformd_training/?hl=en" },
  { label: "Facebook", href: "https://www.facebook.com/reformdtraining/" },
] as const;

export const nav = [
  { to: "/", label: "Home" },
  { to: "/programs", label: "Programmes" },
  { to: "/locations", label: "Locations" },
  {
    label: "About us",
    children: [
      { to: "/about", label: "About us", image: trialBackgroundAsset.url, description: "Our approach, trainers & standards" },
      { to: "/testimonials", label: "Testimonials", image: weightLossAsset.url, description: "Our clients' success stories" },
      { to: "/team", label: "Team", image: teamBanner, description: "Meet our personal trainers" },
      { to: "/careers", label: "Careers", image: "/images/wilger-banner.png", description: "RF Academy & opportunities" },
    ],
  },
  { to: "/contact", label: "Contact" },
] as const;

export const subBrands = ["FORGED by ReFormd", "Shelter by ReFormd"];
export const privateStudioCount = 5;
export const consultationBooking = {
  url: "https://reformdpersonaltraining.setmore.com",
  studioCount: 4,
};

export const homeBenefits = [
  `${privateStudioCount} private Studios`,
  "One-to-one personal training",
  "RF-Operated Gyms for your convenience",
  "Performance testing & tracking",
  "Nutrition, sleep & recovery",
];

export const aboutContent = {
  title: "Personal training built around you",
  introHeading: "Your goals shape the way we train",
  intro: "ReFormd Personal Training is built on individual attention, thoughtful coaching and progress that fits your life. We take time to understand where you are starting, what you want to achieve and what will help you stay consistent.",
  story: "Our clients come to us with different goals, levels of experience and demands outside the gym. Whatever brings you to ReFormd, your training is personal to you and supported by a team that wants to see you move forward with confidence.",
  mission: "Progress all ways, always.",
  values: [
    { title: "Personal from day one", text: "Your trainer builds your sessions around your goals, experience and routine, then adjusts your plan as you progress." },
    { title: "Progress you can sustain", text: "We focus on training and habits that you can carry into everyday life, not short-term fixes that are difficult to maintain." },
    { title: "Support at every step", text: "You have a dedicated trainer in your corner, with clear guidance, honest feedback and encouragement throughout your journey." },
  ],
  goalsHeading: "Different goals. The same commitment.",
  goalsIntro: "There is no single reason to start personal training. We meet each client where they are and shape the work around what matters to them.",
  goals: [
    { title: "Build strength & muscle", text: "Develop strength, improve your technique and follow a structured approach to hypertrophy." },
    { title: "Manage your weight", text: "Build a training routine and sustainable habits that support your body composition goals." },
    { title: "Move well for longer", text: "Improve mobility, confidence and everyday fitness so you can keep doing the things you enjoy." },
    { title: "Raise your performance", text: "Prepare for a sport, event or personal challenge with training that supports your ambition." },
  ],
  teamHeading: "Different specialists. One shared standard.",
  teamIntro: "Our diverse team of trainers brings together different backgrounds and areas of expertise, including hypertrophy, strength, mobility and weight management. This helps us match you with a trainer who understands your goals.",
  teamStory: "Our team includes senior trainers and trainers with a range of experience. The same standard of training is expected from every trainer, at every private Studio and RF-Operated Gym.",
  standards: [
    { title: "The right expertise for you", text: "We consider your goals, needs and preferences when helping you choose a trainer." },
    { title: "Consistent coaching", text: "Every trainer is expected to prepare thoughtfully, coach with care and take your progress seriously." },
    { title: "One standard everywhere", text: "You receive the same commitment to quality whether you train at a private Studio or an RF-Operated Gym." },
  ],
  workshops: {
    eyebrow: "Continual development",
    heading: "Our trainers keep learning",
    cadence: "Every 2 months",
    text: "We hold trainer workshops every two months to keep our team learning, sharing knowledge and improving the way we coach.",
    detail: "These sessions help our trainers stay current with the latest training knowledge and bring practical, up to date guidance back to our clients.",
    points: ["Learn and review current training knowledge", "Share practical coaching experience across the team", "Raise the standard of every client session"],
  },
  ctaHeading: "Find the right trainer for your goals",
  ctaText: "Tell us what you would like to work towards. We will help you take the next step with a trainer and location that suit you.",
};

export const rfGroupBrands = [
  {
    title: "ReFormd Personal Training",
    image: homeHeroAsset.url,
    imageAlt: "Personal training at ReFormd",
    logo: false,
    text: "One-to-one personal training built around your goals, experience and routine. Train with a dedicated personal trainer at our private Studios or RF-Operated Gyms, wherever is convenient for you.",
  },
  {
    title: "FORGED by ReFormd",
    image: performance,
    imageAlt: "Strength and performance training",
    logo: false,
    text: "Sports performance testing and training for people who want to understand and improve how they move. Testing helps establish your starting point, guide your training and measure your progress.",
  },
  {
    title: "Shelter by ReFormd",
    image: studio,
    imageAlt: "Training and wellbeing space",
    logo: false,
    text: "Dedicated recovery facilities to complement your training and give recovery its own place in your routine. Speak with your trainer about the options that suit you and any additional costs.",
  },
  {
    title: "BFT",
    image: bftAsset.url,
    imageAlt: "BFT logo",
    logo: true,
    text: "Structured group strength and conditioning sessions combining science-based training with a supportive group environment. Build strength, improve fitness and train alongside others at BFT studios within the RF Group.",
  },
  {
    title: "The Laboratory",
    image: laboratoryAsset.url,
    imageAlt: "The Laboratory by RF logo",
    logo: true,
    text: "The RF Group's tech and lifestyle brand, specialising in mechanical keyboards, keycaps, switches and accessories. Explore products that make your desk setup feel more personal.",
  },
  {
    title: "RF-Operated Anytime Fitness",
    image: anytimeAsset.url,
    imageAlt: "Anytime Fitness logo",
    logo: true,
    text: "Anytime Fitness gyms operated by the RF Group bring training closer to home or work. These locations also offer a convenient setting for your ReFormd personal training sessions.",
  },
];

export const rfEvents = [
  { title: "ReFormd Powerlifting Classic III", venue: "Cineleisure Orchard", text: "A powerlifting competition with an LED backdrop and a livestream following the action from the warm-up room to the platform.", link: "https://www.youtube.com/playlist?list=PLFd5M_Dhvpextv6YF2WkdktJmwCvwr3we", cta: "Watch the competition" },
  { title: "ReFormd Combined Nationals 2024", venue: "Marina Bay Sands", text: "ReFormd brought national-level powerlifting to Marina Bay Sands, bringing athletes and supporters together for a major competition on Singapore's sporting calendar.", link: "https://www.youtube.com/playlist?list=PLZRTLo40GU-13EejkCPF-QBg5XMjRRKxG", cta: "Relive the Nationals" },
  { title: "ReFormd Powerlifting 2.0", venue: "City Square Mall", text: "A centrally located meet with competition racks for every platform, giving participants the opportunity to test their strength in front of the community.", link: "https://reformd.co/rf-events/", cta: "Explore RF events" },
];

export const programs = [
  {
    title: "Weight loss & muscle building",
    image: weightLossAsset.url,
    crop: "object-[50%_38%]",
    text: "Lose fat and build muscle with a training plan that suits your starting point. Your personal trainer helps you get stronger and build eating habits you can keep up.",
  },
  {
    title: "Peak performance",
    image: peakPerformanceAsset.url,
    crop: "object-[50%_45%]",
    text: "Test, train and track like an athlete. Get stronger, faster and more resilient for your sport or your next challenge.",
  },
  {
    title: "Vitality & longevity",
    image: vitalityAsset.url,
    crop: "object-[50%_30%]",
    text: "Strength, mobility and energy that last. Training designed to keep you moving well for decades.",
  },
  {
    title: "Prenatal & postpartum",
    image: prenatalPostpartumAsset.url,
    crop: "",
    text: "Personal training adapted for pregnancy and your return to exercise after birth, with a focus on strength, movement and recovery.",
  },
];

export const groupSupport = [
  {
    title: "FORGED by ReFormd",
    label: "Testing",
    image: forgedTestingAsset.url,
    imageAlt: "Performance testing results on a tablet at FORGED by ReFormd",
    website: "https://forgedbyrf.co/",
    cta: "Learn more about FORGED",
    text: "Performance testing helps your trainer understand your starting point and measure how you're progressing. The findings help shape what you work on in your sessions.",
    services: ["3D running gait analysis and shoe recommendations", "VO₂ and lactate threshold testing", "Results to guide training intensity and track progress"],
  },
  {
    title: "Shelter by ReFormd",
    label: "Recovery",
    image: shelterRecoveryAsset.url,
    imageAlt: "A guest resting in the warm wooden sauna at Shelter",
    website: "https://www.seekshelter.co/",
    cta: "Learn more about Shelter",
    text: "Shelter gives you access to dedicated recovery facilities to support your training. Speak with your trainer about the options that suit your routine and any additional costs.",
    services: ["Hot saunas and cold plunges", "Warm magnesium pools", "Compression therapy and spaces to rest between sessions"],
  },
];

export const reviewWidget = {
  scriptUrl: "https://cdn.trustindex.io/loader.js?9b54626860ef5251a7563ad8e0c",
  // Trustindex's 7-day trial has ended, so this widget now renders an
  // "expired" notice to visitors instead of reviews. It stays hidden until a
  // working embed code is supplied.
  enabled: false,
};

// The business's own Google Maps profile, verified to open at a 5.0 rating.
export const googleReviewsUrl =
  "https://www.google.com/maps/place/?q=place_id:ChIJ2z5SK5cZ2jERUE_v3F4469A";

export const reviews = [
  { name: "Sarah L.", rating: 5, text: "Lost 9kg in four months and I've never felt stronger. My trainer made it feel effortless to stay consistent." },
  { name: "Daniel T.", rating: 5, text: "The private Studio is a game changer. No waiting, no crowds, just focused training around my work schedule." },
  { name: "Priya K.", rating: 5, text: "Trained with ReFormd through my pregnancy and after. Supportive, knowledgeable and genuinely caring." },
  { name: "Marcus W.", rating: 5, text: "The testing and tracking keeps me honest. I can see every improvement in numbers, not just the mirror." },
  { name: "Jia Hui C.", rating: 5, text: "Better sleep, more energy and finally a deadlift I'm proud of. Worth every session." },
];

export type LocationType = "studio" | "gym";
export type Location = {
  name: string;
  address: string;
  mrt: string;
  type: LocationType;
  lat: number;
  lng: number;
  image: string;
  gallery?: string[];
};

const imgs = [studio, hero, performance];
const raw: Omit<Location, "image">[] = [
  // Own ReFormd studios
  { name: "RF 615", address: "615 Bukit Timah Rd", mrt: "Tan Kah Kee", type: "studio", lat: 1.3307, lng: 103.7970 },
  { name: "RF Sixth Avenue", address: "805 Bukit Timah Rd, #01-01 Sixth Avenue Centre", mrt: "Sixth Avenue", type: "studio", lat: 1.3290, lng: 103.7975 },
  { name: "RF Bugis", address: "51 Middle Rd, #05-01, Singapore 188959", mrt: "Bugis", type: "studio", lat: 1.3008, lng: 103.8555 },
  { name: "FORGED by ReFormd", address: "1 Raffles Link, B1-23 Citylink Mall", mrt: "City Hall / Esplanade", type: "studio", lat: 1.2918, lng: 103.8547 },
  // Anytime Fitness clubs — PT delivered inside AF to AF members
  { name: "Orchard", address: "277 Orchard Rd, #04-01 Orchard, Singapore 238858", mrt: "Orchard", type: "gym", lat: 1.3020, lng: 103.8360 },
  { name: "Cineleisure Orchard", address: "8 Grange Road, Singapore 239695", mrt: "Somerset", type: "gym", lat: 1.3015, lng: 103.8362 },
  { name: "Suntec City", address: "3 Temasek Boulevard, #03-310/311/312 Tower 2, Suntec City Mall, Singapore 038983", mrt: "Promenade", type: "gym", lat: 1.2952, lng: 103.8580 },
  { name: "City Square Mall", address: "180 Kitchener Road, #06-04 City Square Mall, Singapore 208539", mrt: "Farrer Park", type: "gym", lat: 1.3115, lng: 103.8567 },
  { name: "Bedok 85", address: "Blk 88 Bedok North Street 4, #01-163", mrt: "Bedok", type: "gym", lat: 1.3240, lng: 103.9300 },
  { name: "Ang Mo Kio South", address: "340 Ang Mo Kio Ave 1, #01-1681, Singapore 560340", mrt: "Ang Mo Kio", type: "gym", lat: 1.3690, lng: 103.8454 },
  { name: "Buona Vista", address: "11 Biopolis Way, #01-04/05/06/07 Helios, Singapore 138667", mrt: "Buona Vista", type: "gym", lat: 1.3068, lng: 103.7900 },
  { name: "Geylang Bahru", address: "1 Geylang Bahru Ln, #01-03 Kolam Ayer Community Club, Singapore 339631", mrt: "Geylang Bahru", type: "gym", lat: 1.3213, lng: 103.8703 },
  { name: "Havelock Outram", address: "405 Havelock Rd, #02-02, Singapore 169633", mrt: "Havelock", type: "gym", lat: 1.2875, lng: 103.8350 },
  { name: "RF New Upper Thomson", address: "246S Upper Thomson Rd, Singapore 574370", mrt: "Upper Thomson", type: "studio", lat: 1.3600, lng: 103.8340 },
  { name: "New Queensway", address: "#03-52, Queensway Shopping Centre", mrt: "Queenstown", type: "gym", lat: 1.3200, lng: 103.8020 },
  { name: "Rochester", address: "41 Rochester Dr, Singapore 138582", mrt: "Rochester", type: "gym", lat: 1.3062, lng: 103.7885 },
  { name: "Yishun East", address: "Blk 461 Yishun Ave 6, #01-02", mrt: "Yishun", type: "gym", lat: 1.4295, lng: 103.8350 },
];
const galleries: Record<string, string[]> = {
  "RF Sixth Avenue": [sixth1Asset.url, sixth2Asset.url],
  "RF 615": [rf6151Asset.url, rf6152Asset.url, rf6153Asset.url, rf6154Asset.url],
  "RF Bugis": [rfBugis3Asset.url, rfBugis4Asset.url, rfBugis2Asset.url, rfBugis1Asset.url],
  "FORGED by ReFormd": [forgedTurfAsset.url, forgedRowersAsset.url, forgedTreadmillsAsset.url, forgedChamberAsset.url],
  "Bedok 85": [bedok1Asset.url, bedok2Asset.url, bedok3Asset.url],
  "Ang Mo Kio South": [amkSouth1Asset.url, amkSouth2Asset.url, amkSouth3Asset.url],
  "Buona Vista": [buonaVista1Asset.url, buonaVista2Asset.url, buonaVista3Asset.url],
  "Cineleisure Orchard": [cineleisure1Asset.url, cineleisure2Asset.url],
  "City Square Mall": [citySquare1Asset.url, citySquare2Asset.url, citySquare3Asset.url, citySquare4Asset.url, citySquare5Asset.url],
  "Havelock Outram": [yishun1Asset.url, yishun2Asset.url],
  "Suntec City": [suntec1Asset.url, suntec2Asset.url],
  "Yishun East": [havelock2Asset.url, havelock3Asset.url],
  "Orchard": [orchard1Asset.url, orchard2Asset.url, orchard3Asset.url],
  "RF New Upper Thomson": [upperThomson1Asset.url, upperThomson2Asset.url],
  "New Queensway": [queensway3Asset.url, queensway4Asset.url],
  "Rochester": [rochester1Asset.url],
  "Geylang Bahru": [geylangBahru1Asset.url],
};
export const locations: Location[] = raw.map((l, i) => {
  const gallery = galleries[l.name];
  const image = gallery?.[0] ?? (imgs[i % imgs.length] as string);
  return gallery ? { ...l, image, gallery } : { ...l, image };
});

/** Approximate centre point for Singapore postal sectors (first 2 digits). */
const postalSectors: [number, number, number, number][] = [
  // [from, to, lat, lng]
  [1, 8, 1.2800, 103.8500],
  [9, 10, 1.2750, 103.8200],
  [11, 13, 1.3000, 103.7900],
  [14, 16, 1.2900, 103.8100],
  [17, 21, 1.2950, 103.8550],
  [22, 23, 1.3040, 103.8320],
  [24, 27, 1.3150, 103.8150],
  [28, 30, 1.3300, 103.8100],
  [31, 33, 1.3250, 103.8550],
  [34, 37, 1.3300, 103.8800],
  [38, 41, 1.3150, 103.8950],
  [42, 45, 1.3050, 103.9100],
  [46, 52, 1.3450, 103.9450],
  [53, 55, 1.3550, 103.8750],
  [56, 57, 1.3550, 103.8450],
  [58, 59, 1.3400, 103.7750],
  [60, 64, 1.3400, 103.7200],
  [65, 68, 1.3800, 103.7600],
  [69, 71, 1.4150, 103.7300],
  [72, 73, 1.4400, 103.7900],
  [75, 76, 1.4300, 103.8350],
  [77, 78, 1.3850, 103.8300],
  [79, 80, 1.3900, 103.8800],
  [81, 82, 1.3950, 103.9050],
];

export function postalToCoords(postal: string): { lat: number; lng: number } | null {
  const digits = postal.replace(/\D/g, "");
  if (digits.length !== 6) return null;
  const sector = Number(digits.slice(0, 2));
  const hit = postalSectors.find(([a, b]) => sector >= a && sector <= b);
  return hit ? { lat: hit[2], lng: hit[3] } : null;
}

/** The `count` locations nearest to `origin`, closest first. */
export function nearestLocations<T extends { lat: number; lng: number }>(origin: { lat: number; lng: number }, list: T[], count = 4): T[] {
  return [...list].sort((a, b) => distanceKm(origin, a) - distanceKm(origin, b)).slice(0, count);
}

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export type TrainerProfile = { banner: string; focus: string[]; bio: string[]; belief: string; beliefLabel?: string; qualifications: string[]; achievements: string[] };
export type Trainer = { slug: string; firstName: string; lastName: string; name: string; title: string; image: string; imageStyle?: Record<string, string>; specialisations: string[]; underlineFullName?: boolean; underlineLastName?: boolean; underlineWord?: string; profile?: TrainerProfile };

export const team: Trainer[] = [
  {
    slug: "carmen-ong", firstName: "Carmen", lastName: "Ong", name: "Carmen Ong", title: "ISSA Certified Personal Trainer", image: carmenHeadshotAsset.url, specialisations: ["Strength", "Body recomposition"],
    profile: {
      banner: carmenBannerAsset.url,
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training"],
      bio: [
        "Carmen believes that strength training is more than just lifting weights. To her, it is about building a mind and body that supports the life you want and empowers you outside the gym. With a strength training background, she loves teaching compound exercises because they build real, functional strength and help clients feel capable in their day-to-day lives.",
        "Her passion for coaching comes from personal experience. As a former healthcare executive with six years in the government sector, Carmen witnessed how much proper guidance can change someone\u2019s physical and mental well-being. Previously working with a personal trainer herself showed her the value of patient, supportive coaching, and inspired her to help beginners build confidence and fall in love with strength training from the very start.",
        "Carmen aims to create a safe, encouraging space where clients can grow consistently and challenge themselves in meaningful ways.",
      ],
      belief: "Growth happens in challenge.",
      qualifications: ["ISSA Certified Personal Trainer", "Strength Training Specialist", "CPR & AED Certified", "Bachelor\u2019s Degree in Social Science (Psychology Major)"],
      achievements: ["ReFormd Powerlifting Meet 2025 \u2013 U47 Women\u2019s Open, First Place"],
    },
  },
  {
    slug: "cheryl-chee", firstName: "Cheryl", lastName: "Chee", name: "Cheryl Chee", title: "RF Academy Certified Personal Trainer", image: cherylHeadshotAsset.url, specialisations: ["Strength", "Body recomposition"],
    profile: {
      banner: cherylBannerAsset.url,
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training"],
      bio: [
        "Cheryl approaches fitness like a long-term strategy: built on strong fundamentals, clear structure, and measurable progress. With a background in Marketing and International Business, she understands the fast-paced, high-stress environments many of her clients navigate daily. She uses strength training not just to sculpt bodies, but to build mental resilience, discipline, and energy that spills over into every area of life.",
        "Rather than chasing quick fixes, Cheryl focuses on teaching effective compound movements that deliver real-world strength and functional movement.",
        "Whether you are stepping into a weight room for the very first time or aiming to push past a plateau, her coaching style is analytical yet deeply encouraging where she meets you exactly where you are and giving you the tools to succeed independently.",
        "Having achieved top podium placement through her own training discipline, Cheryl knows firsthand what it takes to push boundaries safely, build endurance, and stay consistent. She is dedicated to creating an empowering space where work ethic meets results.",
      ],
      belief: "Discipline gets you started, consistency takes you to the finish line.",
      qualifications: ["RF Academy Certified Personal Trainer", "Bachelor\u2019s Degree in Marketing & International Business", "CPR & AED Certified"],
      achievements: ["2nd Runner-Up \u2013 Batu Kawan Penang Half Marathon (Women\u2019s Open)"],
    },
  },
  {
    slug: "chen-yue", firstName: "Chen", lastName: "Yue", name: "Chen Yue", title: "NCSF Certified Personal Trainer", image: chenYueHeadshotAsset.url, specialisations: ["Strength", "Body recomposition"], underlineFullName: true,
    profile: {
      banner: chenYueBannerAsset.url,
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training", "Sports Performance"],
      bio: [
        "Chen Yue believes that fitness is about more than physical transformation. His philosophy centres on building strength gradually with proper technique in an encouraging and supportive environment.",
        "As a lifelong enthusiast in high impact sports such as MMA, kickboxing, and rugby, Chen Yue sustained recurring injuries growing up. Nonetheless, he was determined to regain control of his health and confidence, turning to strength training and bodybuilding.",
        "His goal is to ensure everyone he works with is able to overcome challenges and help them become the best version of themselves, one step at a time.",
      ],
      belief: "Fitness is about more than physical transformation.",
      beliefLabel: "His training belief",
      qualifications: ["NCSF Certified Personal Trainer", "Diploma in Hospitality & Tourism", "CPR & AED Certified"],
      achievements: ["Competitive Kickboxing & MMA Experience", "Member of the SASS Rugby Team (2012\u20132014)"],
    },
  },
  {
    slug: "camey-lim", firstName: "Camey", lastName: "Lim", name: "Camey Lim", title: "NCSF Certified Personal Trainer", image: cameyHeadshotAsset.url, specialisations: ["Strength", "Body recomposition"],
    profile: {
      banner: cameyBannerAsset.url,
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training"],
      bio: [
        "Camey struggled with body image as a teenager, and strength training became the turning point that helped her rebuild her confidence from the inside out. Through her journey, she built strong fundamentals and learned the science behind achieving sustainable results.",
        "With three years of experience coaching group fitness classes and a background in sports including floorball and Muay Thai, Camey brings a strong understanding of training principles to each session.",
        "Whether you\u2019re a complete beginner or already have some training experience, Camey creates a personalised programme that is both enjoyable yet challenging. Clients can expect close guidance on habits outside the gym too, from nutrition and recovery to all that supports you in being your strongest, most capable self.",
      ],
      belief: "Strength training rebuilds confidence from the inside out.",
      qualifications: ["NCSF Certified Personal Trainer", "CPF & AED Certified", "BFT Kettlebell Basics Course", "BFT Barbell Basics Course"],
      achievements: ["Competed in HYROX Singapore 2025 Open Doubles"],
    },
  },
  {
    slug: "dominick-goh", firstName: "Dominick", lastName: "Goh", name: "Dominick Goh", title: "NASM Certified Personal Trainer", image: dominickHeadshotAsset.url, imageStyle: { transform: "scale(1.08)", transformOrigin: "50% 0%", objectPosition: "50% 0%", translate: "0 4%" }, specialisations: ["Strength", "Body recomposition"],
    profile: {
      banner: dominickBannerAsset.url,
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training", "Sports Performance", "Functional Movement"],
      bio: [
        "Dominick believes that understanding how to move properly is far more important than choosing the so-called best exercise. With a naturally mobile body and a lifetime of high-impact sports such as inline skating, soccer, rugby, acrobatics, and even circus arts like fire spinning and juggling, he experienced frequent injuries growing up. Strength training became the place where he learned to rebuild himself safely and at his own pace.",
        "Because he often felt lost when learning new activities, especially when he first stepped into the gym, Dominick is passionate about guiding others who feel the same. He teaches clients how to build a stronger, more resilient body through proper movement, clear guidance, and patience. He also hopes to show people that the gym can be a safe, empowering space, no matter their starting point or fitness level.",
      ],
      belief: "What comes easy is achieved by many. What is hard to attain is achieved by few.",
      beliefLabel: "His training belief",
      qualifications: ["NCSF Certified Personal Trainer", "Diploma in Electrical Engineering", "CPR & AED Certified"],
      achievements: ["Performed in various productions presenting Circus Arts", "National Selections for Commonwealth Youth Games 2015 \u2013 Rugby"],
    },
  },
  {
    slug: "muhammad-shadiqqin", firstName: "Muhammad", lastName: "Shadiqqin", name: "Muhammad Shadiqqin", underlineLastName: true, title: "ACE Certified Personal Trainer", image: "/images/shadiqqin-headshot.png", imageStyle: { transform: "scale(1.08)", transformOrigin: "50% 0%", objectPosition: "50% 0%", translate: "0 4%" }, specialisations: ["Strength", "Body recomposition"],
    profile: {
      banner: "/images/shadiqqin-banner.png",
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training", "Sports Performance"],
      bio: [
        "Shaddiqin believes in training to be strong, move well, and stay healthy for life. To him, strength and health are long-term investments, and every session should help clients feel better, more capable, and more confident, not just today but years down the road. He treats fitness as a lifestyle that shapes your future self.",
        "As a coach, he is highly client-centric. He takes time to understand each person\u2019s training history, preferences, lifestyle, and goals. He does not believe in one-size-fits-all programmes; everything he designs is personalised so clients can enjoy the process, stay consistent, and progress safely. His sessions are known to include a bit of \u201cfree therapy\u201d too, because he genuinely wants clients to leave feeling happier and lighter than when they arrived.",
        "Having once been on the other side of the journey himself, Shadiqqin now uses that experience to guide others with clarity instead of guesswork. Seeing clients grow stronger, more confident, and more fulfilled is what drives his passion for coaching.",
      ],
      belief: "Move your body, shape your future.",
      beliefLabel: "His training belief",
      qualifications: ["ACE Certified Personal Trainer", "Strength Training Specialist", "Bachelor\u2019s in Marketing Undergraduate", "CPR & AED Certified"],
      achievements: ["SUSS Representative at World University Cup Powerlifting 2025, U93kg", "2XU Compression Run Half Marathon 2024 Finisher", "HYROX Open Asian Championships Team Relay Finisher"],
    },
  },
  {
    slug: "syakir-malek", firstName: "Syakir", lastName: "Malek", name: "Syakir Malek", title: "ACE Certified Personal Trainer", image: "/images/syakir-headshot.png", imageStyle: { transform: "scale(1.08)", transformOrigin: "50% 0%", objectPosition: "50% 0%", translate: "0 4%" }, specialisations: ["Strength", "Body recomposition"],
    profile: {
      banner: "/images/syakir-banner.png",
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training", "Sports Performance"],
      bio: [
        "Syakir has always known that personal training was his dream career. He gives his full effort to every client, and their progress brings as much joy to him as it does to them. His coaching philosophy centres on proper form, solid technique, and perfect execution. To Syakir, every movement is a skill, and leg day is an art form. He trains intensely, but only after ensuring that the foundations are correct, because even something as simple as head position can completely change how a lift feels and performs.",
        "As a coach, Syakir is detail-oriented, encouraging, and committed to helping clients move with confidence. He guides them through purposeful, structured training that builds strength safely and effectively. Syakir became a personal trainer to help others discover what they are capable of when form, consistency, and effort come together.",
      ],
      belief: "Don\u2019t worry about the person who has been doing it longer than you. Focus on being better than who you were yesterday.",
      beliefLabel: "His training belief",
      qualifications: ["ACE Certified Personal Trainer", "Body Fit Training Certified Coach", "CPR & AED Certified"],
      achievements: ["FM Physique War Classic Physique 2023, 5th Place"],
    },
  },
  {
    slug: "joash-kok", firstName: "Joash", lastName: "Kok", name: "Joash Kok", title: "NCSF Certified Personal Trainer", image: "/images/joash-headshot.png", imageStyle: { transform: "scale(1.08)", transformOrigin: "50% 0%", objectPosition: "50% 0%", translate: "0 4%" }, specialisations: ["Strength", "Body recomposition"],
    profile: {
      banner: "/images/joash-banner.png",
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training", "Sports Performance"],
      bio: [
        "Joash\u2019s fitness journey began at a young age, starting with track and field before progressing into calisthenics and eventually competitive powerlifting, where he competed in several meets. Through each discipline, he learnt that lasting progress comes from discipline, patience, and building a healthy relationship with exercise.",
        "Having experienced the positive impact that training has had on his own life, Joash became a personal trainer to help others discover that same sense of confidence and growth. His clients can expect individualised programming tailored to their goals and lifestyle, helping them stay consistent, build strength, and safely push beyond their comfort zones.",
      ],
      belief: "Train with purpose, stay consistent, and enjoy the process. Because the strongest results are the ones you can sustain.",
      beliefLabel: "His training philosophy",
      qualifications: ["NCSF Certified Trainer", "CPR & AED Certified", "Bachelor\u2019s Degree in Business, Major in Marketing"],
      achievements: ["ReFormd Powerlifting Classic 3.0 2025, 3rd Place", "ArkBloc Bench Only 2026, 1st place"],
    },
  },
  {
    slug: "ng-chek-yong", firstName: "Ng", lastName: "Chek Yong", name: "Ng Chek Yong", underlineWord: "Chek", title: "ACE Certified Personal Trainer", image: "/images/chek-headshot.png", imageStyle: { transform: "scale(1.08)", transformOrigin: "50% 0%", objectPosition: "50% 0%", translate: "0 -3%" }, specialisations: ["Strength", "Body recomposition"],
    profile: {
      banner: "/images/chek-banner.png",
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training", "Rehabilitation", "Return to Sport", "Sports Massage"],
      bio: [
        "Chek\u2019s journey in fitness began on the waters, rowing with his junior college dragon boat team. The demanding training sessions built not just strength but also discipline, consistency, and resilience. What started as a school sport grew into a lifelong passion for helping others move, perform, and live better.",
        "For Chek, fitness is about freedom, such as the ability to move well, stay pain-free, and live fully. He brings a calm and structured approach to coaching, guiding clients through steady, sustainable progress based on smart programming and consistency.",
        "Specialising in rehabilitation and return to sport training, Chek supports individuals recovering from injuries and athletes striving to optimise their performance. His goal is simple: help people move better, feel stronger, and stay ready for life.",
      ],
      belief: "Progress over perfection.",
      beliefLabel: "His training belief",
      qualifications: ["Bsc (Hons) Sport Science and Management", "ACE Certified Personal Trainer", "Standard First Aid with CPR", "Sports Massage Therapy EduFit", "IKSFA Kettlebell Training Fitness Specialist", "Clinical Orthopaedic Manual Therapy \u2013 Lower Extremity", "REHAB FitPro"],
      achievements: [
        "WKSF World Championship 2023, H\u00f3dmez\u0151v\u00e1s\u00e1rhely, Hungary, 24kg, 10min Two-Arm Long Cycle, 2nd Place",
        "MEX-IKO \u201cOne Hour Long Cycle\u201d 2022, 16kg, 60min One Arm Long Cycle, 466 reps",
        "IKSFA Singapore Kettlebell Championship 2022, 20kg, 5min Long Cycle, 1st place",
        "IKSFA Singapore Kettlebell Championship 2022, 20kg, 10min Snatch, 1st place",
      ],
    },
  },
  {
    slug: "rachel-tan", firstName: "Rachel", lastName: "Tan", name: "Rachel Tan", title: "RF Academy Certified Personal Trainer", image: "/images/rachel-headshot.png", imageStyle: { transform: "scale(1.08)", transformOrigin: "50% 0%", objectPosition: "50% 0%", translate: "0 -3%" }, specialisations: ["Strength", "Body recomposition"],
    profile: {
      banner: "/images/rachel-banner.png",
      focus: ["Strength and Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training", "Women\u2019s Strength Training", "Beginner Friendly Coaching"],
      bio: [
        "Rachel believes that training should be simple, understandable, and approachable, especially for clients who are new to the gym or have struggled with consistency in the past. Her philosophy focuses on using cues that relate to everyday movements so clients can easily understand the exercises, build strong mind-muscle connection, and progress into more complex movements with confidence.",
        "Her personality is warm, encouraging, and energetic. Rachel loves making training enjoyable while still challenging, always motivating clients to go for one more rep and break boundaries they never thought possible.",
        "She primarily works with young to middle-aged clients, helping them achieve weight loss and strength goals through personalised workouts, progressive overload, and nutritional guidance when needed. Rachel encourages open communication, welcomes questions, and debunks fitness myths to help clients train with clarity. She firmly believes that there is no one-size-fits-all approach and that transparency between coach and client is key to long-term progress.",
      ],
      belief: "Progress through clarity, confidence, and consistency.",
      beliefLabel: "Her training belief",
      qualifications: ["RF Academy Certified Personal Trainer", "Bachelor of Science in Data Science & Business Analytics (Honours)", "CPR & AED Certified"],
      achievements: [
        "IPF Worlds Powerlifting Championship 2025, National Representative",
        "Singapore National Championship 2026, U63kg Open, 3rd Place",
        "Singapore National Championship 2025, U63kg Open, 4th Place",
        "Ark Bloc Powerlifting Open 2024, U63kg Open, 3rd Place",
        "Reformd 2.0 Powerlifting Meet 2023, U63kg Junior, 2nd Place",
      ],
    },
  },
  {
    slug: "genevieve-nagulendran", firstName: "Genevieve", lastName: "Nagulendran", name: "Genevieve Nagulendran", title: "RF Academy Certified Personal Trainer", image: "/images/genevieve-headshot.png", imageStyle: { transform: "scale(1.08)", transformOrigin: "50% 0%", objectPosition: "50% 0%", translate: "0 -3%" }, specialisations: ["Strength", "Body recomposition"],
    profile: {
      banner: "/images/genevieve-banner.png",
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training", "Sports Performance"],
      bio: [
        "Genevieve believes that your only real competition is yourself. She teaches clients that progress begins the moment they take action, and while growth can feel uncomfortable, staying the same is far more limiting. Her coaching is personalised, structured, and science based, with every session designed to match each client\u2019s goals, lifestyle, and physical needs.",
        "She specialises in helping females and seniors build strength safely, move confidently, and create sustainable habits that support long term health. Her goal is to make training clear and achievable so clients always understand the purpose behind every movement and how it brings them closer to their goals.",
        "Genevieve became a trainer to help people transform their health and confidence through evidence based programming. She enjoys breaking down training science into simple, effective steps that work for everyday clients. Seeing people get stronger and realise they will never look back is what drives her.",
      ],
      belief: "If you always do what you always did, you will always get what you always got.",
      beliefLabel: "Her training belief",
      qualifications: ["RF Academy Certified Personal Trainer", "Bachelor of Science (Honours) Business Management Undergraduate", "ISSA Senior Fitness Coaching", "CPR & AED Certified"],
      achievements: ["Singapore BJJ Open, 3rd", "Former Muay Thai and Brazilian Jiujitsu Athlete"],
    },
  },
  {
    slug: "haikal-saheed", firstName: "Haikal", lastName: "Saheed", name: "Haikal Saheed", title: "RF Academy Certified Personal Trainer", image: "/images/haikal-headshot.png", imageStyle: { transform: "scale(1.08)", transformOrigin: "50% 0%", objectPosition: "50% 0%", translate: "0 -3%" }, specialisations: ["Strength", "Body recomposition"],
    profile: {
      banner: "/images/haikal-banner.png",
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training", "Sports Performance"],
      bio: [
        "Haikal believes that everyone can achieve their goals through consistency and perseverance. His approach to training focuses on guiding clients with steady support, helping them stay committed and confident throughout their fitness journey. Every programme begins with assessing mobility, flexibility, and movement quality to identify and address any limitations early. Haikal prioritises building strength, improving physique, and developing the confidence to carry that progress beyond the gym.",
        "A competitive bodybuilder since 2024, Haikal has earned multiple podium finishes, including the 2025 IFBB NPC Men\u2019s Physique Junior Overall Champion title. His experience on stage fuels his passion for helping others push their limits and discover what they are truly capable of. For Haikal, seeing clients transform from their first session to their strongest selves is the most rewarding part of his work.",
      ],
      belief: "Walk the walk without the talk. Let your results do the talking.",
      beliefLabel: "His training belief",
      qualifications: ["RF Academy Certified Personal Trainer", "Work Study Diploma in Lifestyle & Recreation Management", "CPR & AED Certified"],
      achievements: [
        "2026 Fitness Aesthetic Men Physique \u2013 Open Class B, 1st Place",
        "2026 WNBF Men Physique \u2013 Open Below 173cm, 2nd Place",
        "2026 Dream Aesthetics Nationals \u2013 Junior, 1st Place",
        "2026 Dream Aesthetics National \u2013 Open Class B, 4th Place",
        "2025 IFBB NPC Men Physique \u2013 Junior Overall Champion",
        "2025 IFBB NPC Men Physique \u2013 Open Class C, 2nd Place",
        "2024 INBA Men Physique Pro-Qualifier, 4th Place",
        "2024 Fitness Aesthetic Men Physique \u2013 Junior, 1st Place",
      ],
    },
  },
  {
    slug: "gabriel-tay", firstName: "Gabriel", lastName: "Tay", name: "Gabriel Tay", title: "NCSF Certified Personal Trainer", image: "/images/gabriel-headshot.png", imageStyle: { transform: "scale(1.08)", transformOrigin: "50% 0%", objectPosition: "50% 0%", translate: "0 -3%" }, specialisations: ["Strength", "Hypertrophy"],
    profile: {
      banner: "/images/gabriel-banner.png",
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training"],
      bio: [
        "Gabriel was a corporate banker that had gone through a sedentary lifestyle in a high stress environment. Calisthenics and bodybuilding flipped his health, philosophy, and self worth around.",
        "These days, he puts it simply: your body is the house you live in 24/7, so it\u2019s worth looking after.",
        "Gabriel treats training as a riddle to solve. He identifies what\u2019s holding you back, then tracks your progress and adjusts your programme along the way. He keeps the environment open, because he believes feedback is essential to refining your training and seeing results.",
      ],
      belief: "Simplicity, consistency, and most importantly fun.",
      beliefLabel: "His training belief",
      qualifications: ["NCSF Certified Personal Trainer", "CPR & AED Certified"],
      achievements: [],
    },
  },
  {
    slug: "mika-firdaus", firstName: "Mika", lastName: "Firdaus", name: "Mika Firdaus", title: "NASM Certified Personal Trainer", image: "/images/mika-headshot.png", imageStyle: { transform: "scale(1.08)", transformOrigin: "50% 0%", objectPosition: "50% 0%", translate: "0 -3%" }, specialisations: ["Strength", "Weight management"],
    profile: {
      banner: "/images/mika-banner.png",
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training", "Sports Performance"],
      bio: [
        "Mika describes himself as an evidence-based lifter who understands that everybody is unique. He believes that what works for one person may not work for another, which is why he finds joy in designing personalised training plans that match each client\u2019s goals, body structure, energy levels, and lifestyle.",
        "Having been morbidly obese for most of his life before he began training, Mika deeply understands the daily struggles plus-sized individuals face. His coaching philosophy is simple: make fitness enjoyable, safe, and accessible for everyone, no matter their starting point or background. He aims to create a judgment-free space where clients feel supported, capable, and proud of their progress.",
        "Before becoming a trainer, Mika was a semi-professional football athlete, giving him a strong foundation in discipline, movement, and athletic performance. Today, he brings that same drive to help others work hard, get good, and keep getting better.",
      ],
      belief: "Work hard to get good, then work harder to get better.",
      beliefLabel: "His training belief",
      qualifications: ["NCSF Certified Personal Trainer", "Certification in Fitness Training and Sports Management", "FAS Grassroots Coaching Certification Level 1", "CPR & AED Certified"],
      achievements: ["Former semi-professional football athlete"],
    },
  },
  {
    slug: "tsz-fung", firstName: "Tsz", lastName: "Fung", name: "Tsz Fung", underlineFullName: true, title: "ACE Certified Personal Trainer", image: "/images/tszfung-headshot.png", imageStyle: { transform: "scale(1.08)", transformOrigin: "50% 0%", objectPosition: "50% 0%", translate: "0 -3%" }, specialisations: ["Strength", "Hypertrophy"],
    profile: {
      banner: "/images/tszfung-banner.png",
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training"],
      bio: [
        "Tsz Fung started with sprinting and rock climbing, which gave him a strong understanding of intentional movement and what the body is capable of. That grew into strength training, bodybuilding, and four years of coaching young athletes in strength and conditioning.",
        "His approach is simple: train hard, train with purpose, and stay consistent. He believes real progress requires effort, but that effort should be directed intelligently.",
        "He wants clients to understand what they are doing and why they are doing it. He believes in pushing yourself, working hard, and challenging what you are capable of without making training unnecessarily complicated.",
      ],
      belief: "Excellence is built through hard work, training with purpose, and staying consistent.",
      beliefLabel: "His training belief",
      qualifications: ["ACE Certified Personal Trainer", "CPR & AED Certified", "Degree in B Tech"],
      achievements: [
        "FIF Bodybuilding Cup 2026 \u2013 Under 170cm Category, 1st Place",
        "FIF Bodybuilding Cup 2026 \u2013 Novice Category, 2nd Place",
        "FIF Bodybuilding Cup 2026 \u2013 Opens Category, 3rd Place",
      ],
    },
  },
  {
    slug: "ryan-de-mello", firstName: "Ryan", lastName: "De Mello", name: "Ryan De Mello", title: "NCSF Certified Personal Trainer", image: "/images/ryan-headshot.png", imageStyle: { transform: "scale(1.08)", transformOrigin: "50% 0%", objectPosition: "50% 0%", translate: "0 -3%" }, specialisations: ["Strength", "Sports performance"],
    profile: {
      banner: "/images/ryan-banner.png",
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training"],
      bio: [
        "Ryan grew up with a passion for basketball, eventually representing Singapore\u2019s youth national team. That competitive background led him into strength training. While performance and function were his priority, strength and looks came as a byproduct.",
        "For Ryan, progress is never stagnant. Every goal reached simply raises the bar. Consistency was his own early struggle, and it\u2019s what drew him to compete in several HYROX competitions, where through grueling training, he\u2019s constantly chasing the next personal best.",
        "Now, Ryan brings that same relentless drive into coaching. He knows showing up is often the hardest part, so he helps clients push through on the days motivation runs low, guiding them with proper technique to get real results. More than training bodies, he builds the discipline and habits that last.",
      ],
      belief: "Performance isn\u2019t a phase. It\u2019s a standard you keep raising.",
      beliefLabel: "His training belief",
      qualifications: ["NCSF Certified Personal Trainer & Health Coach", "CPR & AED Certified", "Bachelor of Business Administration (Hons), Finance", "Certified HYROX Performance Coach"],
      achievements: ["Competed in HYROX Singapore 2025 Open Doubles"],
    },
  },
  {
    slug: "engku-sulaiman", firstName: "Engku", lastName: "Sulaiman", name: "Engku Sulaiman", underlineLastName: true, title: "NCSF Certified Personal Trainer", image: "/images/sulaiman-headshot.png", imageStyle: { transform: "scale(1.08)", transformOrigin: "50% 0%", objectPosition: "50% 0%", translate: "0 -3%" }, specialisations: ["Hypertrophy", "Body recomposition"],
    profile: {
      banner: "/images/sulaiman-banner.png",
      focus: ["Hypertrophy", "Strength Training", "Body Transformations", "Nutrition", "Functional Fitness"],
      bio: [
        "Engku Sulaiman started training from a young age with a strong interest in bodybuilding. He focused on learning proper training techniques, nutrition, and overall health from the beginning, and built discipline and consistency by applying these principles to his own fitness journey. Training himself gave him firsthand experience of the challenges and dedication required to reach fitness goals.",
        "He is passionate about helping others overcome obstacles and reach their individual fitness goals through evidence-based training, nutrition, and ongoing support.",
        "He has a strong foundation in hypertrophy, strength training, body transformations, and nutrition, and specialises in building lean muscle, losing body fat, and improving functional fitness. His programmes are personalised and structured around each client\u2019s needs, with an emphasis on consistency, discipline, and sustainable habits to help clients achieve long-term results.",
      ],
      belief: "Consistency, discipline, and sustainable habits create long-term results.",
      beliefLabel: "His training belief",
      qualifications: ["NCSF Certified Personal Trainer", "CPR & AED Certified"],
      achievements: [
        "2026 Dream Aesthetics Olympia Classic Physique Opens \u2013 4th Place",
        "2026 FIF World Imperial Cup \u2013 Overall Pro Champion",
        "2026 FIF World Imperial Cup \u2013 Men\u2019s Classic SG Opens, 1st Place",
        "2026 FIF World Imperial Cup \u2013 Men\u2019s Classic Junior, 1st Place",
      ],
    },
  },
  {
    slug: "sumit-sahoo", firstName: "Sumit", lastName: "Sahoo", name: "Sumit Sahoo", title: "NCSF Certified Personal Trainer", image: "/images/sumit-headshot.png", imageStyle: { transform: "scale(1.08)", transformOrigin: "50% 0%", objectPosition: "50% 0%", translate: "0 -3%" }, specialisations: ["Strength", "Movement quality"],
    profile: {
      banner: "/images/sumit-banner.png",
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training", "Sports Performance"],
      bio: [
        "Sumit believes fitness should be an empowering part of everyday life. With a background in engineering and over a decade of coaching people from all walks of life, he brings a sharp eye for movement quality and safe lifting to every session.",
        "A competitive sportsperson since 2005 in field hockey, football, and cricket, Sumit knows what it takes to stay strong, resilient, and pain-free. He believes lasting progress comes from solid habits, not extreme routines.",
        "His coaching style is warm, patient, and encouraging. He meets you where you are, explains each movement clearly, and creates a space where you feel supported. Whether you\u2019re stepping into a gym for the first time or building strength to move with confidence, Sumit will be with you at every step.",
      ],
      belief: "Strength isn\u2019t built overnight. It\u2019s built one steady, confident step at a time.",
      beliefLabel: "His training belief",
      qualifications: ["NCSF Certified Personal Trainer", "CPR & AED Certified", "MSc in Smart Manufacturing & B.Eng. in Mechanical Engineering, NTU"],
      achievements: ["20+ Years Multisport Athlete (Field Hockey, Football, Cricket & Table Tennis)", "Former School & University Field Hockey Representative"],
    },
  },
  {
    slug: "wilger-loo", firstName: "Wilger", lastName: "Loo", name: "Wilger Loo", title: "RF Academy Certified Personal Trainer", image: "/images/wilger-headshot.png", imageStyle: { transform: "scale(1.08)", transformOrigin: "50% 0%", objectPosition: "50% 0%", translate: "0 -3%" }, specialisations: ["Strength", "Hypertrophy"],
    profile: {
      banner: "/images/wilger-banner.png",
      focus: ["Strength & Conditioning", "Hypertrophy", "Mobility", "Weight Management", "Sustainable Training", "Sports Performance"],
      bio: [
        "Wilger believes that strength begins with quality movement and a mindset that welcomes growth. His philosophy is simple: train with purpose, move with intention, and stay curious about what your body can achieve. He blends evidence-based training with personalised coaching to help clients build strength, confidence, and habits that last a lifetime.",
        "Every session with Wilger is an opportunity to learn and progress. He aims for clients to leave not only stronger, but armed with knowledge they can carry long after the session ends. Most of all, he wants training to be enjoyable, supportive, and meaningful.",
        "Wilger has been active since young, competing in fencing while balancing tennis, badminton and swimming through secondary school. After losing his fitness post graduation, reclaiming his health reignited his passion for movement and inspired him to help others do the same. He is currently preparing for a future bodybuilding show as he continues to challenge himself and grow.",
      ],
      belief: "If it doesn\u2019t challenge you, it won\u2019t change you.",
      beliefLabel: "His training belief",
      qualifications: ["RF Academy Certified Personal Trainer", "CPR & AED Certified"],
      achievements: ["Y-Sparks Men\u2019s Foil, 3rd Place", "SYOF Men\u2019s Foil, 5th Place", "SG Asian Cadet Circuit Top 16", "Represented SG Men\u2019s Foil in Wuxi Asian Cadet Circuit"],
    },
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "Do I need a gym membership to train at an RF-Operated Gym?",
    a: "Yes. Training inside our RF-Operated Gyms is for gym members. Talk to us about membership and access at your preferred gym before you book, or ask about training at one of our private Studios instead.",
  },
  {
    q: "Can I train at multiple gyms, or am I restricted to one?",
    a: "You can train at more than one location. Talk to your trainer about the gyms that fit your schedule. It comes down to your membership access and trainer availability, so it's best to confirm the arrangements before you travel.",
  },
  {
    q: "I'm new to the gym. Can I start personal training?",
    a: "Yes. We work with complete beginners as well as experienced gym users. Your trainer looks at your goals and how you move, then teaches you the exercises at a pace that suits you.",
  },
  {
    q: "What happens during a personal training trial?",
    a: "Your trial includes a one-to-one session with a certified personal trainer, a chat about your lifestyle and goals, movement screening, form analysis and training recommendations. We also offer a Visbody 3D body composition scan at selected locations, so do check it's available at your chosen spot when you book.",
  },
  {
    q: "Where can I do the Kickstart trial?",
    a: "Wherever suits you: one of our private Studios or an RF-Operated Gym. Contact us to confirm your preferred location, gym access and available session times.",
  },
  {
    q: "Can you help me lose weight and build muscle?",
    a: "Yes. We coach weight management, strength and muscle building. Your trainer puts together a plan around your goals, your current fitness and what your assessment shows.",
  },
  {
    q: "How do you measure my progress?",
    a: "Your trainer tracks your sessions and uses assessments to review how you're doing. We use Visbody 3D scans at selected locations to look at body composition, posture, muscle distribution and body fat percentage.",
  },
  {
    q: "Can I train to stay strong as I get older?",
    a: "Yes. Our longevity approach covers strength training, movement screening and mobility work. We adapt every session to your ability and goals so you can keep building everyday strength and movement.",
  },
  {
    q: "Do you help with nutrition, sleep and recovery?",
    a: "Yes. Your trainer can give practical guidance on eating habits, sleep, stress and recovery alongside your training. Tell them about your routine so the advice fits your day-to-day life.",
  },
  {
    q: "How do I get started and find out the price?",
    a: "Book a consultation or send us your goals and preferred location. We publish first-time trial pricing on our website, and our team can confirm the current offer and the options that suit you before you book.",
  },
];

export const resources = [
  { title: "The beginner's guide to strength training", tag: "Guide" },
  { title: "How much protein do you really need?", tag: "Nutrition" },
  { title: "Sleep, stress and fat loss", tag: "Article" },
  { title: "Training through pregnancy: what's safe", tag: "Guide" },
  { title: "Understanding your body composition scan", tag: "Article" },
  { title: "Mobility routine for desk workers", tag: "Guide" },
];

export const caseStudies = [
  { name: "Rachel, 38", title: "From burnout to her first pull-up", image: hero },
  { name: "Kenji, 45", title: "12kg down and a healthier heart", image: performance },
  { name: "Lauren, 33", title: "Strong again six months postpartum", image: prenatal },
];

export const blogPosts = [
  { slug: "strength-after-40", title: "Why strength training matters more after 40", date: "Oct 2026" },
  { slug: "lunch-break-workout", title: "The 45-minute lunch break workout", date: "Sep 2026" },
  { slug: "data-driven-training", title: "What data-driven training actually means", date: "Aug 2026" },
  { slug: "recovery-basics", title: "Recovery basics: sleep, stress and nutrition", date: "Jul 2026" },
];

/** Placeholder YouTube embed — replace with the real video ID. */
export const brandVideoUrl = "https://www.youtube.com/embed/YxXtNk3yuz8";

export const videoTestimonials = [
  {
    url: "https://www.instagram.com/reel/De1Q_C-zjyX/",
    embedUrl: "https://www.instagram.com/reel/De1Q_C-zjyX/embed/",
    name: "Zubin, 59",
    caption: "Managing diabetes and new to exercise, Zubin now moves better, has less back pain and enjoys life more freely.",
  },
  {
    url: "https://www.instagram.com/reel/Dd_SJrRzh8B/",
    embedUrl: "https://www.instagram.com/reel/Dd_SJrRzh8B/embed/",
    name: "Hyekel, 33",
    caption: "Cut 10 minutes off his HYROX timing and added 2kg of muscle in less than a year.",
  },
  {
    url: "https://www.instagram.com/reel/DdJMJCkzJbW/",
    embedUrl: "https://www.instagram.com/reel/DdJMJCkzJbW/embed/",
    name: "Jin, 28",
    caption: "From 40kg with rough form to 5 reps at 65kg. Stronger and more confident in a bikini on holiday.",
  },
];
