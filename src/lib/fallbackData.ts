// Static snapshot of portfolio content (taken from the database).
// Used as a fallback so the site always renders, even when the
// backend is asleep or unreachable. Update via /admin; refresh this
// file periodically to keep the snapshot in sync.

export const fallbackHero = {
  id: "f457f194-8786-4c13-9624-ef1167b67abe",
  name: "Islam Saeed",
  title: "Front End Developer (React-Next)",
  description:
    "Experienced Frontend Developer creating innovative digital experiences with React, TypeScript, and modern web technologies.",
  profile_image: null as string | null,
  cv_url:
    "https://1drv.ms/w/c/0a96b38b099603ee/IQCEK9hVTJZ6Q5_Fx0iUAvVUAdB0447I-l5jt14M_ODhSII?e=OVTk2o",
  view_more_projects_url: null as string | null,
};

export const fallbackAbout = {
  id: "d59dd516-9215-43e5-9c57-fbc8ad5b1b7d",
  subtitle: "Frontend Developer",
  content:
    "I am an ambitious person looking for challenges in a creative environment to learn new things and upgrade my skills. I can work in large teams and do my best under pressure.",
};

export const fallbackContact = {
  id: "b3141481-81ce-40a0-8577-8ff90fba6816",
  email: "islamsaeedw@gmail.com",
  phone: "(+2) 01022660017",
  location: "Cairo, Egypt",
};

export type FallbackProject = {
  id: string;
  title: string;
  description: string;
  image: string | null;
  github_url: string | null;
  demo_url: string | null;
  tags: string[] | null;
  order_index: number | null;
};

export const fallbackProjects: FallbackProject[] = [
  {
    id: "7b957c30-c656-4941-9504-e3a68e109531",
    title: "Tratoo eccomerce with next  & prisma ",
    description:
      "Tratoo eccomerce store  with react-next- prisma-neon serverless-react hook form , zod validations ,typescript   ",
    image:
      "https://ndlhhrivugtzgemswxyi.supabase.co/storage/v1/object/public/portfolio-images/projects/1769692457826-0g45ba.webp",
    github_url:
      "https://github.com/islamsaeedDev/prizma-neon-serverless-websocket--paypal-stripe-payment-integration-ecom-next.js",
    demo_url: "https://tratoo.vercel.app/",
    tags: [
      "React Next",
      "React Hook form",
      "Zod",
      "Prisma",
      "neon",
      "Postgresql",
    ],
    order_index: 0,
  },
  {
    id: "7b94f274-12e2-4f1c-92b0-922efb07e331",
    title: "ecommerce-nextjs-with-Stripe-payment",
    description:
      "Creating an online store with React, Next.js, and Zustand for state management with  stripe api payment integration ",
    image:
      "https://ndlhhrivugtzgemswxyi.supabase.co/storage/v1/object/public/portfolio-images/projects/1766851178944-bxc7l9.png",
    github_url:
      "https://github.com/islamsaeedDev/ecommerce-nextjs-with-Stripe-payment",
    demo_url: "https://ecommerce-nextjs-with-stripe-paymen.vercel.app/",
    tags: [
      "react",
      "next.js",
      "zuztand",
      "tailwind",
      "GSAP",
      "javascript oop",
      "Stripe payment",
    ],
    order_index: 1,
  },
  {
    id: "ec7dbc04-4baf-40fc-8609-72e430d64f25",
    title: "JobTrack — Job Application Management Dashboard",
    description:
      "Track every opportunity, stay organized, and keep your job search moving forward with a centralized application pipeline.",
    image:
      "https://ndlhhrivugtzgemswxyi.supabase.co/storage/v1/object/public/portfolio-images/projects/1788557747416-zv6wew.png",
    github_url:
      "https://github.com/islamsaeedDev/Job-Tracker-application-with-drag-and-drop-react-next--mongodb-project-",
    demo_url: "https://track-jobs-ten.vercel.app",
    tags: [
      "React",
      "TypeScript",
      "Next.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "REST APIs",
    ],
    order_index: 2,
  },
  {
    id: "1a392542-72de-4115-8dd1-32f197d9b110",
    title: "Booking dashboard (in progress ...)",
    description: "Booking dashboard for booking cabins",
    image:
      "https://ndlhhrivugtzgemswxyi.supabase.co/storage/v1/object/public/portfolio-images/projects/1765728698240-mad4gc.png",
    github_url: null,
    demo_url: "https://the-booking-room-app.netlify.app",
    tags: [
      "react",
      "react query",
      "react hook form",
      "context api",
      "api supabase integration",
    ],
    order_index: 3,
  },
  {
    id: "60d5dc68-9660-43a5-aba9-31d0b3fb5359",
    title: "Large Company Website",
    description: "Penta-b is an Egyptian GIS vendor",
    image:
      "https://ndlhhrivugtzgemswxyi.supabase.co/storage/v1/object/public/portfolio-images/projects/1765498787708-3mnc5s.png",
    github_url: "https://penta-b.com/",
    demo_url: "https://penta-b.com/",
    tags: ["responsive website ", "javascript"],
    order_index: 4,
  },
];

export type FallbackSkill = {
  id: string;
  name: string;
  category: string;
  level: number | null;
  order_index: number | null;
};

export const fallbackSkills: FallbackSkill[] = [
  {
    id: "583f0ab1-35cf-481d-95d6-b179b531ab82",
    name: "tailwind",
    category: "Technical",
    level: 90,
    order_index: 0,
  },
  {
    id: "ec95321e-dba7-43ee-b67a-5582c0b692cf",
    name: "next js",
    category: "Technical",
    level: 70,
    order_index: 0,
  },
  {
    id: "e26bc2a4-d44e-4180-899f-d574b54476f8",
    name: "HTML/CSS",
    category: "Technical",
    level: 90,
    order_index: 1,
  },
  {
    id: "50b09f6e-55b1-4d84-83cc-685a457752a0",
    name: "JavaScript/ES6",
    category: "Technical",
    level: 85,
    order_index: 2,
  },
  {
    id: "4db50fa5-8b41-4e29-9eb4-ae1599688c02",
    name: "React",
    category: "Technical",
    level: 90,
    order_index: 3,
  },
  {
    id: "9dadd134-57b6-4163-ba80-f2607d8154da",
    name: "TypeScript",
    category: "Technical",
    level: 80,
    order_index: 4,
  },
  {
    id: "2658caf3-29a1-4972-a600-9c321ee2d48c",
    name: "Redux",
    category: "Technical",
    level: 75,
    order_index: 5,
  },
  {
    id: "d8e97e2e-fb1a-4a1f-89f8-0f3795b0bb3a",
    name: "Bootstrap",
    category: "Technical",
    level: 85,
    order_index: 6,
  },
  {
    id: "3befd128-b1bf-4315-b45f-d42dfa37deed",
    name: "MUI",
    category: "Technical",
    level: 80,
    order_index: 7,
  },
  {
    id: "6beaccbc-089f-4d4b-b6e9-2717cc51c2a7",
    name: "Git",
    category: "Technical",
    level: 85,
    order_index: 8,
  },
  {
    id: "be9259fe-77a7-4bc2-a88a-7d3beb3004a5",
    name: "Responsive Design",
    category: "Tools",
    level: 90,
    order_index: 9,
  },
  {
    id: "4b4ab2a4-0921-4347-972f-7d234495becd",
    name: "REST APIs",
    category: "Tools",
    level: 85,
    order_index: 10,
  },
  {
    id: "d06a9715-d764-4940-a917-d1ba22eae469",
    name: "UI/UX Design",
    category: "Tools",
    level: 80,
    order_index: 11,
  },
  {
    id: "308f3bd2-4fe7-418b-a361-995cc08aaf2e",
    name: "Performance Optimization",
    category: "Tools",
    level: 85,
    order_index: 12,
  },
  {
    id: "e422ef1b-c7b8-4f13-8d65-ce39340e53f1",
    name: "Testing & Debugging",
    category: "Tools",
    level: 80,
    order_index: 13,
  },
  {
    id: "8ba64012-eca7-4d2d-b67a-7c225a850ec2",
    name: "Team Collaboration",
    category: "Tools",
    level: 90,
    order_index: 14,
  },
];

export type FallbackExperience = {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[] | null;
  order_index: number | null;
};

export const fallbackExperiences: FallbackExperience[] = [
  {
    id: "2d97677a-6b8c-4756-ac8d-01e20095b5fc",
    title: "Frontend Developer",
    company: "Freelancer",
    period: "Current",
    description:
      "Develop responsive web applications using React, TypeScript, and modern frontend technologies. Create custom UI components and implement pixel-perfect designs from Figma mockups. Collaborate with clients to understand requirements and deliver high-quality solutions. Optimize applications for performance and ensure cross-browser compatibility.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Figma"],
    order_index: 1,
  },
  {
    id: "467195ed-4984-47bb-89e2-528aec7e747a",
    title: "Front End Developer",
    company: "Penta-b",
    period: "2y 9 months",
    description:
      "Translate design mockups and wireframes into high-quality, responsive, front-end code. Develop and maintain reusable code components for future use. Collaborate with back-end developers to integrate front-end with server-side logic. Conduct thorough testing and debugging to ensure quality and performance.",
    technologies: ["React", "JavaScript", "CSS3", "REST APIs"],
    order_index: 2,
  },
  {
    id: "cad2360f-5df6-4c0d-aa45-31b1d24cdedc",
    title: "UI Developer",
    company: "Mostaql",
    period: "Previous Projects",
    description:
      "Develop new user-facing features optimized for smartphones. Ensure the technical feasibility of UI/UX designs. Collaborate with team members and stakeholders.",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    order_index: 3,
  },
];
