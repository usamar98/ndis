import {
  BadgeCheck,
  Bed,
  BookOpen,
  CalendarDays,
  Car,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FileText,
  Handshake,
  HeartHandshake,
  HeartPulse,
  Home,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';

export const company = {
  name: 'Your NDIS Provider',
  phone: '1800 000 000',
  phoneHref: 'tel:1800000000',
  email: 'hello@yourndisprovider.com.au',
  serviceAreas: 'Service areas placeholder: metro, regional, and remote Australian communities',
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const trustBadges = [
  { label: 'NDIS Participant Focused', icon: BadgeCheck },
  { label: 'Support Coordination Friendly', icon: Handshake },
  { label: 'Personalised Care Plans', icon: ClipboardCheck },
  { label: 'Australia-Wide Quality Standards', icon: ShieldCheck },
];

export const services = [
  {
    title: 'Personal Care & Daily Living',
    description:
      'Respectful support with personal routines, grooming, meals, medication prompts, and daily confidence at home.',
    icon: HeartPulse,
    className: 'lg:col-span-5',
  },
  {
    title: 'Community Participation',
    description:
      'Practical help to attend appointments, join social activities, build friendships, and stay connected locally.',
    icon: Users,
    className: 'lg:col-span-4',
  },
  {
    title: 'Supported Independent Living',
    description:
      'Reliable household support for participants who need structured assistance in shared or individual living settings.',
    icon: Home,
    className: 'lg:col-span-3',
  },
  {
    title: 'Respite / Short-Term Accommodation',
    description:
      'Flexible short stays and planned breaks that support participants, families, and carers with calm continuity.',
    icon: Bed,
    className: 'lg:col-span-4',
  },
  {
    title: 'Support Coordination',
    description:
      'Friendly guidance to understand your plan, connect with providers, and keep supports organised around your goals.',
    icon: ClipboardCheck,
    className: 'lg:col-span-4',
  },
  {
    title: 'Domestic Assistance',
    description:
      'Help with cleaning, laundry, meal preparation, light household tasks, and safer daily routines.',
    icon: Sparkles,
    className: 'lg:col-span-4',
  },
  {
    title: 'Transport Assistance',
    description:
      'Support to travel to appointments, community activities, education, work, and everyday errands.',
    icon: Car,
    className: 'lg:col-span-3',
  },
  {
    title: 'Life Skills Development',
    description:
      'Goal-focused coaching for budgeting, cooking, communication, travel confidence, and independent living skills.',
    icon: BookOpen,
    className: 'lg:col-span-5',
  },
  {
    title: 'Plan Management Support',
    description:
      'Clear communication with plan managers, service bookings, invoices, and support records when needed.',
    icon: Wallet,
    className: 'lg:col-span-4',
  },
];

export const whyChoose = [
  { title: 'Person-centred support', description: 'Services are shaped around the participant, not around a roster.', icon: HeartHandshake },
  { title: 'Experienced support workers', description: 'Trained, screened workers matched to your goals, preferences, and routines.', icon: UserCheck },
  { title: 'Flexible schedules', description: 'Weekday, evening, weekend, and short-notice support options can be represented here.', icon: CalendarDays },
  { title: 'Clear communication', description: 'Families, coordinators, and plan managers can stay aligned with simple updates.', icon: MessageCircle },
  { title: 'Culturally respectful care', description: 'Support that respects language, identity, routines, faith, and family context.', icon: ShieldCheck },
  { title: 'Fast response for new participants', description: 'A calm intake process helps new participants move from enquiry to support faster.', icon: Clock3 },
  { title: 'Support for families and coordinators', description: 'Collaborative planning keeps everyone informed without adding complexity.', icon: Users },
];

export const journeySteps = [
  {
    title: 'Tell us your needs',
    description: 'Share your goals, current supports, preferred times, and what would make daily life easier.',
  },
  {
    title: 'We create a support plan',
    description: 'Your personalised plan turns goals into practical support, routines, communication, and safeguards.',
  },
  {
    title: 'Match you with the right support worker',
    description: 'We consider experience, location, availability, communication style, and personal preferences.',
  },
  {
    title: 'Start receiving support',
    description: 'Your support begins with clear check-ins, flexible adjustments, and consistent communication.',
  },
];

export const participantTypes = [
  {
    title: 'NDIS Participants',
    description: 'Support to build independence, keep routines steady, and participate more confidently.',
    icon: HeartPulse,
  },
  {
    title: 'Families & Carers',
    description: 'Reliable communication, respectful respite options, and support that fits family life.',
    icon: HeartHandshake,
  },
  {
    title: 'Support Coordinators',
    description: 'Responsive provider communication, intake clarity, and service updates that are easy to track.',
    icon: ClipboardCheck,
  },
  {
    title: 'Plan Managers',
    description: 'Simple service details, invoice-ready information, and clear records for participant plans.',
    icon: FileText,
  },
];

export const dashboardItems = [
  { label: 'Support schedule', value: 'Mon, Wed, Fri at 9:30 am', icon: CalendarDays },
  { label: 'Worker assigned', value: 'Matched support worker placeholder', icon: UserCheck },
  { label: 'Progress notes', value: '3 notes ready for family review', icon: FileText },
  { label: 'Service hours used', value: '18 of 32 hours this month', icon: Clock3 },
  { label: 'Upcoming visits', value: '2 visits confirmed this week', icon: CheckCircle2 },
];

export const testimonials = [
  {
    quote:
      'The communication felt calm and practical. Our family knew what was happening each week, and the support worker respected our routines.',
    author: 'S.M.',
    role: 'Family member, generic testimonial',
  },
  {
    quote:
      'I felt listened to during the planning call. The support was built around what I wanted to practise, not just a list of tasks.',
    author: 'A.R.',
    role: 'Participant, generic testimonial',
  },
  {
    quote:
      'The intake process was clear, responsive, and easy to coordinate with the participant and their plan manager.',
    author: 'K.L.',
    role: 'Support coordinator, generic testimonial',
  },
];

export const faqs = [
  {
    question: 'Do you support self-managed and plan-managed participants?',
    answer:
      'Yes. This template is written for self-managed and plan-managed participants. Replace this text with your exact service and billing details.',
  },
  {
    question: 'How fast can support start?',
    answer:
      'Support timelines depend on location, worker availability, required checks, and participant needs. The page can be edited to show your real intake timeframe.',
  },
  {
    question: 'Can families and coordinators contact you?',
    answer:
      'Yes. The contact flow is designed for participants, families, carers, support coordinators, and plan managers to make an enquiry.',
  },
  {
    question: 'Do you provide SIL or respite support?',
    answer:
      'The service sections include Supported Independent Living and respite / short-term accommodation. Update the wording to match your current services and locations.',
  },
  {
    question: 'Can support plans be customised?',
    answer:
      'Yes. The copy is structured around personalised support plans that can reflect goals, routines, communication preferences, culture, and family context.',
  },
];

export const contactDetails = [
  { label: 'Phone placeholder', value: company.phone, icon: Phone },
  { label: 'Email placeholder', value: company.email, icon: Mail },
  { label: 'Service areas placeholder', value: company.serviceAreas, icon: Home },
];
