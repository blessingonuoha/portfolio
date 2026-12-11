export type FaqItem = { question: string; answer: string };

export const FAQS: FaqItem[] = [
    {
        question: 'What kind of work do you take on?',
        answer: 'Mostly frontend engineering in React, Next.js and TypeScript, web3 integrations and smart-contract reviews, and fullstack features where a product needs an API, database, auth or payments behind the interface. If a request sits outside that, I will say so early rather than stretch to fit it.',
    },
    {
        question: 'How do we work together day to day?',
        answer: 'We start with a call to agree on goals, scope and constraints. After that I build in small, reviewable increments with preview deploys, so you can see and comment on real progress as it happens. I am comfortable working asynchronously, with written updates, and I join calls when they help.',
    },
    {
        question: 'How long does a project take?',
        answer: 'It depends on scope, so I will not quote a number before understanding the work. A focused marketing site or a single feature is generally a matter of weeks, while a full product build takes longer and is best split into milestones. After the first call I give you a written estimate and flag anything that could move it.',
    },
    {
        question: 'Are you available right now, and where are you based?',
        answer: 'I am based in Nigeria and work remotely with teams and clients in other time zones. Availability changes with my current commitments, so the quickest way to get an accurate answer is to book a call or send a message with a rough idea of scope and timing.',
    },
    {
        question: 'Which technologies do you work with?',
        answer: 'My day-to-day stack is TypeScript, React, Next.js, Tailwind CSS, shadcn/ui and Radix UI, with TanStack Query, Zustand, React Hook Form and Zod for data and forms. On the backend I use Node.js, Express, MongoDB and Supabase, and for web3 I work with Viem, Ethers.js and Solidity. I am happy to work inside your existing stack too.',
    },
    {
        question: 'Can you join an existing codebase or team?',
        answer: 'Yes. I can pick up an existing project, read it before changing it, and follow the conventions already in place. I am used to Git workflows, code review and setting frontend standards — clear interface contracts, component reuse and documentation.',
    },
    {
        question: 'Do you offer support after launch?',
        answer: 'Yes, to an extent that we agree on up front. That can mean a short period of fixes and tuning after release, or ongoing work on new features. I will not promise round-the-clock coverage, but we can set clear expectations for response times.',
    },
    {
        question: 'How do I get started?',
        answer: 'Send a message from the contact page or book a call, and include whatever you already have: a brief, designs, a link to the current product, or just the problem you want to solve. I will reply with questions or a proposed next step.',
    },
];
