import mongoose from 'mongoose';
import { env } from '../config/environment.js';
import { KnowledgeDocument } from '../models/KnowledgeDocument.js';
import { logger } from '../utils/logger.js';

const KNOWLEDGE_SEEDS = [
  {
    title: 'Gary Fitness Official Identity & Brand',
    category: 'general',
    content:
      'GARY FITNESS is a performance athletic club built for lifters, athletes, and anyone serious about measurable strength and conditioning. Tagline: "Built Different. Train With Gary."',
    sourceUrl: 'Gary Fitness Brand Profile',
    verificationStatus: 'verified',
  },
  {
    title: 'Official Operating Hours',
    category: 'hours',
    content:
      'Monday through Saturday: 5:30 AM to 10:30 PM continuously. Sunday: 7:00 AM to 12:00 PM (Mobility & Open Recovery).',
    sourceUrl: 'Gary Fitness Club Schedule',
    verificationStatus: 'verified',
  },
  {
    title: 'Free Single Session Trial Offer',
    category: 'free_session',
    content:
      'First session is complimentary. Includes training floor tour, guided trial workout, movement assessment, and 1-on-1 coach consultation. Applying online generates an instant booking reference.',
    sourceUrl: 'Gary Fitness Trial Policy',
    verificationStatus: 'verified',
  },
  {
    title: 'What to Bring on Day 1',
    category: 'free_session',
    content:
      'Visitors must bring: (1) Clean change of athletic sports shoes (mandatory for platform and turf hygiene), (2) Personal workout towel, (3) Digital pass reference ID.',
    sourceUrl: 'Gary Fitness Floor Protocol',
    verificationStatus: 'verified',
  },
  {
    title: '01. Strength Training',
    category: 'services',
    content:
      'Progressive overload built on squats, deadlifts, presses, and precision isolation work for dense muscle and raw strength.',
    sourceUrl: 'Gary Fitness Programs',
    verificationStatus: 'verified',
  },
  {
    title: '02. Cardio Conditioning',
    category: 'services',
    content:
      'Threshold intervals, assault bikes, rowers, and incline treadmills engineered to expand VO2 max and work capacity.',
    sourceUrl: 'Gary Fitness Programs',
    verificationStatus: 'verified',
  },
  {
    title: '03. CrossFit & Functional',
    category: 'services',
    content:
      'Sled pushes, kettlebell complexes, rigs, and multi-planar metabolic circuits that build real-world athletic power.',
    sourceUrl: 'Gary Fitness Programs',
    verificationStatus: 'verified',
  },
  {
    title: '04. Personal Training',
    category: 'services',
    content:
      'Dedicated 1-on-1 coach accountability, custom periodization, weekly check-ins, and biomechanical cues tailored to your goals.',
    sourceUrl: 'Gary Fitness Programs',
    verificationStatus: 'verified',
  },
  {
    title: '05. Weight Loss',
    category: 'services',
    content:
      'High-expenditure resistance circuits paired with sustainable calorie targets to strip fat while preserving lean muscle.',
    sourceUrl: 'Gary Fitness Programs',
    verificationStatus: 'verified',
  },
  {
    title: '06. Muscle Gain',
    category: 'services',
    content:
      'High-volume hypertrophy splits, mechanical tension tracking, and surplus nutrition guidance for measurable lean mass.',
    sourceUrl: 'Gary Fitness Programs',
    verificationStatus: 'verified',
  },
  {
    title: '07. Yoga & Mobility',
    category: 'services',
    content:
      'End-range joint strength, thoracic mobility, breathwork, and active decompression so heavy lifting stays pain-free.',
    sourceUrl: 'Gary Fitness Programs',
    verificationStatus: 'verified',
  },
  {
    title: '08. Diet & Nutrition',
    category: 'services',
    content:
      'Practical macro blueprints, regional meal options, and supplement clarity built around your schedule and preferences.',
    sourceUrl: 'Gary Fitness Programs',
    verificationStatus: 'verified',
  },
  {
    title: 'Club Infrastructure & Amenities',
    category: 'amenities',
    content:
      'Competition racks and calibrated plates, climate-controlled training arena, biometric smart access, extended hours, dedicated turf and conditioning lane, and dedicated parking.',
    sourceUrl: 'Gary Fitness Facilities',
    verificationStatus: 'verified',
  },
  {
    title: 'Membership Plans & Personal Training Add-On',
    category: 'pricing',
    content:
      'Membership plans include Monthly (₹2,500), Quarterly (₹6,500), Half-Yearly (₹11,500), and Yearly (₹18,000), plus an optional 1-on-1 Personal Training Add-On (+ ₹6,000 / month).',
    sourceUrl: 'Gary Fitness Membership Tiers',
    verificationStatus: 'verified',
  },
];

async function seed() {
  await mongoose.connect(env.mongoUri);
  logger.info('Connected to MongoDB for knowledge seeding...');

  await KnowledgeDocument.deleteMany({});
  const inserted = await KnowledgeDocument.insertMany(KNOWLEDGE_SEEDS);

  logger.info(`Successfully seeded ${inserted.length} knowledge documents into MongoDB.`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  logger.error('Failed to seed knowledge:', err);
  process.exit(1);
});
