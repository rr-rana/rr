export type Testimonial = {
  id: string;
  name: string;
  project: string;
  country?: string;
  date?: string;
  rating: number;
  featured?: boolean;
  review: string[];
};

// Transcribed from the supplied client reviews. Featured reviews appear first.
export const testimonials: Testimonial[] = [
  {
    id: "lily-portal",
    name: "Lily Santiago",
    project: "Website Code and Development",
    date: "2026-10-02",
    rating: 5,
    featured: true,
    review: [
      "Absolutely outstanding work! I could not be happier with the experience or the final result. He built our portal exactly how I envisioned it and honestly exceeded my expectations.",
      "From the very beginning, he listened carefully to every request and took the time to understand exactly what I wanted. He followed our brand design, colors, style, and overall feel perfectly, so the finished portal looks like it was truly built specifically for our business.",
      "What really stood out to me was his attention to detail and willingness to go above and beyond. He did not simply complete a list of requirements. He took our ideas and turned them into a polished, professional, and functional portal that came out even better than I imagined.",
      "Communication was excellent throughout the entire project. He was responsive, patient, easy to work with, and very quick when it came to making updates. As we approached our launch, I had several last-minute changes and adjustments, and he worked quickly to get everything updated and ready. Most importantly, he finished the project on time and helped make sure we were prepared to launch when planned.",
      "He also understands both the front-end design and back-end functionality, which made the entire process so much easier. It is difficult to find someone who can understand the technical side of a project while also respecting the branding, design, and user experience, but he was able to do both extremely well.",
      "I have worked with freelancers before, and this was easily one of my best experiences. I will not be looking for anyone else for future development work. He is officially my go-to person for both front-end and back-end needs.",
      "If you are considering hiring him, I highly recommend it. He is talented, reliable, responsive, detail-oriented, and genuinely cares about delivering a great final product. He listened to everything we asked for, over-delivered, stayed on schedule, and created exactly what we needed.",
      "100% recommend, and I will absolutely be working with him again!",
    ],
  },
  {
    id: "lily-shopify",
    name: "Lily Santiago",
    project: "Website Code and Development",
    date: "2026-08-26",
    rating: 5,
    featured: true,
    review: [
      "Finding Masud has truly been a blessing! From the very beginning, he has gone above and beyond to bring my website ideas to life.",
      "On my previous website, Masud helped me expand and customize sections, build a completely custom portal, and create functionality that genuinely impressed me. He developed several custom features on both the front and back end and even revamped my entire blog platform from scratch. What I appreciated most was that he was able to solve problems creatively without relying on additional apps or creating unnecessary ongoing expenses. If I had an idea or a challenge, he found a way to make it work.",
      "So, naturally, when it was time to build my newest website, there was no question about who I wanted to work with—and once again, HE DID AN AWESOME JOB!",
      "Masud took the time to listen to everything we wanted, including the overall look, feel, functionality, and color scheme we had envisioned, and he turned those ideas into a beautiful, custom Shopify website. He also added several custom features that allowed us to accomplish what we needed without having to purchase and maintain multiple additional apps. This not only saved us money but also made the website more streamlined and efficient.",
      "What really sets Masud apart is his patience, creativity, problem-solving skills, and willingness to go the extra mile. He doesn't just build what you ask for—he takes the time to understand what you're trying to accomplish and finds the best way to make it happen.",
      "Masud is an absolute GODSEND, and I am beyond grateful that I found him! I have every intention of continuing to work with him as our business grows, and I sincerely hope the day comes when I'll have the opportunity to bring him on full-time.",
      "Thank you, Masud, for your incredible work, dedication, and for consistently turning our ideas into reality. I will ALWAYS sing your praises and recommend you to anyone looking for someone who can truly deliver!",
      "Thank you, Masud—you are the BEST! 🙌 🎉",
    ],
  },
  {
    id: "ramon-sales-screen",
    name: "Ramon",
    country: "Mexico",
    project: "Rediseño Pantalla de Ventas",
    rating: 5,
    review: ["Very good work"],
  },
  {
    id: "former-client-responsive-app",
    name: "Former Client (inactive)",
    project: "One page responsive web app",
    rating: 5,
    review: [
      "Masud Rana is the best he is not only a good person but also a very skilled and talented individual. Will hire him again and again for different tasks. On time ✅ Within budget ✅ Brotherly behaviour ✅ You will get everything from him. Thanks Masud Rana for your quality work.",
    ],
  },
  {
    id: "sunilkumar-company-website",
    name: "Sunilkumar",
    country: "India",
    project: "Company website development",
    rating: 3.6,
    review: [
      "He is not a designer but developer, has shown professionalism and was patient with our corrections.",
    ],
  },
  {
    id: "joel-react-form",
    name: "Joel",
    country: "Cameroon",
    project: "React form development",
    rating: 5,
    review: [
      "Very good React developer and patient with changes. Totally recommend!",
    ],
  },
  {
    id: "aryeh-masud-project",
    name: "Aryeh",
    country: "United States",
    project: "Project for Masud R.",
    rating: 5,
    review: ["very fast and professional"],
  },
  {
    id: "mhmad-page-update",
    name: "Mhmad",
    country: "Israel",
    project: "Page updates",
    rating: 5,
    review: ["good work bro"],
  },
  {
    id: "mhmad-website-edits",
    name: "Mhmad",
    country: "Israel",
    project: "Website edits",
    rating: 5,
    review: ["good person good job"],
  },
  {
    id: "aryeh-link-form",
    name: "Aryeh",
    country: "United States",
    project: "Build a form to generate a link",
    rating: 5,
    review: ["good communication"],
  },
  {
    id: "abu-contact-form",
    name: "Abu",
    country: "United Kingdom",
    project: "Pop-up contact form",
    rating: 5,
    review: ["Thanks you for a very quick service"],
  },
  {
    id: "vasanth-ux",
    name: "Vasanth Kumar",
    country: "India",
    project: "Contest for UX of fallov.com",
    rating: 5,
    review: ["Loved working with him. Good job, Masud!"],
  },
];
