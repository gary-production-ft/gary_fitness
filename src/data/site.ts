// =============================================================================
// GARY FITNESS — SINGLE SOURCE OF TRUTH
// =============================================================================
// All brand copy, navigation, programs, trainers, pricing, gallery, schedule,
// testimonials, FAQs, contact details, and SEO metadata live in this file.
//
// Search for `[` to locate any placeholder values to customize.
// Search for `[REPLACE WITH REAL PHOTO]` to swap Unsplash imagery with real shots.
// =============================================================================

export type GalleryCategory = 'all' | 'strength' | 'conditioning' | 'combat' | 'arena';

export interface NavLinkItem {
  label: string;
  path: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface ProgramItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  scheduleNotice: string;
  intensity: 'Foundation' | 'High Output' | 'Peak Intensity' | 'Recovery';
  image: string; // [REPLACE WITH REAL PHOTO]
  alt: string;
  width: number;
  height: number;
}

export interface TrainerItem {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  certifications: string[];
  image: string; // [REPLACE WITH REAL PHOTO]
  alt: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  duration: string;
  price: string;
  cadence: string;
  popular?: boolean;
  badge?: string;
  description: string;
  features: string[];
}

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: string;
  caption: string;
  tag: string;
  image: string; // [REPLACE WITH REAL PHOTO]
  alt: string;
  width: number;
  height: number;
}

export interface TestimonialItem {
  id: string;
  name: string;
  program: string;
  result: string;
  quote: string;
  isSample: boolean;
}

export interface ScheduleSlot {
  id: string;
  time: string;
  className: string;
  trainer: string;
  zone: string;
  level: 'All Levels' | 'Intermediate' | 'Advanced';
}

export interface DaySchedule {
  day: string;
  shortDay: string;
  slots: ScheduleSlot[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FacilityItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: 'Dumbbell' | 'Wind' | 'ShieldCheck' | 'Clock' | 'Zap' | 'Car';
}

export const siteConfig = {
  brand: {
    name: 'GARY FITNESS',
    shortName: 'GARY',
    accentWord: 'FITNESS',
    taglineOptions: [
      'Built Different. Train With Gary.', // Selected strongest option
      'Zero Excuses. Pure Iron.',
      'Engineered For Real Strength.',
    ],
    tagline: 'Built Different. Train With Gary.',
    subTagline: 'STRENGTH • CONDITIONING • PERFORMANCE',
    marqueeItems: [
      'BUILT DIFFERENT. TRAIN WITH GARY.',
      'STRENGTH TRAINING',
      'CROSSFIT & FUNCTIONAL',
      'PERSONAL COACHING',
      'METABOLIC CONDITIONING',
      'MOBILITY & NUTRITION',
      'NO SHORTCUTS. JUST WORK.',
    ],
  },

  nav: {
    links: [
      { label: 'Home', path: '/' },
      { label: 'About', path: '/about' },
      { label: 'Programs', path: '/training' },
      { label: 'Plans', path: '/#membership' },
      { label: 'Schedule', path: '/#schedule' },
      { label: 'Contact', path: '/#contact' },
    ] as NavLinkItem[],
    primaryCta: {
      label: 'Join Now',
      path: '/register',
    },
    planBuilderLabel: 'AI Plan',
  },

  hero: {
    eyebrow: 'PERFORMANCE ATHLETIC CLUB • [CITY]',
    headlineLine1: 'BUILT',
    headlineLine2: 'DIFFERENT.',
    headlineOutline: 'TRAIN WITH GARY.',
    description:
      'A dark, disciplined training floor built for lifters, athletes, and anyone serious about changing their physique. Calibrated iron, ruthless conditioning, and coaching that actually tracks your numbers.',
    primaryCta: {
      label: 'Claim Free Trial',
      path: '/register',
    },
    secondaryCta: {
      label: 'Explore Programs',
      path: '/training',
    },
    // [REPLACE WITH REAL PHOTO] Recommended: 1920x1080 dark gym barbell / moody lighting
    image:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80',
    imageAlt: 'Athlete training with heavy barbell in dark moody gym lighting at Gary Fitness',
    highlights: [
      { label: 'OPEN DAILY', value: '5:30 AM – 10:30 PM' },
      { label: 'DISCIPLINES', value: '8 SPECIALIZED ZONES' },
      { label: 'COACHING', value: '1-ON-1 & SMALL GROUP' },
    ],
  },

  about: {
    sectionNumber: '01',
    eyebrow: 'THE PHILOSOPHY',
    headline: 'NO GIMMICKS. JUST IRON, SWEAT, AND MEASURABLE PROGRESS.',
    description:
      'Gary Fitness was built to fix everything wrong with commercial gyms. No overcrowded filler machines, no aimless workouts. Every square foot is engineered around progressive strength, conditioning capacity, and long-term durability.',
    secondaryDescription:
      'Whether you are stepping under a barbell for the first time or dialing in peak athletic conditioning, our coaches hold the standard from your first warm-up set to your final rep.',
    pillars: [
      {
        title: 'CALIBRATED IRON & RACKS',
        detail: 'Competition-grade power racks, Olympic bars, and heavy dumbbells up to 60 kg.',
      },
      {
        title: 'DATA-BACKED PROGRAMMING',
        detail: 'Structured training blocks and nutrition targets tailored to your body metrics.',
      },
      {
        title: 'LOCKED-IN ATMOSPHERE',
        detail: 'Low-key architectural lighting, high-output acoustics, and zero distractions.',
      },
    ],
    // [REPLACE WITH REAL PHOTO] Recommended: 1200x1500 portrait dark gym athlete
    image:
      'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Muscular athlete gripping pull-up bar in dramatic rim lighting at Gary Fitness',
  },

  stats: [
    {
      id: 'floor-area',
      value: 8500,
      suffix: '+',
      label: 'SQ. FT. TRAINING FLOOR',
      detail: 'Dedicated strength, turf, and conditioning zones',
    },
    {
      id: 'programs-count',
      value: 8,
      suffix: '',
      label: 'CORE DISCIPLINES',
      detail: 'Strength, functional, conditioning, mobility & diet',
    },
    {
      id: 'coaches-count',
      value: 4,
      suffix: '+',
      label: 'CERTIFIED COACHES',
      detail: 'Hands-on form correction & periodized coaching',
    },
    {
      id: 'weekly-hours',
      value: 107,
      suffix: ' HRS',
      label: 'WEEKLY FLOOR ACCESS',
      detail: 'Early morning to late night training windows',
    },
  ] as StatItem[],

  programs: [
    {
      id: 'strength-training',
      number: '01',
      title: 'STRENGTH TRAINING',
      category: 'Barbell & Hypertrophy',
      description:
        'Progressive overload built on squats, deadlifts, presses, and precision isolation work for dense muscle and raw strength.',
      scheduleNotice: 'Open floor all day • Coached form checks',
      intensity: 'High Output',
      // [REPLACE WITH REAL PHOTO]
      image:
        'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80',
      alt: 'Athlete performing heavy dumbbell strength training in low-key lighting',
      width: 1200,
      height: 800,
    },
    {
      id: 'cardio',
      number: '02',
      title: 'CARDIO CONDITIONING',
      category: 'Engine & Stamina',
      description:
        'Threshold intervals, assault bikes, rowers, and incline treadmills engineered to expand VO2 max and work capacity.',
      scheduleNotice: 'Daily conditioning zone access',
      intensity: 'High Output',
      // [REPLACE WITH REAL PHOTO]
      image:
        'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1200&q=80',
      alt: 'High-intensity cardio and battle rope conditioning in dark gym',
      width: 1200,
      height: 800,
    },
    {
      id: 'crossfit-functional',
      number: '03',
      title: 'CROSSFIT & FUNCTIONAL',
      category: 'Athletic Performance',
      description:
        'Sled pushes, kettlebell complexes, rigs, and multi-planar metabolic circuits that build real-world athletic power.',
      scheduleNotice: 'Morning & evening group WODs',
      intensity: 'Peak Intensity',
      // [REPLACE WITH REAL PHOTO]
      image:
        'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1200&q=80',
      alt: 'CrossFit barbell and kettlebell functional training zone',
      width: 1200,
      height: 800,
    },
    {
      id: 'personal-training',
      number: '04',
      title: 'PERSONAL TRAINING',
      category: '1-on-1 Coaching',
      description:
        'Dedicated coach accountability, custom periodization, weekly check-ins, and biomechanical cues tailored to your goals.',
      scheduleNotice: 'By appointment • Flexible slots',
      intensity: 'Peak Intensity',
      // [REPLACE WITH REAL PHOTO]
      image:
        'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80',
      alt: 'Personal trainer coaching athlete through resistance movement',
      width: 1200,
      height: 800,
    },
    {
      id: 'weight-loss',
      number: '05',
      title: 'WEIGHT LOSS',
      category: 'Metabolic Recomposition',
      description:
        'High-expenditure resistance circuits paired with sustainable calorie targets to strip fat while preserving lean muscle.',
      scheduleNotice: 'Structured 12-week transformation track',
      intensity: 'High Output',
      // [REPLACE WITH REAL PHOTO]
      image:
        'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=1200&q=80',
      alt: 'Focused athlete during metabolic fat loss conditioning session',
      width: 1200,
      height: 800,
    },
    {
      id: 'muscle-gain',
      number: '06',
      title: 'MUSCLE GAIN',
      category: 'Hypertrophy Protocol',
      description:
        'High-volume hypertrophy splits, mechanical tension tracking, and surplus nutrition guidance for measurable lean mass.',
      scheduleNotice: '4-day and 5-day coached splits',
      intensity: 'High Output',
      // [REPLACE WITH REAL PHOTO]
      image:
        'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80',
      alt: 'Bodybuilder training arms and shoulders with dramatic rim light',
      width: 1200,
      height: 800,
    },
    {
      id: 'yoga-mobility',
      number: '07',
      title: 'YOGA & MOBILITY',
      category: 'Recovery & Longevity',
      description:
        'End-range joint strength, thoracic mobility, breathwork, and active decompression so heavy lifting stays pain-free.',
      scheduleNotice: 'Evening & Sunday morning sessions',
      intensity: 'Recovery',
      // [REPLACE WITH REAL PHOTO]
      image:
        'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80',
      alt: 'Mobility and core stability training session in studio',
      width: 1200,
      height: 800,
    },
    {
      id: 'diet-nutrition',
      number: '08',
      title: 'DIET & NUTRITION',
      category: 'Precision Fueling',
      description:
        'Practical macro blueprints, regional meal options, and supplement clarity built around your schedule and preferences.',
      scheduleNotice: 'Bi-weekly nutrition recalibration',
      intensity: 'Foundation',
      // [REPLACE WITH REAL PHOTO]
      image:
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
      alt: 'Barbell plates and chalk symbolizing disciplined training and nutrition',
      width: 1200,
      height: 800,
    },
  ] as ProgramItem[],

  trainers: [
    {
      id: 'trainer-gary',
      name: 'GARY [LAST NAME]',
      role: 'Founder & Head Performance Coach',
      specialty: 'Strength Systems & Body Recomposition',
      experience: '[10+ Years Experience]',
      bio: 'Built Gary Fitness around no-nonsense progressive overload and disciplined habit architecture.',
      certifications: ['[CSCS / ACE Certified]', '[Nutrition Specialist]'],
      // [REPLACE WITH REAL PHOTO]
      image:
        'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80',
      alt: 'Gary head performance coach portrait in dark gym',
    },
    {
      id: 'trainer-2',
      name: '[COACH NAME 02]',
      role: 'Senior Strength & Hypertrophy Coach',
      specialty: 'Powerlifting & Muscle Gain',
      experience: '[7+ Years Experience]',
      bio: 'Specializes in barbell mechanics, squat/deadlift peaking, and structured hypertrophy blocks.',
      certifications: ['[Certified Strength Coach]', '[Biomechanics Level 2]'],
      // [REPLACE WITH REAL PHOTO]
      image:
        'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80',
      alt: 'Strength coach spotting athlete in dark studio',
    },
    {
      id: 'trainer-3',
      name: '[COACH NAME 03]',
      role: 'Functional & CrossFit Lead',
      specialty: 'Metabolic Conditioning & HIIT',
      experience: '[6+ Years Experience]',
      bio: 'Drives high-output conditioning classes focused on engine building, agility, and fat loss.',
      certifications: ['[CrossFit L2]', '[Kettlebell Athletics]'],
      // [REPLACE WITH REAL PHOTO]
      image:
        'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=900&q=80',
      alt: 'Functional conditioning coach in athletic training space',
    },
    {
      id: 'trainer-4',
      name: '[COACH NAME 04]',
      role: 'Mobility & Nutrition Coach',
      specialty: 'Yoga, Recovery & Precision Diet',
      experience: '[5+ Years Experience]',
      bio: 'Keeps athletes injury-free with joint mobility protocols and sustainable meal strategies.',
      certifications: ['[RYT-500 Mobility]', '[Sports Nutritionist]'],
      // [REPLACE WITH REAL PHOTO]
      image:
        'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
      alt: 'Mobility and nutrition coach leading recovery session',
    },
  ] as TrainerItem[],

  membership: {
    sectionNumber: '04',
    eyebrow: 'MEMBERSHIPS',
    headline: 'CHOOSE YOUR COMMITMENT.',
    subheadline:
      'Transparent tiers built for consistency. Every plan includes full floor access, locker rooms, and an initial movement assessment.',
    pricingNote: 'Placeholder rates shown — update final figures in src/data/site.ts before launch.',
    plans: [
      {
        id: 'monthly',
        name: 'Monthly',
        duration: '1 Month',
        price: '[₹2,500]',
        cadence: 'per month',
        popular: false,
        description: 'Full access with zero long-term lock-in.',
        features: [
          'Unlimited gym & cardio floor access',
          'Locker & shower access',
          'Initial fitness assessment',
          'Standard floor coach guidance',
        ],
      },
      {
        id: 'quarterly',
        name: 'Quarterly',
        duration: '3 Months',
        price: '[₹6,500]',
        cadence: 'for 3 months',
        popular: true,
        badge: 'MOST POPULAR',
        description: 'Ideal 90-day block for visible body recomposition.',
        features: [
          'Everything in Monthly',
          'Custom 12-week workout split',
          'Group CrossFit & Mobility classes',
          'Monthly body-composition check-in',
        ],
      },
      {
        id: 'half-yearly',
        name: 'Half-Yearly',
        duration: '6 Months',
        price: '[₹11,500]',
        cadence: 'for 6 months',
        popular: false,
        description: 'Sustained momentum with structured coaching check-ins.',
        features: [
          'Everything in Quarterly',
          'Personalized macro & diet blueprint',
          'Priority group batch booking',
          '15-day membership freeze option',
        ],
      },
      {
        id: 'yearly',
        name: 'Yearly',
        duration: '12 Months',
        price: '[₹18,000]',
        cadence: 'for 12 months',
        popular: false,
        badge: 'BEST VALUE',
        description: 'Year-round athletic discipline at our lowest monthly rate.',
        features: [
          '365 days unrestricted access',
          'Quarterly program & diet updates',
          '2 guest passes per month',
          '30-day membership freeze option',
        ],
      },
    ] as MembershipPlan[],
    personalTrainingAddon: {
      title: 'PERSONAL TRAINING ADD-ON',
      price: '[+ ₹6,000 / MONTH]',
      description:
        'Pair any membership with 12 or 20 dedicated 1-on-1 coaching sessions, custom nutrition tracking, and real-time technique feedback.',
      ctaLabel: 'Book PT Consultation',
    },
  },

  gallery: {
    sectionNumber: '05',
    eyebrow: 'THE ARENA & TRANSFORMATIONS',
    headline: 'INSIDE GARY FITNESS.',
    subheadline:
      'Raw iron, chalk, focused lighting, and zero distractions. Swap these curated frames with real Gary Fitness floor & transformation photography anytime.',
    categories: [
      { id: 'all', label: 'All Frames' },
      { id: 'strength', label: 'Strength Floor' },
      { id: 'conditioning', label: 'Conditioning' },
      { id: 'combat', label: 'Combat & Grit' },
      { id: 'arena', label: 'Studio & Gear' },
    ] as { id: GalleryCategory; label: string }[],
    items: [
      {
        id: 'g-1',
        category: 'strength',
        title: 'Olympic Barbell Platform',
        caption: 'Calibrated plates and competition racks ready for heavy pulls.',
        tag: 'STRENGTH',
        // [REPLACE WITH REAL PHOTO]
        image:
          'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
        alt: 'Loaded barbell plates on dark gym floor',
        width: 1200,
        height: 800,
      },
      {
        id: 'g-2',
        category: 'arena',
        title: 'Low-Key Training Floor',
        caption: 'Architectural lighting built for focus, not selfies.',
        tag: 'ARENA',
        // [REPLACE WITH REAL PHOTO]
        image:
          'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80',
        alt: 'Dark modern gym interior with rack and turf',
        width: 1200,
        height: 800,
      },
      {
        id: 'g-3',
        category: 'conditioning',
        title: 'Battle Rope & Turf Zone',
        caption: 'High-output anaerobic intervals on shock-absorbent turf.',
        tag: 'CONDITIONING',
        // [REPLACE WITH REAL PHOTO]
        image:
          'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=80',
        alt: 'Athlete training with battle ropes in moody dark gym',
        width: 1200,
        height: 800,
      },
      {
        id: 'g-4',
        category: 'combat',
        title: 'Chalk, Grip & Kettlebells',
        caption: 'Cast-iron kettlebells and chalk stations for explosive power.',
        tag: 'GRIT',
        // [REPLACE WITH REAL PHOTO]
        image:
          'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1200&q=80',
        alt: 'Close up of chalked hands gripping heavy weight in dark lighting',
        width: 1200,
        height: 800,
      },
      {
        id: 'g-5',
        category: 'strength',
        title: 'Free Weight Bay',
        caption: 'Dumbbell progression racks from 2.5 kg to 60 kg.',
        tag: 'HYPERTROPHY',
        // [REPLACE WITH REAL PHOTO]
        image:
          'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80',
        alt: 'Dumbbell training in dramatic rim light',
        width: 1200,
        height: 800,
      },
      {
        id: 'g-6',
        category: 'conditioning',
        title: 'Functional Rig & Rings',
        caption: 'Pull-up rigs, sled tracks, and metabolic conditioning circuits.',
        tag: 'CROSSFIT',
        // [REPLACE WITH REAL PHOTO]
        image:
          'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1200&q=80',
        alt: 'Functional fitness rig and kettlebell space',
        width: 1200,
        height: 800,
      },
    ] as GalleryItem[],
  },

  testimonials: {
    sectionNumber: '06',
    eyebrow: 'MEMBER STORIES (SAMPLE COPY)',
    headline: 'RESULTS THAT SPEAK LOUDER THAN HYPE.',
    items: [
      {
        id: 't-1',
        name: '[Member Name 1]',
        program: 'Weight Loss & Strength',
        result: '[Sample: -11 kg in 14 Weeks]',
        quote:
          '[Sample copy] I wasted two years bouncing between crowded gyms. Gary Fitness fixed my squat form in week one and gave me a diet plan I could actually stick to.',
        isSample: true,
      },
      {
        id: 't-2',
        name: '[Member Name 2]',
        program: 'Muscle Gain & PT',
        result: '[Sample: +6 kg Lean Mass]',
        quote:
          '[Sample copy] The atmosphere hits different at 6 AM. Everyone here is locked in, the equipment is spotless, and the coaches track every progression.',
        isSample: true,
      },
      {
        id: 't-3',
        name: '[Member Name 3]',
        program: 'CrossFit & Functional',
        result: '[Sample: First Unassisted Pull-ups]',
        quote:
          '[Sample copy] Best functional rig setup in town. The evening conditioning batches pushed my stamina past what I thought was my ceiling.',
        isSample: true,
      },
      {
        id: 't-4',
        name: '[Member Name 4]',
        program: 'Yoga, Mobility & Strength',
        result: '[Sample: Zero Lower-Back Pain]',
        quote:
          '[Sample copy] Combining heavy lifting with structured mobility sessions completely eliminated my desk-job back stiffness.',
        isSample: true,
      },
      {
        id: 't-5',
        name: '[Member Name 5]',
        program: 'Personal Training',
        result: '[Sample: 90-Day Recomposition]',
        quote:
          '[Sample copy] No pushy sales tactics, just clear targets, real coaching, and visible numbers every single month.',
        isSample: true,
      },
    ] as TestimonialItem[],
  },

  schedule: {
    sectionNumber: '07',
    eyebrow: 'WEEKLY TIMETABLE',
    headline: 'CLASS & FLOOR SCHEDULE.',
    subheadline:
      'Open gym floor runs continuously Mon–Sat 5:30 AM – 10:30 PM & Sun 7:00 AM – 12:00 PM. Below are coached batch highlights.',
    days: [
      {
        day: 'Monday',
        shortDay: 'MON',
        slots: [
          { id: 'm1', time: '06:00 AM', className: 'Barbell Strength Foundations', trainer: 'Gary', zone: 'Rack Bay', level: 'All Levels' },
          { id: 'm2', time: '07:30 AM', className: 'Metabolic Burn Circuit', trainer: '[Coach 03]', zone: 'Turf Zone', level: 'Intermediate' },
          { id: 'm3', time: '06:30 PM', className: 'CrossFit Engine WOD', trainer: '[Coach 03]', zone: 'Functional Rig', level: 'All Levels' },
          { id: 'm4', time: '08:00 PM', className: 'Hypertrophy Upper/Lower', trainer: '[Coach 02]', zone: 'Free Weights', level: 'Intermediate' },
        ],
      },
      {
        day: 'Tuesday',
        shortDay: 'TUE',
        slots: [
          { id: 'tu1', time: '06:30 AM', className: 'Kettlebell & Core Power', trainer: '[Coach 03]', zone: 'Turf Zone', level: 'All Levels' },
          { id: 'tu2', time: '05:30 PM', className: 'Fat Loss Conditioning', trainer: '[Coach 02]', zone: 'Cardio Deck', level: 'All Levels' },
          { id: 'tu3', time: '07:00 PM', className: 'Olympic Lift Technique', trainer: 'Gary', zone: 'Platforms', level: 'Intermediate' },
          { id: 'tu4', time: '08:15 PM', className: 'Athletic Mobility Flow', trainer: '[Coach 04]', zone: 'Studio Floor', level: 'All Levels' },
        ],
      },
      {
        day: 'Wednesday',
        shortDay: 'WED',
        slots: [
          { id: 'w1', time: '06:00 AM', className: 'Full-Body Strength Split', trainer: 'Gary', zone: 'Rack Bay', level: 'All Levels' },
          { id: 'w2', time: '07:30 AM', className: 'HIIT Sled & Rowers', trainer: '[Coach 03]', zone: 'Turf Zone', level: 'Advanced' },
          { id: 'w3', time: '06:30 PM', className: 'Functional Rig Challenge', trainer: '[Coach 03]', zone: 'Functional Rig', level: 'Intermediate' },
          { id: 'w4', time: '08:00 PM', className: 'Yoga & Joint Decompression', trainer: '[Coach 04]', zone: 'Studio Floor', level: 'All Levels' },
        ],
      },
      {
        day: 'Thursday',
        shortDay: 'THU',
        slots: [
          { id: 'th1', time: '06:30 AM', className: 'Engine & Endurance Intervals', trainer: '[Coach 03]', zone: 'Cardio Deck', level: 'All Levels' },
          { id: 'th2', time: '06:00 PM', className: 'Posterior Chain & Deadlift', trainer: '[Coach 02]', zone: 'Platforms', level: 'Intermediate' },
          { id: 'th3', time: '07:30 PM', className: 'Core & Athletic Agility', trainer: '[Coach 03]', zone: 'Turf Zone', level: 'All Levels' },
        ],
      },
      {
        day: 'Friday',
        shortDay: 'FRI',
        slots: [
          { id: 'f1', time: '06:00 AM', className: 'Heavy Compound Club', trainer: 'Gary', zone: 'Rack Bay', level: 'Intermediate' },
          { id: 'f2', time: '06:30 PM', className: 'Friday Night Throwdown (WOD)', trainer: '[Coach 03]', zone: 'Functional Rig', level: 'All Levels' },
          { id: 'f3', time: '08:00 PM', className: 'Stretch & Breathwork', trainer: '[Coach 04]', zone: 'Studio Floor', level: 'All Levels' },
        ],
      },
      {
        day: 'Saturday',
        shortDay: 'SAT',
        slots: [
          { id: 'sa1', time: '07:00 AM', className: 'Team Partner Conditioning', trainer: 'All Coaches', zone: 'Full Floor', level: 'All Levels' },
          { id: 'sa2', time: '09:00 AM', className: 'Posing, Hypertrophy & Nutrition Q&A', trainer: 'Gary', zone: 'Studio Floor', level: 'All Levels' },
          { id: 'sa3', time: '06:00 PM', className: 'Open Barbell & PR Session', trainer: '[Coach 02]', zone: 'Rack Bay', level: 'All Levels' },
        ],
      },
      {
        day: 'Sunday',
        shortDay: 'SUN',
        slots: [
          { id: 'su1', time: '07:30 AM', className: 'Sunday Mobility & Yoga Reset', trainer: '[Coach 04]', zone: 'Studio Floor', level: 'All Levels' },
          { id: 'su2', time: '09:00 AM', className: 'Open Recovery & Zone 2 Cardio', trainer: 'Floor Staff', zone: 'Cardio Deck', level: 'All Levels' },
        ],
      },
    ] as DaySchedule[],
  },

  facilities: [
    {
      id: 'calibrated-racks',
      number: '01',
      title: 'COMPETITION RACKS & IRON',
      description: 'Multiple power racks, deadlift platforms, and calibrated plates with zero wait-time bottlenecks.',
      iconName: 'Dumbbell',
    },
    {
      id: 'climate-control',
      number: '02',
      title: 'CLIMATE-CONTROLLED ARENA',
      description: 'High-capacity air conditioning and fresh-air circulation tuned for peak high-output training.',
      iconName: 'Wind',
    },
    {
      id: 'smart-access',
      number: '03',
      title: 'BIOMETRIC SMART ACCESS',
      description: 'Instant, contactless check-in and secure day lockers so you walk in and lift without friction.',
      iconName: 'ShieldCheck',
    },
    {
      id: 'extended-hours',
      number: '04',
      title: 'EXTENDED FLOOR HOURS',
      description: 'Open 5:30 AM to 10:30 PM Mon–Sat and 7:00 AM to 12:00 PM Sundays for every schedule.',
      iconName: 'Clock',
    },
    {
      id: 'turf-conditioning',
      number: '05',
      title: 'TURF & CONDITIONING LANE',
      description: 'Dedicated sled lane, battle ropes, plyo boxes, and metabolic ergometers.',
      iconName: 'Zap',
    },
    {
      id: 'parking',
      number: '06',
      title: 'DEDICATED PARKING',
      description: 'Hassle-free two-wheeler and four-wheeler parking right outside the studio entrance.',
      iconName: 'Car',
    },
  ] as FacilityItem[],

  faq: [
    {
      id: 'faq-1',
      question: 'Do I need prior gym experience to join Gary Fitness?',
      answer:
        'Not at all. Every new member receives an onboarding movement screen and a structured starter plan so you learn proper technique safely from day one.',
    },
    {
      id: 'faq-2',
      question: 'Can I book a trial workout before purchasing a membership?',
      answer:
        'Yes. Click "Claim Free Trial" or "Join Now" to book a complimentary trial session and tour the floor with a coach.',
    },
    {
      id: 'faq-3',
      question: 'What are the gym operating timings?',
      answer:
        'We are open Monday to Saturday from 5:30 AM to 10:30 PM, and Sundays from 7:00 AM to 12:00 PM.',
    },
    {
      id: 'faq-4',
      question: 'Is diet and nutrition guidance included?',
      answer:
        'Every member can generate a personalized workout & diet blueprint using our built-in AI Plan tool, and Half-Yearly / Yearly / PT members receive ongoing coach-led nutrition adjustments.',
    },
    {
      id: 'faq-5',
      question: 'Can I freeze or pause my membership if I travel?',
      answer:
        'Yes, Half-Yearly plans include up to 15 days of freeze time and Yearly plans include up to 30 days with prior notice.',
    },
    {
      id: 'faq-6',
      question: 'How does Personal Training work?',
      answer:
        'Personal Training pairs you 1-on-1 with a dedicated coach for custom programming, live form cues, and weekly accountability check-ins.',
    },
  ] as FaqItem[],

  contact: {
    sectionNumber: '08',
    eyebrow: 'VISIT OR MESSAGE US',
    headline: 'STEP ONTO THE FLOOR.',
    address: '[CITY, ADDRESS]',
    addressLine2: '[LANDMARK / BUILDING, CITY, PINCODE]',
    phone: '[NUMBER]',
    whatsappNumber: '[NUMBER]', // Replace with digits only e.g. 919876543210 for wa.me link
    whatsappHref: 'https://wa.me/[NUMBER]?text=Hi%20Gary%20Fitness!%20I%20would%20like%20to%20book%20a%20trial%20session.',
    email: '[EMAIL]',
    timings: {
      weekdays: 'Mon – Sat: 5:30 AM – 10:30 PM',
      sunday: 'Sun: 7:00 AM – 12:00 PM',
    },
    socials: {
      instagram: '[INSTAGRAM_HANDLE]',
      youtube: '[YOUTUBE_HANDLE]',
      facebook: '[FACEBOOK_HANDLE]',
    },
    mapsEmbedQuery: 'Gary+Fitness+[CITY]',
    mapsDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=Gary+Fitness+[CITY]',
  },

  footer: {
    wordmark: 'GARY FITNESS',
    blurb:
      'Built Different. Train With Gary. A performance-first strength and conditioning club engineered for measurable results.',
    copyright: `© ${new Date().getFullYear()} GARY FITNESS. ALL RIGHTS RESERVED.`,
  },

  seo: {
    title: 'GARY FITNESS | Built Different. Train With Gary.',
    description:
      'GARY FITNESS — Premium strength training, CrossFit & functional conditioning, personal training, and precision nutrition in [CITY]. Book your free trial session today.',
    themeColor: '#0A0A0A',
    accentColor: '#C6FF00',
    ogImage: '/og-image.svg',
    url: 'https://garyfitness.com',
  },
} as const;
