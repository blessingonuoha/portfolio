import type { ComponentType, SVGProps } from 'react';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/icons/social-icons';

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

export const SITE = {
    name: 'Blessing Onuoha',
    role: 'Product Engineer',
    email: 'contact@blessingonuoha.dev',
    location: 'Open to Remote',
    tagline: 'I build fast, accessible products for the web.',
    calendly: 'https://calendly.com/blessing_devhub/one-on-one-meeting',
    resume: '/001_BLESSING_ONUOHA_RESUME.pdf',
};

export type GalleryPhoto = { src: string; alt: string };

export const WORK_GALLERY: GalleryPhoto[] = [
    { src: '/gallery/work-1.jpg', alt: 'Blessing at work' },
    { src: '/gallery/work-2.jpg', alt: 'On the job' },
    { src: '/gallery/work-3.jpg', alt: 'Building with the team' },
    { src: '/gallery/work-4.jpg', alt: 'Heads-down focus' },
    { src: '/gallery/work-2.jpeg', alt: 'Workspace setup' },
    { src: '/gallery/work-6.jpg', alt: 'Shipping the work' },
];

export type NavItem = { label: string; href: string };

export const NAV_ITEMS: NavItem[] = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Projects', href: '/projects' },
    { label: 'Contact', href: '/contact' },
];

export type Social = { label: string; href: string; icon: IconType };

export const SOCIALS: Social[] = [
    { label: 'GitHub', href: 'https://github.com/blessingonuoha', icon: GithubIcon },
    {
        label: 'LinkedIn',
        href: 'https://linkedin.com/in/blessing-onuoha-dev',
        icon: LinkedinIcon,
    },
    { label: 'Email', href: 'mailto:contact@blessingonuoha.dev', icon: Mail },
];

export type Stat = { value: string; label: string };

export const STATS: Stat[] = [
    { value: '4+', label: 'Years building' },
    { value: '65%', label: 'Revenue increase' },
    { value: '75%', label: 'User acquisition up' },
    { value: '98%', label: 'Contract vulns cut' },
];

export type Project = {
    title: string;
    category: string;
    description: string;
    year?: string; // omitted when not confirmed — the chip/meta row is hidden
    tags: string[];
    href?: string; // omitted when there is no confirmed public link
    images?: string[]; // screenshots/previews; multiple → slideshow. Falls back to the accent gradient
    featured?: boolean;
    accent: string; // gradient classes for the visual
};

export const PROJECTS: Project[] = [
    {
        title: 'Jamit',
        category: 'Web3 Audio Platform',
        description:
            'Fullstack Web3 work on an AI-powered audio-storytelling platform — the main app, creator CMS and account system — including Studio Campus bookings, an ad-campaign platform and the Backstage analytics dashboard, plus security work that cut smart-contract vulnerabilities by 98%.',
        year: '2023 – 2026',
        tags: ['Next.js', 'TypeScript', 'Solidity', 'Ethers.js', 'Zustand', 'TanStack Query'],
        href: 'https://jamit.app',
        images: ['/projects/jamit-app-1.webp', '/projects/jamit-app-2.webp', '/projects/jamit-app-3.webp', '/projects/jamit-app-4.webp', '/projects/jamit-app-5.webp'],
        featured: true,
        accent: 'from-violet-500/30 via-indigo-500/20 to-transparent',
    },
    {
        title: 'Farasha CRP',
        category: 'Marketing Site · Frontend',
        description:
            'Marketing website for a boutique clinical research partner, built to turn visitors into booked consultations, contact inquiries and tagged Mailchimp subscribers — including a LinkedIn lead-generation page where sponsors and candidates join a waitlist and get an automated Mailchimp response.',
        tags: ['Next.js 16', 'React 19', 'TypeScript', 'GSAP', 'Lenis', 'Zod', 'Vitest', 'Playwright', 'Mailchimp', 'Resend'],
        href: 'https://www.farashacrp.com',
        images: ['/projects/farasha-1.webp', '/projects/farasha-lead-1.webp', '/projects/farasha-lead-2.webp', '/projects/farasha-2.webp', '/projects/farasha-3.webp', '/projects/farasha-4.webp', '/projects/farasha-5.webp'],
        accent: 'from-emerald-500/30 via-teal-500/20 to-transparent',
    },
    {
        title: 'Myora',
        category: 'Healthtech · Admin Portal',
        description:
            'Operations admin portal for a digital health programme — member onboarding and engagement tracking, a clinical verification queue, reading escalations that flag out-of-range blood pressure and glucose, cohort and programme management, per-member meal plans, an audit trail, and passwordless one-time-code sign-in.',
        year: '2026',
        tags: ['Next.js', 'Admin Portal', 'Healthtech', 'Data Tables'],
        href: 'https://admin.myora.health/',
        images: ['/projects/myora-1.webp', '/projects/myora-2.webp', '/projects/myora-3.webp', '/projects/myora-4.webp'],
        accent: 'from-teal-600/30 via-emerald-700/20 to-transparent',
    },
    {
        title: 'Fitreps',
        category: 'Fitness · AI Workout App',
        description:
            'Landing page and admin portal for an AI-powered workout app that builds personalised plans around a user’s goals, experience, schedule and equipment. The admin portal covers user, exercise and equipment management, a revenue and subscriber dashboard, platform analytics, per-user muscle recovery heatmaps, and an exercise library with video, instructions and goal-effectiveness ratings.',
        year: '2026',
        tags: ['Next.js', 'Admin Portal', 'Data Visualisation', 'Landing Page'],
        images: ['/projects/fitreps-1.webp', '/projects/fitreps-2.webp', '/projects/fitreps-5.webp', '/projects/fitreps-6.webp', '/projects/fitreps-3.webp', '/projects/fitreps-4.webp'],
        accent: 'from-lime-400/30 via-green-500/20 to-transparent',
    },
    {
        title: 'Briv Bank',
        category: 'Fintech · Fullstack',
        description:
            'A comprehensive online banking app: account creation, financial services, and an analytics dashboard for real-time expense monitoring and insights.',
        year: '2025',
        tags: ['Next.js', 'MongoDB', 'TanStack Query', 'Framer Motion'],
        href: 'https://brivbank.com',
        images: ['/projects/briv-1.webp', '/projects/briv-2.png', '/projects/briv-3.webp', '/projects/briv-4.webp'],
        accent: 'from-emerald-500/30 via-teal-500/20 to-transparent',
    },
    {
        title: 'Nestrovar',
        category: 'Recruitment Platform',
        description:
            'Led frontend for a talent–employer matching platform for African tech talent — standardized candidate profiles, AI-driven shortlisting, and employer dashboards that cut hiring from weeks to hours.',
        year: '2025',
        tags: ['Next.js', 'Zustand', 'TanStack Query', 'OAuth'],
        href: 'https://www.nestrovar.com/',
        images: ['/projects/nestrovar-1.webp', '/projects/nestrovar-2.webp', '/projects/nestrovar-3.jpg', '/projects/nestrovar-4.webp'],
        accent: 'from-sky-500/30 via-cyan-500/20 to-transparent',
    },
    {
        title: 'Jamit Studio',
        category: 'Web3 · Creator CMS',
        description:
            'Creator CMS for an AI-powered social audio platform — podcasts, audiobooks, and series — with on-chain account-abstraction features baked in.',
        year: '2025',
        tags: ['Next.js', 'Viem', 'Alchemy SDK', 'Biconomy'],
        href: 'https://studio.jamit.app',
        images: ['/projects/studio-1.webp', '/projects/studio-2.webp', '/projects/studio-3.webp', '/projects/studio-4.webp'],
        accent: 'from-indigo-500/30 via-violet-500/20 to-transparent',
    },
    {
        title: 'Jamit My Account',
        category: 'Web3 · Identity',
        description:
            'Full-featured account management with OAuth, identity verification, and multi-language support — wired to account-abstraction wallets for Jamit users.',
        year: '2025',
        tags: ['Next.js', 'Zustand', 'Stripe Identity', 'Account Abstraction'],
        href: 'https://my.jamit.app',
        images: ['/projects/my-account-1.webp', '/projects/my-account-2.webp', '/projects/my-account-3.webp', '/projects/my-account-4.webp', '/projects/my-account-5.webp', '/projects/my-account-6.webp', '/projects/my-account-7.webp'],
        accent: 'from-blue-500/30 via-cyan-500/20 to-transparent',
    },
    {
        title: 'Duerents',
        category: 'PropTech',
        description:
            "Led frontend for a property-rental platform serving landlords, tenants, and agents — maps, listings, and payments tailored to Nigeria's real-estate market.",
        year: '2025',
        tags: ['Next.js', 'Google Maps API', 'Paystack', 'Zod'],
        href: 'https://duerents.com',
        images: ['/projects/duerents-1.webp', '/projects/duerents-2.webp', '/projects/duerents-3.webp', '/projects/duerents-4.webp'],
        accent: 'from-amber-500/30 via-orange-500/20 to-transparent',
    },
    {
        title: 'Àwùjọ',
        category: 'EdTech · Language',
        description: 'A culturally immersive platform for learning Yoruba, with Student, Teacher and Admin interfaces — live one-on-one and group instruction serving learners across three continents.',
        year: '2025',
        tags: ['Next.js', 'TanStack Query', 'Stripe', 'React Hook Form'],
        href: 'https://ourawujo.com',
        images: [
            '/projects/awujo-1.png',
            '/projects/awujo-2.png',
            '/projects/awujo-3.png',
            '/projects/awujo-4.png',
            '/projects/awujo-5.png',
            '/projects/awujo-6.png',
        ],
        accent: 'from-fuchsia-500/30 via-pink-500/20 to-transparent',
    },
    {
        title: 'Revlot',
        category: 'Car Auction · Frontend',
        description:
            "Frontend engineering for Nigeria's first fully digital, escrow-protected car auction platform — built on a modern Next.js 15 + React 19 stack with Radix UI and a focus on fast, accessible interfaces.",
        year: '2024',
        tags: ['Next.js', 'React 19', 'Radix UI', 'shadcn/ui'],
        href: 'https://revlot.co',
        images: ['/projects/revlot-1.webp', '/projects/revlot-2.webp', '/projects/revlot-3.webp'],
        accent: 'from-rose-500/30 via-red-500/20 to-transparent',
    },
];

export type SkillGroup = { title: string; items: string[] };

export const SKILL_GROUPS: SkillGroup[] = [
    {
        title: 'Languages',
        items: ['TypeScript', 'JavaScript', 'Solidity', 'HTML', 'CSS', 'SCSS'],
    },
    {
        title: 'Frontend',
        items: ['React', 'Next.js', 'Tailwind CSS', 'shadcn/ui', 'Radix UI', 'Headless UI'],
    },
    {
        title: 'State & Forms',
        items: ['Zustand', 'TanStack Query', 'React Hook Form', 'Zod'],
    },
    {
        title: 'UI & Motion',
        items: ['GSAP', 'Lenis'],
    },
    {
        title: 'Backend & Data',
        items: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'Supabase'],
    },
    {
        title: 'Cloud & Storage',
        items: ['AWS', 'AWS S3', 'Google Cloud Storage', 'Google Maps API'],
    },
    {
        title: 'Web3',
        items: ['Viem', 'Ethers.js', 'Moralis', 'Alchemy SDK', 'Coinbase SDK', 'Biconomy', 'Account Abstraction'],
    },
    {
        title: 'Auth, i18n & Payments',
        items: ['OAuth', 'Stripe', 'Stripe Identity', 'Paystack', 'next-intl'],
    },
    {
        title: 'Analytics & Tooling',
        items: ['PostHog', 'Google Analytics', 'Grafana', 'Git', 'GitHub', 'Resend', 'Mailchimp'],
    },
    {
        title: 'Testing',
        items: ['Playwright', 'Jest', 'Vitest'],
    },
];

export const MARQUEE_ITEMS: string[] = [
    'React',
    'Next.js',
    'TypeScript',
    'Solidity',
    'Tailwind CSS',
    'Web3',
    'Ethers.js',
    'Node.js',
    'MongoDB',
    'shadcn/ui',
    'Viem',
    'Smart Contracts',
];

/* ------------------------------------------------------------------
   Redesign additions — content for the Ritovex-structured pages
   ------------------------------------------------------------------ */

export function slugify(input: string): string {
    return input
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

export const projectSlug = (p: Project) => slugify(p.title);
export const getProject = (slug: string) => PROJECTS.find((p) => projectSlug(p) === slug);

export type Service = {
    slug: string;
    name: string;
    short: string; // one-liner shown in the services list
    overview: string;
    included: { title: string; body: string }[];
};

export const SERVICES: Service[] = [
    {
        slug: 'frontend-engineering',
        name: 'Frontend Engineering',
        short: 'Fast, accessible interfaces in React, Next.js and TypeScript — from design system to production deploy.',
        overview:
            'I build the part of your product people actually touch: component systems, app shells, dashboards and marketing sites that load quickly, work with a keyboard, and stay maintainable as the team grows.',
        included: [
            { title: 'Architecture & setup', body: 'Next.js App Router structure, TypeScript config, linting, CI and preview deploys so the team ships safely from day one.' },
            { title: 'Component systems', body: 'Accessible, themeable primitives built on Radix UI and shadcn/ui, documented and reusable across products.' },
            { title: 'State, data & forms', body: 'TanStack Query, Zustand, React Hook Form and Zod wired to your APIs with sensible loading, error and empty states.' },
            { title: 'Performance & accessibility', body: 'Core Web Vitals budgets, image and font optimisation, and WCAG-minded semantics checked before every release.' },
        ],
    },
    {
        slug: 'web3-development',
        name: 'Web3 Development',
        short: 'Wallet-connected apps, account abstraction and smart-contract security reviews.',
        overview:
            'From connecting wallets to reviewing the contracts behind them, I bridge the on-chain and app layers so web3 products feel like normal software — and stay safe. My security work on Jamit cut smart-contract vulnerabilities by 98%.',
        included: [
            { title: 'Wallet & account abstraction', body: 'Viem, Ethers.js, Alchemy and Biconomy integrations with gasless, social-login-friendly flows.' },
            { title: 'Smart-contract security', body: 'Review and testing of Solidity contracts, with prioritised findings and fix guidance.' },
            { title: 'On-chain data', body: 'Reliable reads, event indexing and caching so the UI reflects chain state without lag or flicker.' },
            { title: 'Payments & identity', body: 'Stripe, Stripe Identity and OAuth alongside crypto rails for products that straddle both worlds.' },
        ],
    },
    {
        slug: 'fullstack-products',
        name: 'Fullstack Products',
        short: 'End-to-end features: APIs, databases, auth and payments, shipped as one cohesive product.',
        overview:
            'When a project needs more than a frontend, I take features all the way through — data model, API, auth, payments and the interface on top — so there are fewer hand-offs and faster releases.',
        included: [
            { title: 'APIs & data', body: 'Node.js and Express REST APIs on MongoDB or Supabase, with validation and typed contracts shared with the client.' },
            { title: 'Auth & payments', body: 'OAuth, session handling, Stripe and Paystack flows built with failure cases in mind.' },
            { title: 'Storage & integrations', body: 'AWS S3, Google Cloud Storage and Google Maps integrations wired up securely.' },
            { title: 'Analytics & observability', body: 'PostHog, Google Analytics and Grafana dashboards, so you can see what users really do.' },
        ],
    },
    {
        slug: 'interaction-and-motion',
        name: 'Interaction & Motion',
        short: 'Purposeful animation and polish with GSAP and Lenis that never costs performance.',
        overview:
            'Good motion explains what is happening and makes an interface feel alive. I add scroll, hover and page transitions that are smooth on mid-range phones and respect reduced-motion preferences.',
        included: [
            { title: 'Scroll & reveal effects', body: 'Section reveals, smooth scrolling and parallax built with GSAP, Lenis or CSS, tuned for 60fps.' },
            { title: 'Micro-interactions', body: 'Hover, focus and press states that give instant feedback without distracting.' },
            { title: 'Page transitions', body: 'Route-level choreography that keeps context between views.' },
            { title: 'Accessibility first', body: 'prefers-reduced-motion fallbacks and focus management baked in, not bolted on.' },
        ],
    },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const PROCESS_STEPS = [
    {
        n: '01',
        title: 'Discover & Scope',
        body: 'We align on goals, users and constraints, then I turn them into a clear scope, milestones and a technical plan.',
    },
    {
        n: '02',
        title: 'Design & Build',
        body: 'I build in small, reviewable increments with preview deploys, so you see real progress every week.',
    },
    {
        n: '03',
        title: 'Launch & Improve',
        body: 'We ship, measure with real analytics, and iterate — performance, accessibility and polish included.',
    },
];

/** Real, resume-backed outcomes — shown where the template has testimonials. */
export const IMPACT = [
    { metric: '65%', label: 'increase in revenue', body: 'Built Studio Campus — studio booking with calendar availability, room reservations and Stripe/Paystack payments (per internal revenue reporting).', project: 'Jamit' },
    { metric: '98%', label: 'fewer contract vulnerabilities', body: 'Security work on the Jamit smart contracts reduced identified vulnerabilities by 98%.', project: 'Jamit' },
    { metric: '75%', label: 'increase in user acquisition', body: 'Shipped production products that increased user acquisition by 75%.', project: 'Jamit' },
    { metric: '$12,000', label: 'saved every year', body: 'Backstage, a real-time analytics dashboard for revenue, engagement and listening metrics, replaced third-party analytics tooling.', project: 'Jamit' },
    { metric: 'Weeks → hours', label: 'to shortlist candidates', body: 'Led frontend for AI-driven shortlisting and employer dashboards that streamline hiring from weeks to hours.', project: 'Nestrovar' },
    { metric: '2 weeks → 2 days', label: 'to deliver a feature', body: 'A shared component library and typed interface contracts cut feature delivery across two concurrent production systems.', project: 'Light Brain' },
    { metric: '$120,000', label: 'government contract supported', body: 'Built interactive UI flows and data visualisations for Urban Disorder Monitoring System demos, supporting a contract with The Gambia.', project: 'Light Brain' },
    { metric: '3 continents', label: 'of learners served', body: 'A Yoruba learning platform with live one-on-one and group classes, used across three continents.', project: 'Àwùjọ' },
];

/** Work history, from the CV. */
export type Role = { title: string; company: string; place: string; period: string; bullets: string[] };

export const EXPERIENCE: Role[] = [
    {
        title: 'Frontend Engineer',
        company: 'Deveote',
        place: 'Lagos, Nigeria (Contract)',
        period: 'March 2025 – Present',
        bullets: [
            'Led frontend development for Nestrovar, a talent-employer matching platform for African tech talent, with standardized candidate profiles and AI-driven shortlisting for employers.',
            'Built core Nestrovar features — profile creation with auto-fill, real-time application tracking, structured skill, experience and portfolio sections, employer dashboards and shortlisting workflows — streamlining hiring from weeks to hours.',
            'Built and launched a 3-interface (Student, Teacher and Admin) language-learning platform, Àwùjọ, supporting live one-on-one and group Yoruba instruction for learners across 3 continents.',
            'Built the Fitreps landing page and admin portal for an AI-powered workout app — user, exercise and equipment management, a revenue and subscriber dashboard, and muscle-recovery heatmaps.',
            'Built the Myora admin portal for a digital health programme — member onboarding and engagement dashboards, a clinical verification queue, reading escalations and per-member meal plans, with passwordless sign-in.',
        ],
    },
    {
        title: 'Fullstack Web3 Engineer',
        company: 'Jamit',
        place: 'Lagos, Nigeria (Contract)',
        period: 'June 2023 – May 2026',
        bullets: [
            'Built Studio Campus, a studio booking system with calendar availability, room reservations and Stripe/Paystack online payments, contributing to a 65% increase in revenue (per internal revenue reporting).',
            'Built a production advertising-campaign platform for creating and purchasing ad placements, and implemented the core ad-injection algorithm that optimised content delivery across the catalog.',
            'Built Backstage, a real-time analytics dashboard surfacing revenue, user-engagement and podcast listening metrics, which replaced third-party analytics tooling and saved the company $12,000 annually.',
        ],
    },
    {
        title: 'Frontend Engineer',
        company: 'Light Brain',
        place: 'Yaoundé, Cameroon (Contract)',
        period: 'June 2024 – April 2026',
        bullets: [
            'Owned frontend architecture and key technical decisions for two concurrent production systems — the International Student Housing Platform (China) and the Urban Disorder Monitoring System — cutting feature delivery from roughly two weeks to two days through a shared component library and typed interface contracts.',
            'Built interactive UI flows and data visualisations for Urban Disorder Monitoring System demos, supporting a $120,000 government contract with The Gambia.',
            'Led code reviews and set frontend standards — clear interface contracts, component reuse and documentation — streamlining cross-functional delivery across designers, backend engineers and stakeholders.',
        ],
    },
];

export const EDUCATION = { school: 'University of Nigeria', degree: 'BS in Computer and Robotics Education', period: 'Nov 2023' };

/** Volunteer mentoring alongside the day job. Notes are real thank-you messages from mentees, shown without names. */
export const MENTORING = {
    org: 'Rewriting the Code',
    url: 'https://rewritingthecode.org',
    summary:
        'Alongside product engineering, I mentor at Rewriting the Code — a community of 50,000+ technologists supporting women in tech from university through early career.',
    detail:
        'In one-on-one sessions I help mentees get unstuck on the basics, start their first portfolio, and plan their next steps — the same practical advice I wish I’d had early on.',
    notes: [
        {
            quote: 'Thank you for meeting me with today! I hope to see you in our next session about my progress',
            name: 'Kalecia McNeal',
            title: 'Catering Service Worker at Aramark (FSU Traditions Catering)',
        },
        {
            quote: 'Thank you for your time and all the tips! I wrote them down and will take them into account going forward. It was definitely helpful.',
            name: 'Romina Hosseinkhani',
            title: 'Software Engineering Intern at Thought Machine',
        },
        {
            quote: 'Thank you for taking the time to meet with me. Your advice on learning the basics and starting my portfolio immediately was really helpful. My next step is to continue working on my portfolio, learning React and build projects as I learn.',
            name: 'Kelly Tiengane',
            title: 'IT Project Manager at StudyHalo',
        },
    ],
};

export const TOOLS_TICKER = ['Web Design', 'React & Next.js', 'Web3', 'TypeScript', 'Motion', 'Accessibility'];

export const FOOTER_LINKS = {
    sitemap: [
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about' },
        { label: 'Services', href: '/services' },
        { label: 'Projects', href: '/projects' },
    ],
    support: [
        { label: 'Contact', href: '/contact' },
        { label: 'Resume', href: '/001_BLESSING_ONUOHA_RESUME.pdf' },
        { label: 'Book a call', href: 'https://calendly.com/blessing_devhub/one-on-one-meeting' },
    ],
};
