import {
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  ChartNoAxesCombined,
  Compass,
  Gem,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Landmark,
  MessageCircle,
  MoonStar,
  Orbit,
  ScrollText,
  Sparkles,
  Star,
  SunMoon,
  UsersRound
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const astrologer = {
  name: "Acharya Devansh Rao",
  title: "Vedic Astrologer, Mentor and Spiritual Guide",
  experience: "15+ years",
  bio: "Acharya Devansh blends classical Vedic astrology, practical counseling and modern learning methods to help people make clearer decisions about career, relationships, business and personal growth. His consultations are known for being specific, compassionate and action-oriented.",
  qualifications: ["Jyotish Acharya", "Vastu Consultant", "Numerology Practitioner", "Certified Spiritual Coach"],
  expertise: ["Vedic astrology", "Kundli matching", "Career timing", "Business muhurta", "Numerology", "Vastu"]
};

export const navItems = ["Home", "About", "Services", "Courses", "Testimonials", "Blog", "FAQs", "Contact"];

export const stats = [
  ["15+", "Years Experience"],
  ["10,000+", "Happy Clients"],
  ["3,000+", "Students"],
  ["50+", "Workshops"],
  ["4.9", "Average Rating"]
];

export const credentials = [
  ["15+ Years", "Professional practice across India and international clients."],
  ["10,000+", "Consultations delivered with privacy and practical remedies."],
  ["Certified", "Formal training in Jyotish, Vastu and spiritual counseling."],
  ["Global", "Trusted by clients from 22 countries through online sessions."]
];

export const services: ReadonlyArray<readonly [string, string, LucideIcon]> = [
  ["Birth Chart Analysis", "A complete reading of personality, timing, strengths and remedies.", ScrollText],
  ["Career Guidance", "Identify suitable fields, job changes, promotions and favorable periods.", BriefcaseBusiness],
  ["Marriage Compatibility", "Detailed Kundli matching with emotional and family compatibility.", HeartHandshake],
  ["Love & Relationship", "Clarity on relationship patterns, timing and healing conversations.", HandHeart],
  ["Business Astrology", "Partnership, launch timing and growth guidance for entrepreneurs.", ChartNoAxesCombined],
  ["Financial Astrology", "Understand earning patterns, investment timing and wealth blocks.", Landmark],
  ["Gemstone Recommendation", "Personalized gemstone guidance based on chart strength.", Gem],
  ["Numerology", "Name, date and vibration analysis for personal and business alignment.", Sparkles],
  ["Vastu Consultation", "Energetic balancing for homes, offices and commercial spaces.", Compass],
  ["Horoscope Reading", "Focused predictions for the year ahead with practical next steps.", MoonStar]
];

export const courses = [
  {
    name: "Beginner Astrology",
    duration: "8 weeks",
    level: "Beginner",
    price: "$149",
    rating: "4.9",
    students: "1,240",
    badge: "Popular",
    topics: ["Planets", "Houses", "Signs", "Dashas"],
    featured: true
  },
  {
    name: "Advanced Vedic Astrology",
    duration: "14 weeks",
    level: "Advanced",
    price: "$349",
    rating: "5.0",
    students: "680",
    badge: "Best Seller",
    topics: ["Divisional charts", "Yogas", "Transit timing", "Remedies"]
  },
  {
    name: "Horoscope Interpretation",
    duration: "6 weeks",
    level: "Intermediate",
    price: "$199",
    rating: "4.8",
    students: "930",
    badge: "Featured",
    topics: ["Chart synthesis", "Prediction", "Case studies"]
  },
  {
    name: "Numerology Masterclass",
    duration: "5 weeks",
    level: "All levels",
    price: "$129",
    rating: "4.8",
    students: "740",
    topics: ["Life path", "Name correction", "Business names"]
  },
  {
    name: "KP Astrology",
    duration: "10 weeks",
    level: "Professional",
    price: "$299",
    rating: "4.9",
    students: "410",
    topics: ["Sub lords", "Ruling planets", "Event timing"]
  },
  {
    name: "Tarot Reading",
    duration: "4 weeks",
    level: "Beginner",
    price: "$99",
    rating: "4.7",
    students: "520",
    topics: ["Major arcana", "Spreads", "Ethical readings"]
  }
];

export const features: ReadonlyArray<readonly [string, string, LucideIcon]> = [
  ["Personalized Guidance", "Every session is tailored to your chart, questions and life context.", BadgeCheck],
  ["Authentic Knowledge", "Learn from classical Vedic principles explained in simple language.", BookOpen],
  ["Experienced Mentor", "Practice with chart examples, live feedback and structured mentorship.", GraduationCap],
  ["Lifetime Support", "Students receive community access, resources and periodic Q&A support.", UsersRound],
  ["Practical Learning", "Courses focus on interpretation skills, not memorization alone.", SunMoon],
  ["Live Sessions", "Interactive classes with recordings, assignments and doubt clearing.", CalendarCheck]
];

export const testimonials = [
  ["Priya Sharma", "India", "The consultation gave me clear direction for a career move I had delayed for months.", "5"],
  ["Michael Chen", "Singapore", "The advanced course is structured beautifully. Complex concepts finally made sense.", "5"],
  ["Anika Patel", "USA", "Warm, precise and practical. I left with remedies I could actually follow.", "5"],
  ["Rohan Mehta", "UAE", "The marriage compatibility session helped our families talk with more confidence.", "4.9"]
];

export const timeline = [
  "Book Consultation",
  "Understand Your Horoscope",
  "Choose Your Course",
  "Start Learning",
  "Transform Your Life"
];

export const posts = [
  ["What is Vedic Astrology?", "Foundations", "6 min read", "Jul 12, 2026"],
  ["How Birth Charts Work", "Horoscope", "8 min read", "Jul 18, 2026"],
  ["Importance of Kundli Matching", "Relationships", "5 min read", "Jul 24, 2026"],
  ["Career Predictions Through Astrology", "Career", "7 min read", "Aug 2, 2026"]
];

export const faqs = [
  ["What information is required before consultation?", "Your date, exact time and place of birth are ideal. If birth time is uncertain, a rectification session can help."],
  ["How long is a consultation?", "Most personal consultations are 45 to 60 minutes. Detailed business or compatibility sessions may take longer."],
  ["Are online consultations available?", "Yes. Sessions are available through video call, phone and WhatsApp for international clients."],
  ["How do I enroll in a course?", "Choose a course, submit the enrollment form and the team will share payment and onboarding details."],
  ["Will I receive a certificate?", "Yes. Certificate courses include assignments, practice charts and a completion certificate."]
];

export const contact = {
  phone: "+1 (555) 019-4521",
  email: "hello@devanshastro.com",
  address: "Serene Jyotish Studio, 42 Lotus Avenue, New Delhi, India",
  whatsapp: "https://wa.me/15550194521"
};

export const socialLinks = ["Instagram", "YouTube", "Facebook", "LinkedIn"];

export const iconSet = { Orbit, MessageCircle, Star, Building2 };
