export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Trainers", href: "#trainers" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const HERO_STATS = [
  { value: 500, suffix: "+", label: "Happy Members" },
  { value: 50, suffix: "+", label: "Expert Trainers" },
];

export const FACILITIES = [
  {
    id: "personal-trainer",
    title: "Personal Trainer",
    description:
      "Work one-on-one with certified coaches who tailor every session to your biomechanics and goals.",
    icon: "UserCheck",
  },
  {
    id: "nutrition-plan",
    title: "Nutrition Plan",
    description:
      "Science-backed meal blueprints and macro tracking crafted to fuel performance and recovery.",
    icon: "Apple",
  },
  {
    id: "custom-equipment",
    title: "Custom Equipment",
    description:
      "Precision-calibrated strength machines, free weights, and smart cardio consoles built for results.",
    icon: "Dumbbell",
  },
  {
    id: "stream-facility",
    title: "Stream Facility",
    description:
      "Luxury steam rooms, rainfall showers, and recovery lounges to refresh after intense training.",
    icon: "Droplets",
  },
  {
    id: "personal-locker",
    title: "Personal Locker",
    description:
      "Smart keyless lockers with in-locker USB charging, fresh towels, and 24/7 security.",
    icon: "Lock",
  },
  {
    id: "fitness-community",
    title: "Fitness Community",
    description:
      "An uplifting tribe of athletes, weekend challenges, and group events that keep you accountable.",
    icon: "Users",
  },
];

export const SERVICES = [
  {
    id: "personal-training",
    title: "Personal Training",
    shortDesc: "1-on-1 bespoke coaching tailored to your body, schedule, and performance targets.",
    fullDesc:
      "Experience dedicated one-on-one coaching with our elite certified trainers. Every program starts with a movement screen and body composition baseline, followed by periodized training blocks and weekly check-ins.",
    duration: "60 min / session",
    intensity: "Customized",
    image: "/images/service-personal.jpg",
    cardBg: "bg-gradient-to-b from-[#E5F6AD] to-[#D4EE82]",
    accentDot: "bg-[#84CC16]",
    benefits: [
      "Custom weekly workout programming",
      "Real-time form & posture correction",
      "Bi-weekly progress & body composition tracking",
    ],
  },
  {
    id: "group-classes",
    title: "Group Classes",
    shortDesc: "High-energy studio sessions from HIIT and functional circuits to mindful yoga flows.",
    fullDesc:
      "Train alongside motivated members in boutique-style studios. Choose from 45+ weekly classes including HIIT Burn, Athletic Conditioning, Mobility Flow, and Power Vinyasa.",
    duration: "45 - 60 min",
    intensity: "Moderate to High",
    image: "/images/service-group.jpg",
    cardBg: "bg-gradient-to-b from-[#E2C9FF] to-[#CFA8FF]",
    accentDot: "bg-[#7028F5]",
    benefits: [
      "Small-group cap for personal attention",
      "Curated lighting & immersive soundscapes",
      "All fitness levels welcome with regressions",
    ],
  },
  {
    id: "strength-training",
    title: "Strength Training",
    shortDesc: "Progressive overload, Olympic lifting platforms, and hypertrophy-focused programming.",
    fullDesc:
      "Build lean muscle, bone density, and raw athletic power in our competition-grade strength zone equipped with calibrated plates, squat racks, and velocity trackers.",
    duration: "60 - 75 min",
    intensity: "High",
    image: "/images/service-strength.jpg",
    cardBg: "bg-gradient-to-b from-[#C7E4F6] to-[#B0D7F0]",
    accentDot: "bg-[#0EA5E9]",
    benefits: [
      "Competition-grade racks & calibrated weights",
      "Compound lift mastery & injury prevention",
      "Structured 8-week strength cycles",
    ],
  },
  {
    id: "cardio-programs",
    title: "Cardio Programs",
    shortDesc: "Heart-rate zone conditioning, sprint intervals, and endurance coaching for peak stamina.",
    fullDesc:
      "Boost VO2 max and metabolic conditioning using curved treadmills, Concept2 ergs, and Assault bikes with live heart-rate zone telemetry.",
    duration: "45 min",
    intensity: "High",
    image: "/images/service-cardio.jpg",
    cardBg: "bg-gradient-to-b from-[#FBCAD5] to-[#F7B2C2]",
    accentDot: "bg-[#F43F5E]",
    benefits: [
      "Live heart-rate zone feedback",
      "Low-impact & high-output conditioning options",
      "Endurance benchmarking every 4 weeks",
    ],
  },
  {
    id: "nutrition-coaching",
    title: "Nutrition Coaching",
    shortDesc: "Sustainable meal strategies, macro guidance, and habit coaching without crash diets.",
    fullDesc:
      "Partner with our sports nutritionists to build eating habits you actually enjoy. Whether your goal is fat loss, muscle gain, or marathon fueling, we create a practical plan.",
    duration: "Ongoing Support",
    intensity: "Lifestyle",
    image: "/images/service-nutrition.jpg",
    cardBg: "bg-gradient-to-b from-[#FDE6A8] to-[#FCD67B]",
    accentDot: "bg-[#F59E0B]",
    benefits: [
      "Personalized calorie & macro targets",
      "Easy prep recipes & grocery guides",
      "Weekly coach accountability check-ins",
    ],
  },
  {
    id: "fitness-assessment",
    title: "Fitness Assessment",
    shortDesc: "3D body composition, mobility screening, and metabolic testing to map your starting line.",
    fullDesc:
      "Stop guessing and start measuring. Our comprehensive 45-minute diagnostic evaluates posture, joint mobility, cardiovascular baseline, and lean-to-fat ratio.",
    duration: "45 min",
    intensity: "Diagnostic",
    image: "/images/service-assessment.jpg",
    cardBg: "bg-gradient-to-b from-[#C8F5E3] to-[#A8EBD0]",
    accentDot: "bg-[#A855F7]",
    benefits: [
      "Full InBody & posture scan report",
      "Joint mobility & symmetry scorecard",
      "90-day personalized roadmap included",
    ],
  },
];

export const CLUB_HIGHLIGHTS = [
  {
    title: "Olympic-Grade Equipment",
    detail: "Over 120+ biomechanically tuned stations & free-weight racks.",
  },
  {
    title: "Certified Master Coaches",
    detail: "50+ accredited specialists in strength, yoga, and sports rehab.",
  },
  {
    title: "Recovery & Wellness Suite",
    detail: "Steam rooms, cold-plunge access, and mobility zones included.",
  },
];

export const MEMBERSHIP_PLANS = [
  {
    name: "Essential",
    price: "$59",
    period: "/month",
    features: ["Full Gym Floor Access", "Locker & Shower Suite", "1 Monthly Fitness Scan"],
  },
  {
    name: "Pro Club",
    price: "$99",
    period: "/month",
    popular: true,
    features: [
      "Unlimited Group Classes",
      "Steam & Recovery Lounge",
      "2 Personal Training Sessions",
      "Custom Nutrition Blueprint",
    ],
  },
  {
    name: "Elite 1-on-1",
    price: "$189",
    period: "/month",
    features: [
      "Weekly 1-on-1 Coaching",
      "Dedicated Private Locker",
      "Priority Class Booking",
      "Bi-Weekly Nutrition Reviews",
    ],
  },
];

export const TRAINERS = [
  {
    id: "david-wilson",
    name: "David Wilson",
    role: "Fitness Coach",
    experience: "9+ Years Exp.",
    specialty: "Functional Movement & Athletic Conditioning",
    bio: "Former collegiate track athlete helping busy professionals build resilient strength and daily energy.",
    image: "/images/trainer-david.jpg",
    socials: {
      instagram: "https://instagram.com",
      twitter: "https://x.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "sarah-johnson",
    name: "Sarah Johnson",
    role: "Yoga Trainer",
    experience: "7+ Years Exp.",
    specialty: "Power Vinyasa, Breathwork & Mobility",
    bio: "RYT-500 certified instructor blending dynamic flow with deep joint restoration and mindfulness.",
    image: "/images/trainer-sarah.jpg",
    socials: {
      instagram: "https://instagram.com",
      twitter: "https://x.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "mike-anderson",
    name: "Mike Anderson",
    role: "Strength Trainer",
    experience: "11+ Years Exp.",
    specialty: "Powerlifting, Hypertrophy & Biomechanics",
    bio: "CSCS-certified strength specialist focused on safe progressive overload and measurable PRs.",
    image: "/images/trainer-mike.jpg",
    socials: {
      instagram: "https://instagram.com",
      twitter: "https://x.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "daniel-brooks",
    name: "Daniel Brooks",
    role: "Cardio Trainer",
    experience: "6+ Years Exp.",
    specialty: "HIIT, Endurance & Metabolic Conditioning",
    bio: "Marathoner and HIIT coach who turns intimidating cardio sessions into energizing breakthroughs.",
    image: "/images/trainer-emily.jpg",
    socials: {
      instagram: "https://instagram.com",
      twitter: "https://x.com",
      linkedin: "https://linkedin.com",
    },
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Celia Almeda",
    role: "Product Designer",
    rating: 5,
    quote:
      "Joining FitBegin has been the best decision for my health. The trainers are incredibly supportive, and the group classes keep me motivated every single day!",
    avatar: "/images/member-1.jpg",
    cardBg: "bg-gradient-to-b from-[#FFC5D3] to-[#FFE7ED]",
  },
  {
    id: 2,
    name: "Caleb Hart",
    role: "Fitness Enthusiast",
    rating: 5,
    quote:
      "The strength and conditioning program here took my performance to the next level. I've gained lean muscle, endurance, and confidence I never thought possible.",
    avatar: "/images/member-2.jpg",
    cardBg: "bg-gradient-to-b from-[#FFE1A8] to-[#FFF5DF]",
  },
  {
    id: 3,
    name: "Harper Quinn",
    role: "Marathon Runner",
    rating: 5,
    quote:
      "I love how clean, modern, and welcoming the facility is. The yoga and cardio classes are balanced for my routine — fun, energizing, and beginner-friendly!",
    avatar: "/images/member-3.jpg",
    cardBg: "bg-gradient-to-b from-[#B3F0D1] to-[#E2FAEE]",
  },
  {
    id: 4,
    name: "Marcus Vance",
    role: "Software Engineer",
    rating: 5,
    quote:
      "Between the nutrition coaching and 1-on-1 sessions with Mike, I dropped 14 lbs in 10 weeks while hitting personal bests on every lift.",
    avatar: "/images/member-4.jpg",
    cardBg: "bg-gradient-to-b from-[#DFC9FF] to-[#F3EAFF]",
  },
  {
    id: 5,
    name: "Elena Rostova",
    role: "Architect",
    rating: 5,
    quote:
      "The steam suite and smart lockers make morning workouts before the office effortless. FitBegin truly feels like an international luxury club.",
    avatar: "/images/member-5.jpg",
    cardBg: "bg-gradient-to-b from-[#BDE4FF] to-[#E6F4FF]",
  },
];

export const BLOG_POSTS = [
  {
    id: "effective-workout-tips-beginners",
    category: "Effective Workout Tips for Beginners",
    shortCategory: "Workout Tips",
    date: "Dec 18, 2026",
    readTime: "5 min read",
    title: "Effective Workout Tips for Beginners: Build Momentum Without Burnout",
    excerpt:
      "Starting a fitness routine doesn't require two-hour gym marathons. Learn how 3 structured sessions a week build lasting strength and confidence.",
    image: "/images/club-4.webp",
    featured: true,
    content: [
      "The biggest mistake beginners make is trying to do too much, too soon. Sustainable fitness is built on consistency, not exhaustion.",
      "Start with three 40-minute full-body sessions per week focusing on fundamental movement patterns: squat, hinge, push, pull, and carry.",
      "Track your weights and reps in a simple log. Seeing small weekly improvements—even one extra rep—creates powerful psychological momentum.",
    ],
  },
  {
    id: "healthy-diet-plan-fitness-goals",
    category: "Healthy Diet Plan for Fitness Goals",
    shortCategory: "Nutrition",
    date: "Dec 14, 2026",
    readTime: "6 min read",
    title: "Healthy Diet Plan for Fitness Goals: Fueling Muscle & Energy",
    excerpt:
      "Discover how to balance protein, complex carbs, and healthy fats around your workouts without giving up the foods you love.",
    image: "/images/service-nutrition.jpg",
    content: [
      "Nutrition accounts for over half of your visual and performance results. Aim for 1.6 to 2.0 grams of protein per kilogram of body weight to support muscle repair.",
      "Time your complex carbohydrates—like oats, quinoa, and sweet potatoes—within two hours before and after intense training sessions.",
      "Hydration and micronutrients matter just as much as macros: pair every meal with colorful vegetables and at least 3 liters of water daily.",
    ],
  },
  {
    id: "importance-of-regular-exercise",
    category: "Importance of Regular Exercise",
    shortCategory: "Wellness",
    date: "Dec 10, 2026",
    readTime: "4 min read",
    title: "The Importance of Regular Exercise for Long-Term Mental & Physical Health",
    excerpt:
      "Beyond aesthetics, consistent movement transforms sleep quality, stress resilience, cardiovascular longevity, and daily focus.",
    image: "/images/hero-athlete.jpg",
    content: [
      "Regular resistance and cardiovascular training lowers resting heart rate, improves insulin sensitivity, and strengthens bone mineral density.",
      "Equally important are the neurological benefits: 30 minutes of moderate-to-vigorous movement releases BDNF, boosting mood and cognitive clarity.",
      "Treat your workout appointments like non-negotiable meetings on your calendar—your future self will thank you.",
    ],
  },
  {
    id: "home-workout-techniques",
    category: "Home Workout Techniques",
    shortCategory: "Home Training",
    date: "Dec 06, 2026",
    readTime: "5 min read",
    title: "Home Workout Techniques: High-Impact Results in Minimal Space",
    excerpt:
      "No equipment? No problem. Master tempo control, unilateral movements, and EMOM circuits right from your living room.",
    image: "/images/club-2.webp",
    content: [
      "When training at home without heavy barbells, slow down your eccentric (lowering) phase to 3–4 seconds to maximize muscular tension.",
      "Single-leg exercises like Bulgarian split squats and single-leg glute bridges double the challenge using only your bodyweight.",
      "Use 15-minute EMOM (Every Minute on the Minute) finishers to keep heart rate elevated and workouts time-efficient.",
    ],
  },
  {
    id: "fitness-motivation",
    category: "Fitness Motivation",
    shortCategory: "Mindset",
    date: "Dec 02, 2026",
    readTime: "4 min read",
    title: "Fitness Motivation: How to Stay Consistent When Discipline Fades",
    excerpt:
      "Motivation is fleeting, but environment design and community accountability keep you showing up on low-energy days.",
    image: "/images/club-3.webp",
    content: [
      "Relying on willpower alone is exhausting. Pack your gym bag the night before and book group classes so you have social accountability.",
      "Use the 10-minute rule: commit to just 10 minutes of warm-up. Once you start moving, momentum almost always carries you through the session.",
    ],
  },
  {
    id: "weight-management-tips",
    category: "Weight Management Tips",
    shortCategory: "Weight Control",
    date: "Nov 28, 2026",
    readTime: "5 min read",
    title: "Smart Weight Management Tips for Sustainable Body Recomposition",
    excerpt:
      "Learn why NEAT, sleep hygiene, and resistance training outperform crash dieting for keeping lean results year-round.",
    image: "/images/blog-unique-2.jpg",
    content: [
      "Non-Exercise Activity Thermogenesis (NEAT)—like daily steps and standing breaks—burns more calories over a week than most realize.",
      "Prioritize 7–8 hours of quality sleep; sleep deprivation spikes ghrelin and cravings while blunting recovery.",
    ],
  },
];

export const BLOG_CATEGORIES = [
  "All",
  "Effective Workout Tips for Beginners",
  "Healthy Diet Plan for Fitness Goals",
  "Importance of Regular Exercise",
  "Home Workout Techniques",
  "Fitness Motivation",
  "Weight Management Tips",
];

export const FAQS = [
  {
    q: "Do I need prior gym experience to join FitBegin?",
    a: "Not at all! Every new member receives a complimentary 45-minute Fitness Assessment and guided onboarding session so you feel confident from day one.",
  },
  {
    q: "Are group classes and steam facilities included in membership?",
    a: "Our Pro Club and Elite 1-on-1 plans include unlimited group classes and full access to our steam rooms, rainfall showers, and recovery lounge.",
  },
  {
    q: "Can I pause or switch my membership plan?",
    a: "Yes, memberships are flexible with zero hidden lock-ins. You can upgrade, downgrade, or freeze your plan anytime from the member desk.",
  },
  {
    q: "What are your club opening hours?",
    a: "FitBegin is open Monday–Saturday from 5:30 AM to 10:30 PM, and Sundays from 7:00 AM to 8:00 PM.",
  },
];
