
import { Category } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'students',
    title: 'STUDENTS',
    description: 'Final Year / Freshers',
    plans: [
      {
        id: 'student-starter',
        name: 'Starter Plan',
        price: '₹1,999',
        delivery: '3 days',
        features: [
          'Headline optimized for entry-level roles',
          'About section (potential-focused, not experience-heavy)',
          'Experience section (internships, projects, academics)',
          'Skill & keyword optimization',
          'Mobile view optimization'
        ],
        bestFor: ['Freshers', 'Internship seekers', 'Campus placements'],
        questions: [
          'What roles are you applying for?',
          'Any internships, projects, or certifications?',
          'Which companies or industries are you targeting?'
        ]
      },
      {
        id: 'student-premium',
        name: 'Premium Student Plan',
        price: '₹2,999',
        delivery: '4 days',
        features: [
          'Everything in Starter Plan',
          'Banner concept & text',
          'Featured section setup (projects / certifications)',
          'Career-direction guidance'
        ],
        questions: [
          'What roles are you applying for?',
          'Any internships, projects, or certifications?',
          'Which companies or industries are you targeting?'
        ]
      }
    ]
  },
  {
    id: 'job-seekers',
    title: 'JOB SEEKERS',
    description: 'Corporate Professionals',
    plans: [
      {
        id: 'pro-revamp',
        name: 'Professional Revamp',
        price: '₹4,999',
        delivery: '4–5 days',
        features: [
          'Role-targeted headline (recruiter SEO)',
          'About section written for hiring managers',
          'Experience rewritten with impact & metrics',
          'Featured section setup',
          'Mobile-first optimization'
        ],
        bestFor: ['Job switch', 'Low recruiter callbacks', 'Mid-level professionals'],
        questions: [
          'Current role & years of experience?',
          'Target role and companies?',
          'What’s not working on your LinkedIn right now?'
        ]
      },
      {
        id: 'priority-revamp',
        name: 'Priority Revamp',
        price: '₹6,999',
        delivery: '3 days (priority slot)',
        priority: true,
        features: [
          'Everything in Professional Plan',
          'Banner positioning (industry-aligned)',
          'Profile positioning for next role, not current role',
          'One revision round'
        ],
        questions: [
          'Current role & years of experience?',
          'Target role and companies?',
          'What’s not working on your LinkedIn right now?'
        ]
      }
    ]
  },
  {
    id: 'freelancers',
    title: 'FREELANCERS',
    description: 'Solopreneurs & Creators',
    plans: [
      {
        id: 'client-attraction',
        name: 'Client-Attraction Plan',
        price: '₹5,999',
        delivery: '5 days',
        features: [
          'Service-led headline',
          'About section focused on client problems & outcomes',
          'Experience rewritten as case-style work',
          'Featured section with offers, proof, or samples',
          'CTA setup for inbound DMs'
        ],
        bestFor: ['Freelancers struggling with leads', 'Cold outreach fatigue', 'Service-based creators'],
        questions: [
          'What service do you sell?',
          'Who is your ideal client?',
          'Do you have past work, results, or samples?'
        ]
      },
      {
        id: 'authority-freelancer',
        name: 'Authority Freelancer Plan',
        price: '₹7,999',
        delivery: '4 days',
        features: [
          'Everything in Client-Attraction Plan',
          'Banner copy direction',
          'Niche positioning refinement',
          'DM conversion guidance'
        ],
        questions: [
          'What service do you sell?',
          'Who is your ideal client?',
          'Do you have past work, results, or samples?'
        ]
      }
    ]
  },
  {
    id: 'agencies',
    title: 'AGENCIES',
    description: 'Founders & Client-Facing Leaders',
    plans: [
      {
        id: 'agency-authority',
        name: 'Agency Authority Plan',
        price: '₹8,999',
        delivery: '6 days',
        features: [
          'Authority-driven headline',
          'About section for trust & partnerships',
          'Experience structured as case studies',
          'Featured section with services & proof',
          'Profile alignment with agency brand'
        ],
        bestFor: ['Founders & client-facing leaders', 'High-ticket services', 'Long-term contracts'],
        questions: [
          'What services do you offer?',
          'Who is your ideal client?',
          'What proof or results can we show?'
        ]
      },
      {
        id: 'premium-agency',
        name: 'Premium Agency Plan',
        price: '₹11,999',
        delivery: '5 days',
        features: [
          'Everything in Agency Authority Plan',
          'Banner positioning for agency credibility',
          'Team/brand messaging alignment',
          'Two revision rounds'
        ],
        questions: [
          'What services do you offer?',
          'Who is your ideal client?',
          'What proof or results can we show?'
        ]
      }
    ]
  },
  {
    id: 'founders',
    title: 'FOUNDERS',
    description: 'Brand & Investor Relations',
    plans: [
      {
        id: 'founder-positioning',
        name: 'Founder Positioning Plan',
        price: '₹9,999',
        delivery: '6 days',
        features: [
          'Vision-led headline',
          'Founder story in About section',
          'Leadership-focused experience rewrite',
          'Featured section for brand, press, or product',
          'Investor/partner-friendly positioning'
        ],
        questions: [
          'What are you building?',
          'Who should trust you more after viewing your profile?',
          'What opportunities are you aiming for?'
        ]
      },
      {
        id: 'premium-founder',
        name: 'Premium Founder Brand Plan',
        price: '₹13,999',
        delivery: '5 days',
        features: [
          'Everything in Founder Positioning Plan',
          'Banner copy direction',
          'Thought-leadership positioning',
          'Two revision rounds'
        ],
        questions: [
          'What are you building?',
          'Who should trust you more after viewing your profile?',
          'What opportunities are you aiming for?'
        ]
      }
    ]
  }
];

export const GENERAL_FEATURES = [
  'Banner (concept + copy guidance)',
  'Headline (SEO + positioning)',
  'About Section (human, recruiter-friendly)',
  'Service / Value Section (if applicable)',
  'Featured Section (proof & assets)',
  'Experience Section (impact-based rewrite)'
];

export const STEPS = [
  { title: 'Selection', desc: 'Select your plan based on your goal.' },
  { title: 'Payment', desc: 'Secure payment confirmation.' },
  { title: 'Form', desc: 'Fill out our structured questions.' },
  { title: 'Draft', desc: 'Receive first draft in Google Doc.' },
  { title: 'Feedback', desc: 'Iterate based on your thoughts.' },
  { title: 'Final Handover', desc: 'Final copy delivered.' },
  { title: 'Live Update', desc: 'Update profile with our guidance.' }
];
