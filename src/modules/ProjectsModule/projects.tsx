import { Fragment } from "react";
import { Card } from "./expandable-card-demo-standard";

export const cards: Card[] = [
  {
    id: "Front10",
    description: "Front10",
    summary: "Technical leadership and frontend work across client and internal products.",
    title: "Front10",
    first: "Front10 LLC",
    category: "Client / Professional",
    imgSrc: "/logos/companies/front10.png",
    ctaText: "Website",
    ctaText2: "Details",
    ctaLink: ["https://www.front10.com/", "https://blog.front10.com/"],
    ctaTexts: ["Website", "Blog"],
    tech: [],
    imageClassBig: "object-contain object-center bg-black",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            At Front10, I&apos;ve worked as both a Technical Leader and Frontend
            Developer, guiding product direction while staying deeply involved
            in implementation. My role spans multiple client-facing and internal
            projects, contributed to architectural decisions and collaborated
            closely with teammates to clarify product goals and frontend
            direction
          </p>
          <br />
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}
          </div>
        </div>
      );
    },
  },

  {
    id: "Olympus Dominoes",
    title: "Olympus Dominoes",
    category: "Personal / Demos",
    featured: true,
    imgSrc: "/projects/olympus.png",
    description: "Scorepad for Cuban dominoes — web + mobile",
    summary:
      "Cuban-dominoes scorepad and table companion, with match history, stats, and an iOS app.",
    imageClassSmall: "object-cover object-center",
    imageClassBig: "object-cover object-center",
    imageWellClass: "bg-black",
    ctaText: "Live Demo",
    ctaText2: "Details",
    ctaLink: [
      "https://olympus-dominoes.kbueno-studio.com/",
      "https://apps.apple.com/us/app/olympus-dominoes/id6799737142",
      "https://github.com/Kbueno1077/olympus-dominoes",
    ],
    ctaTexts: ["Live Demo", "App Store", "GitHub"],
    tech: [
      "React.js",
      "Next.js",
      "TypeScript",
      "React Native",
      "MaterialUI",
      "TailwindCSS",
      "Supabase",
      "Recoil",
    ],
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            Keep score, not arguments. Olympus Dominoes is a clean scorepad for
            Cuban dominoes — set the table, tally each hand, and let the app
            call the winner. Play a full table against bots, or use the score
            notepad for a live mesa with 2 to 4 players in partners or free for
            all. Built as a Next.js web app and a React Native app for iOS and
            Android, with match history, stats, and CSV sync between phone and
            web.
          </p>
          <br />
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
        </div>
      );
    },
  },

  {
    id: "TravelPaas",
    description: "Front10 - PROS",
    summary:
      "White-label airline booking engine for multi-tenant carriers on the PROS platform.",
    title: "TravelPaas",
    category: "Client / Professional",
    imgSrc: "/projects/Pros.jpg",
    ctaText: "Go to Product",
    ctaText2: "Details",
    ctaLink: [
      "https://book.azoresairlines.pt/booking/",
      "https://book.cyprusairways.com/booking/",
    ],
    ctaTexts: ["Azores Airlines", "Cyprus Airways"],
    tech: ["React.js", "TypeScript", "JavaScript", "Sass"],
    imageClassSmall: "object-cover object-center",
    imageClassBig: "object-cover object-center",
    imageWellClass: "bg-white",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            As the frontend developer behind Digital Retail, I&apos;ve helped
            shape a highly customizable white-label booking engine built for
            multi-tenant environments. Designed to flex around each
            airline&apos;s brand identity and retail strategy, our Internet
            Booking Engine (IBE) supports everything from full-service carriers
            to lean startups—with tailored UX across desktop and mobile. The
            platform includes robust flows for booking management, award
            shopping, re-shopping, and cart functionality. Thanks to our
            component-based UI, scalable logic layer, and Retail APIs built on
            the PROS Offer/Order Management platform, airlines can configure
            features, visuals, and interactions to suit their unique
            needs—without compromising performance or consistency.
          </p>
          <br />
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}
          </div>
        </div>
      );
    },
  },

  {
    id: "Woxo Video Editor",
    description: "Front10",
    summary: "AI-assisted online video editor for creating videos in seconds.",
    title: "Woxo Video Editor",
    category: "Client / Professional",
    imgSrc: "/projects/woxo.png",
    ctaText: "Go to Product",
    ctaText2: "Details",
    ctaLink: "https://woxo.tech/",
    tech: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "MaterialUI",
      "GSAP",
      "Fabric.js",
      "Zustand",
    ],
    imageClassSmall: "object-contain object-center bg-white",
    imageClassBig: "object-contain object-center bg-white",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            Woxo, is an Online effortless video editor that allows you to create
            videos in a matter of seconds. The project is designed to be
            user-friendly and take advantage of the new AI capabilities in the
            market.
          </p>
          <br />{" "}
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
        </div>
      );
    },
  },

  {
    id: "WorkInWeb",
    title: "WorkInWeb",
    description: "Founder",
    summary: "Studio building modern landing pages, hosting, and product work for clients.",
    first: "WorkInWeb",
    category: "Founder / WorkInWeb",
    imgSrc: "/projects/workinweb.svg",
    ctaText: "Go to Website",
    ctaText2: "Details",
    ctaLink: "https://weworkinweb.com/",
    tech: ["Astro", "React", "TypeScript", "TailwindCSS"],
    imageClassSmall: "object-contain object-center p-2",
    imageClassBig: "object-contain object-center p-2",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            I run a small business that crafts modern, responsive landing pages
            for companies aiming to build their online presence. We specialize
            in clean, professional designs paired with reliable hosting, helping
            businesses present their products and services with clarity and
            confidence.
          </p>
          <br />{" "}
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
        </div>
      );
    },
  },

  {
    id: "The Florida Clinics Aesthetic",
    title: "The Florida Clinics Aesthetic",
    description: "Website of an Aesthetic Clinic",
    first: "WorkInWeb",
    category: "Founder / WorkInWeb",
    imgSrc: "/logos/projects/floridaclinic.png",
    ctaText: "Go to Website",
    ctaText2: "Details",
    ctaLink: "https://www.thefloridaclinicsaesthetics.com/",
    tech: ["React", "TypeScript", "TailwindCSS", "Next.js"],
    imageClassSmall: "object-contain object-center",
    imageClassBig: "object-contain object-center p-2",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            Design and development of a website for an Aesthetic Clinic based in
            Florida
          </p>
          <br />{" "}
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
        </div>
      );
    },
  },

  {
    id: "Evan Home Care",
    title: "Evan Home Care",
    description: "Website of a Home Care Agency",
    first: "WorkInWeb",
    category: "Founder / WorkInWeb",
    imgSrc: "/logos/projects/evan.png",
    ctaText: "Go to Website",
    ctaText2: "Details",
    ctaLink: "https://evanhomecare.com/",
    tech: ["React", "TypeScript", "TailwindCSS", "Next.js"],
    imageClassSmall: "object-cover object-center",
    imageClassBig: "object-cover object-center",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            Website of a Home Care Agency with internal analysis tools, training
            video section and employment submission form.
          </p>
          <br />{" "}
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
        </div>
      );
    },
  },

  {
    id: "Kindly Hearts Home Care",
    title: "Kindly Hearts Home Care",
    description: "Landing page for a home care agency in Central Florida",
    first: "WorkInWeb",
    category: "Founder / WorkInWeb",
    imgSrc: "/projects/kindly.png",
    ctaText: "Go to Website",
    ctaText2: "Details",
    ctaLink: "https://www.kindlyheartshomecare.com/",
    tech: ["React", "TypeScript", "TailwindCSS", "Next.js"],
    imageClassSmall: "object-cover object-center",
    imageClassBig: "object-cover object-center",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            Landing page for Kindly Hearts Home Care, supporting individuals and
            families across Central Florida with kind and compassionate care.
          </p>
          <br />{" "}
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
        </div>
      );
    },
  },

  {
    id: "Gallo Express",
    title: "Gallo Express",
    description: "E-commerce website for commercial goods",
    first: "WorkInWeb",
    category: "Founder / WorkInWeb",
    imgSrc: "/projects/galloexpress/galloexpress.png",
    ctaText: "Go to Website",
    ctaText2: "Details",
    ctaLink: "https://galloexpress.com/",
    tech: ["React", "TypeScript", "TailwindCSS", "Next.js"],
    imageClassSmall: "object-cover object-center",
    imageClassBig: "object-cover object-center",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            E-commerce website for commercial goods and handling logistics of
            the business.
          </p>
          <br />{" "}
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
        </div>
      );
    },
  },

  {
    id: "Beer Warehouse",
    title: "Beer Warehouse",
    description: "Web App and Mobile App (Demo)",
    summary: "Personal beer journal with AI-powered discovery.",
    first: "Personal Demos",
    category: "Personal / Demos",
    featured: true,

    imgSrc: "/projects/beer-warehouse.png",
    ctaText: "Go to Product",
    ctaText2: "Details",
    ctaLink: [
      "https://beer-warehouse.kbueno-studio.com/en",
      "https://github.com/Kbueno1077/beer-warehouse-rn",
    ],
    ctaTexts: ["Live Demo", "GitHub"],

    tech: [
      "React.js",
      "Next.js",
      "TypeScript",
      "React Native",
      "Expo",
      "NextUI",
      "TailwindCSS",
      "NextAuth",
      "Cloudinary",
      "Xata.io",
      "Echarts",
      "next-intl",
      "Zustand",
    ],
    imageClassSmall: "object-cover object-center",
    imageClassBig: "object-cover object-center",
    imageWellClass: "bg-[#f3ead8]",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            Created a personal web application where I store a collection of
            different beers that I have had the pleasure of enjoying. Powered
            also with Gen AI to search and provide info of other beers as you
            browse for them in a store. Friends can check the information and
            create their own accounts to store theirs.
          </p>
          <br />
          <p>
            I created a mobile app for the beer warehouse. It was a personal
            project that I worked on I used React Native, Cloudinary to store
            media and Xata for data. The app was designed to be a simple and
            user-friendly interface for ordering and managing my beer
            collection, inspired by the web application and with a similar stack
            of technologies.
          </p>
          <br />{" "}
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
        </div>
      );
    },
  },

  {
    id: "EZ2 Chart",
    title: "EZ2 Chart",
    description: "Evolution of EZ Data View",
    summary: "Evolution of EZ Data View — AI charts from text and files, with auth, billing, and a no-code editor.",
    first: "Personal Demos",
    category: "Personal / Demos",
    imgSrc: "/projects/ez-charts.png",
    ctaText: "Go to Product",
    ctaText2: "Details",
    ctaLink: "https://ez2chart.kbueno-studio.com",
    tech: ["Next.js", "Convex", "Stripe", "Better Auth", "Vercel"],
    imageClassSmall: "object-cover object-center scale-110",
    imageClassBig: "object-cover object-center scale-110",
    imageWellClass: "bg-black",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            EZ2 Chart is the evolution of EZ Data View. It grew from a
            customizable web chart builder into a full-stack product that turns
            text and files into charts using AI and a no-code editor. Users can
            chat with an AI to generate and refine visualizations or use the
            Manual Studio for direct editing.
          </p>
          <br />{" "}
        </div>
      );
    },
  },

  {
    id: "EZ - Data View",
    description: "Earlier chart project",
    title: "EZ - Data View",
    summary: "Customizable charts on the web — the project EZ2 Chart evolved from.",
    category: "Personal / Demos",
    imgSrc: "/projects/ez-charts.png",
    ctaText: "Live Demo",
    ctaText2: "Details",
    ctaLink: [
      "https://ezdataview.kbueno-studio.com/",
      "https://github.com/Kbueno1077/ezdataview",
    ],
    ctaTexts: ["Live Demo", "GitHub"],

    tech: ["React.js", "Next.js", "TypeScript", "Hero UI", "Charts", "Zustand"],
    imageClassSmall: "object-cover object-center scale-110",
    imageClassBig: "object-cover object-center",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            EZ Data View is the earlier chart builder that EZ2 Chart evolved
            from. Build and customize charts on the web with ease.
          </p>
          <br />{" "}
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
        </div>
      );
    },
  },

  {
    id: "Snappy Kit",
    title: "Snappy Kit",
    category: "Personal / Demos",
    first: "Personal Demos",
    imgSrc: "/projects/snappy-kit.png",
    description: "Independent product",
    summary:
      "Privacy-first image and diff toolkit that runs entirely in the browser.",
    ctaText: "Live Demo",
    ctaText2: "Details",
    ctaLink: "https://snappykit.kbueno-studio.com",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Web APIs"],
    imageClassSmall: "object-cover object-center",
    imageClassBig: "object-cover object-center",
    imageWellClass: "bg-black",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            Snappy Kit is a free, privacy-first toolkit for images and diffs:
            compress, resize, convert, crop, remove backgrounds, paint and erase,
            plus image and structured text diffs. Everything runs in the
            browser &mdash; files stay on your device.
          </p>
          <br />
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
          <br />
        </div>
      );
    },
  },

  {
    id: "Lumidraw",
    title: "Lumidraw",
    category: "Personal / Demos",
    imgSrc: "/projects/lumidraw.png",
    description: "Personal Project",
    ctaText: "Live Demo",
    ctaText2: "Details",
    ctaLink: "https://lumidraw.kbueno-studio.com/",
    tech: ["React.js", "TypeScript", "Canvas API"],
    imageClassSmall: "object-contain object-center bg-white",
    imageClassBig: "object-contain object-center bg-white",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            Lumidraw is a clone of Excalidraw, a simple whiteboard type of
            application. It provides an intuitive interface for creating
            diagrams, sketches, and drawings directly in the browser with a
            clean and minimal design.
          </p>
          <br />
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
          <br />
        </div>
      );
    },
  },

  {
    id: "Emilios Rankings",
    title: "Emilio's Rankings",
    category: "Personal / Demos",
    imgSrc: "/projects/emilios-rankings.png",
    description: "Personal Project",
    ctaText: "Live Demo",
    ctaText2: "Details",
    ctaLink: "https://emilios-rankings.vercel.app/es",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    imageClassSmall: "object-contain object-center",
    imageClassBig: "object-contain object-center",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            Rankings de Emilio is a Spanish-language showcase for video game
            rankings: highlights, scores, and short takes on standout titles
            &mdash; built as a small, fast site deployed on Vercel.
          </p>
          <br />
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
          <br />
        </div>
      );
    },
  },

  {
    id: "Trip Planner AI",
    description: "Personal Project",
    title: "Trip Planner AI",
    category: "Personal / Demos",
    imgSrc: "/logos/projects/tripplanner.svg",
    ctaText: "Live Demo",
    ctaText2: "Details",
    ctaLink: [
      "https://trip-planner.kbueno-studio.com/",
      "https://simple-trip-planner.kbueno-studio.com/",
      "https://github.com/Kbueno1077/trip-planner",
    ],
    ctaTexts: ["Live Demo", "Simple Demo", "GitHub"],

    tech: [
      "React.js",
      "Next.js",
      "TypeScript",
      "AI",
      "Vercel AI SDK",
      "Gemini",
      "Google Maps API",
      "Places API",
    ],
    imageClassSmall: "object-contain object-center p-2",
    imageClassBig: "object-contain object-center p-2",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            Trip Planner AI is a platform that lets you plan a trip with ease,
            built with React, Next.js, TypeScript, the Vercel AI SDK, and
            Gemini. It demonstrates LLM-driven itinerary generation, the Vercel
            AI SDK, and tight Google Maps / Places integration.
          </p>
          <br />{" "}
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
        </div>
      );
    },
  },

  {
    id: "Ai Sdk Playground",
    description: "Personal Project",
    title: "Ai Sdk Playground",
    category: "Personal / Demos",
    imgSrc: "/logos/projects/aisdk.png",
    ctaText: "Live Demo",
    ctaText2: "Details",
    ctaLink: [
      "https://ai-sdk.kbueno-studio.com/",
      "https://github.com/Kbueno1077/next-js-aisdk",
    ],
    ctaTexts: ["Live Demo", "GitHub"],

    tech: [
      "React.js",
      "Next.js",
      "TypeScript",
      "AI",
      "Vercel AI SDK",
      "Gemini",
      "OpenAI",
    ],
    imageClassSmall: "object-contain object-center bg-white",
    imageClassBig: "object-contain object-center bg-white",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            Ai Sdk Playground is a demo project showcasing how to use Vercel AI
            SDK to build AI-powered applications. It demonstrates simple
            integration with LLMs, Streaming Responses, AI Chat, Structured
            data, multi-modal, image generation, voice generation, voice
            transcription to tools, and more.
          </p>
          <br />{" "}
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
        </div>
      );
    },
  },

  {
    id: "Con10th",
    description: "Personal Project",
    title: "Con10th",
    category: "Personal / Demos",
    imgSrc: "/projects/con10th.svg",
    ctaText: "Live Demo",
    ctaText2: "Details",
    ctaLink: [
      "https://con10th.kbueno-studio.com/",
      "https://github.com/Kbueno1077/con10th",
    ],
    ctaTexts: ["Live Demo", "GitHub"],

    tech: [
      "React.js",
      "Next.js",
      "TypeScript",
      "AI",
      "Vercel AI SDK",
      "Gemini",
    ],
    imageClassSmall: "object-contain object-center bg-white",
    imageClassBig: "object-contain object-center bg-white",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            Con10th is a platform that turns ideas into engaging content in
            seconds. The AI-powered editor helps you create high-quality,
            original content for any purpose, demonstrating LLM integration and
            streaming generation with the Vercel AI SDK.
          </p>
          <br />{" "}
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
        </div>
      );
    },
  },

  {
    id: "FormMe",
    title: "FormMe",
    category: "Personal / Demos",
    imgSrc: "/projects/formMe.png",
    description: "Personal Project",
    ctaText: "Live Demo",
    ctaText2: "Details",
    ctaLink: [
      "https://form-me.kbueno-studio.com/",
      "https://github.com/Kbueno1077/formMe",
    ],
    ctaTexts: ["Live Demo", "GitHub"],
    tech: ["Svelte", "SvelteKit", "@skeleton.dev", "Firebase"],
    imageClassSmall: "object-contain object-center bg-white",
    imageClassBig: "object-contain object-center bg-white",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            Introducing FormMe, a streamlined solution for creating custom forms
            and unique URLs tailored for individual use. With FormMe, users can
            easily design bespoke forms, share a personalized link with one
            recipient. Perfect for single-respondent surveys, private feedback
            requests, or exclusive event registrations.
            <br />
            <br />
            As a web developer, I&apos;ve been hearing a lot of buzz around
            Svelte, a relatively new front-end framework that takes a different
            approach to building user interfaces. Intrigued by its promises of
            simplicity, performance, and a compelling component model, I&apos;ve
            decided to dive in and explore Svelte for this project.
          </p>
          <br />{" "}
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
        </div>
      );
    },
  },

  {
    id: "Todo - Doing - Done",
    title: "Todo - Doing - Done",
    category: "Personal / Demos",
    imgSrc: "/projects/todoLogo.png",
    description: "Personal Project",
    ctaText: "Live Demo",
    ctaText2: "Details",
    ctaLink: [
      "https://todo-doing-done.kbueno-studio.com/",
      "https://github.com/Kbueno1077/todo-doing-done",
    ],
    ctaTexts: ["Live Demo", "GitHub"],
    tech: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Zustand",
      "Supabase",
      "DaisyUI",
    ],
    imageClassSmall: "object-cover object-center scale-110",
    imageClassBig: "object-cover object-center",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            This project is a feature-rich project management board inspired by
            popular tools like Trello, Jira and Kanban. It is designed to help
            teams organize tasks, collaborate efficiently, and track progress in
            a visually intuitive manner.
          </p>
          <br />{" "}
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
        </div>
      );
    },
  },

  {
    id: "Weather-Cast",
    title: "Weather-Cast",
    category: "Personal / Demos",
    imgSrc: "/projects/weather-cast.png",
    description: "Personal Project",
    ctaText: "Live Demo",
    ctaText2: "Details",
    ctaLink: [
      "https://weather-cast.kbueno-studio.com",
      "https://github.com/Kbueno1077/weather-cast",
    ],
    ctaTexts: ["Live Demo", "GitHub"],
    tech: [
      "React.js",
      "Vite",
      "TypeScript",
      "TailwindCSS",
      "Zustand",
      "Tomorrows Weather API",
      "Leaflet",
    ],
    imageClassSmall: "object-contain object-center bg-[#B4C0C8]",
    imageClassBig: "object-contain object-center bg-[#B4C0C8]",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            A weather forecast application that allows users to view current
            weather conditions and forecasts for any location in the world.
            Features include a map view, detailed weather information
          </p>
          <br />
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
          <br />
        </div>
      );
    },
  },
  {
    id: "Storybook-Demo",
    title: "Storybook-Demo",
    category: "Personal / Demos",
    imgSrc: "/projects/storybook.svg",
    description: "Personal Project",
    ctaText: "Live Demo",
    ctaText2: "Details",
    ctaLink: [
      "https://storybook-demo.kbueno-studio.com/",
      "https://github.com/Kbueno1077/storybook-demo",
    ],
    ctaTexts: ["Live Demo", "GitHub"],
    tech: ["React.js", "Storybook", "TypeScript", "TailwindCSS"],
    imageClassSmall: "object-contain object-center p-2",
    imageClassBig: "object-contain object-center",
    content: (technologies: string[]) => {
      return (
        <div>
          <p>
            A demo project showcasing component development and documentation
            using Storybook. This project demonstrates best practices for
            building reusable UI components, including interactive
            documentation, different component states, and accessibility
            features. The demo includes examples of buttons, forms, cards and
            other common UI elements.
          </p>
          <br />
          <div>
            {technologies.map((tech, idx) => (
              <Fragment key={tech}>
                <span className="text-colorAccent">{tech}</span>
                {idx !== technologies.length - 1 && ", "}
              </Fragment>
            ))}{" "}
          </div>
          <br />
        </div>
      );
    },
  },
];
