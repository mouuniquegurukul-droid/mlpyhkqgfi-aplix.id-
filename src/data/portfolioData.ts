import { Project, Service, ToolCluster, ProcessStep, FaqItem, FilterCategory } from '../types';

export const PORTFOLIO_OWNER = {
  name: 'Mou Sengupta',
  bengaliName: 'মৌ সেনগুপ্ত',
  eyebrow: 'AI Creative Professional',
  title: 'AI Creative Solutions দিয়ে আপনার Brand-কে আরও শক্তিশালী করি',
  shortBio:
    'AI Graphic Design, AI Video Making, আধুনিক Website এবং Digital Marketing-এর সমন্বয়ে আপনার বিজনেসের জন্য তৈরি করি আন্তর্জাতিক মানের ভিজ্যুয়াল ও কার্যকরী ডিজিটাল সমাধান।',
  aboutLong:
    'আমি Mou Sengupta, একজন মাল্টি-স্কিলড AI Creative Professional। আধুনিক জেনারেটিভ এআই-এর গতি এবং অভিজ্ঞ হিউম্যান ডিজাইনের সূক্ষ্মতাকে একত্রিত করে আমি ব্র্যান্ড, ক্রিয়েটর ও বিজনেসের জন্য উচ্চমানের আর্টওয়ার্ক, ভিডিও বিজ্ঞাপন, রেসপনসিভ ওয়েবসাইট এবং ডিজিটাল মার্কেটিং স্ট্র্যাটেজি তৈরি করি। প্রতিটি প্রজেক্টে আমার লক্ষ্য কেবল ভিজ্যুয়াল নান্দনিকতা নয়, বরং আপনার ব্র্যান্ডের জন্য বাস্তব ব্যবসায়িক ফলাফল ও ক্লায়েন্ট এনকোয়ারি অর্জন করা।',
  photoUrl:
    'https://raw.githubusercontent.com/mouuniquegurukul-droid/My-photo-1/main/file_000000003bf48211a3d0c334fff0d14e.png',
  whatsappNumber: '+91 9383056369',
  whatsappUrl:
    'https://wa.me/919383056369?text=Hi%20Mou%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project%20with%20you.',
  email: 'mousenguptaudp1988@gmail.com',
  videoShowcaseUrl:
    'https://res.cloudinary.com/a3efqjsz/video/upload/v1786953757/FB_VID_4457351099662369731_1.mp4',
};

export const FILTER_CATEGORIES: FilterCategory[] = [
  'সব',
  'AI Graphic Design',
  'AI Video',
  'Website',
  'Digital Marketing',
];

// 4 Primary Services (25-40 words each)
export const CORE_SERVICES: Service[] = [
  {
    id: 'ai-graphic-design',
    number: '01',
    title: 'AI Graphic Design',
    bengaliTitle: 'এআই গ্রাফিক ডিজাইন',
    description:
      'সোশ্যাল মিডিয়া ক্রিয়েটিভ, বিজ্ঞাপন পোস্টার, প্রোডাক্ট ও প্যাকেজিং কনসেপ্ট আর্ট এবং ব্র্যান্ড ভিজ্যুয়াল—যা আপনার ব্র্যান্ডের প্রফেশনাল মান ও ভিজ্যুয়াল আকর্ষণ বহু গুণে বৃদ্ধি করে।',
    deliverables: [
      'Social Media Ad Creatives',
      'Product & Packaging Concept Art',
      'High-Resolution Brand Posters',
      'Campaign Visual Identity',
    ],
    tools: ['Midjourney', 'Stable Diffusion', 'Photoshop', 'Canva Pro'],
    iconName: 'Palette',
  },
  {
    id: 'ai-video-making',
    number: '02',
    title: 'AI Video Making',
    bengaliTitle: 'এআই ভিডিও মেকিং',
    description:
      'সিনেমাটিক প্রোডাক্ট কমার্শিয়াল, শর্ট-ফর্ম সোশ্যাল ভিডিও অ্যাড, মোশন গ্রাফিক্স এবং এআই-অ্যাসিস্টেড আধুনিক বিজ্ঞাপনী ভিজ্যুয়াল প্রোডাকশন যা দর্শকদের দৃষ্টি আকর্ষণ করে।',
    deliverables: [
      'Cinematic Commercial Video',
      'Short-Form Social Video Ads',
      'AI Product Motion Shots',
      'Video Script & Storyboarding',
    ],
    tools: ['Runway Gen-3', 'Luma Dream Machine', 'Premiere Pro', 'CapCut Pro'],
    iconName: 'Video',
  },
  {
    id: 'website-making',
    number: '03',
    title: 'Website Making',
    bengaliTitle: 'ওয়েবসাইট মেকিং',
    description:
      'হাই-কনভার্টিং ল্যান্ডিং পেজ, বিজনেস ও পোর্টফোলিও ওয়েবসাইট—যা সম্পূর্ণ মোবাইল রেসপনসিভ, দ্রুতগতির এবং আধুনিক ক্লিয়ার কোডিং স্ট্যান্ডার্ডে ডিজাইন ও ডেভেলপ করা।',
    deliverables: [
      'Responsive Landing Pages',
      'Modern Business Portfolios',
      'Interactive UI/UX Prototypes',
      'Clean Code Execution (React/Vite)',
    ],
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Figma', 'Vite'],
    iconName: 'Globe',
  },
  {
    id: 'digital-marketing',
    number: '04',
    title: 'Digital Marketing',
    bengaliTitle: 'ডিজিটাল মার্কেটিং',
    description:
      'ডিজিটাল ক্যাম্পেইন প্ল্যানিং, কন্টেন্ট ডিরেকশন, ক্রিয়েটিভ স্ট্র্যাটেজি এবং অনলাইন ব্র্যান্ড কমিউনিকেশন—যা সঠিক অডিয়েন্সের কাছে পৌঁছাতে এবং কার্যকর এনকোয়ারি তৈরি করতে সাহায্য করে।',
    deliverables: [
      'Digital Campaign Planning',
      'Creative Content Strategy',
      'Target Audience Research',
      'Ad Copywriting & Messaging',
    ],
    tools: ['ChatGPT', 'Gemini Pro', 'Meta Ads Planner', 'Google Analytics'],
    iconName: 'TrendingUp',
  },
];

// Verified Portfolio Projects
export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'vedix-ayurvedic-skincare',
    code: 'PROJ-01',
    title: 'Vedix Customized Ayurvedic Skincare Poster',
    category: 'AI Graphic Design',
    projectType: 'Concept Project / Spec Creative',
    clientOrIndustry: 'Ayurvedic Beauty & Wellness (Concept Spec)',
    description:
      'বেদিক্সের আয়ুর্বেদিক ফর্মুলেশনের জন্য তৈরি হাই-এন্ড 2:3 অ্যাডভার্টাইজিং মাস্টার পোস্টার ও 1:1 সোশ্যাল ক্রিয়েটিভ (কনসেপ্ট স্টাডি)।',
    goal: 'আয়ুর্বেদিক ভেষজ উপাদান এবং আধুনিক বিউটি রিচুয়ালের সমন্বয়ে প্রিমিয়াম ব্র্যান্ড নান্দনিকতা ফুটিয়ে তোলা।',
    scope: 'Creative Direction, AI Botanical Composition, Typography Grading, Ad Master Creation',
    focus: ['Botanical Composition', 'Ayurvedic Heritage', 'Color Harmony', 'Product Isolation'],
    artwork: {
      type: 'vedix',
      variant: 'master',
      title: 'Vedix Customized Ayurvedic Skincare Master Poster',
      subtitle: 'Pure Herbal Efficacy • Customized Daily Serum',
      badge: 'Concept Spec (2:3)',
      aspectRatio: 'portrait',
    },
    tools: ['Midjourney v6', 'Adobe Photoshop', 'Prompt Engineering', 'Color Lookup Studio'],
    deliverables: [
      '2:3 Ultra-HD Advertising Poster',
      '1:1 Instagram Square Showcase',
      'Herb & Botanical Layer Isolation',
      'Print-Ready Layout Spec',
    ],
    isFeatured: true,
    caseStudy: {
      problem:
        'সাধারণ স্কিনকেয়ার পোস্টারে ভেষজ উপাদানের সতেজতা ও প্রিমিয়াম লাক্সারি লুক একসাথে ফুটিয়ে তোলা অত্যন্ত জটিল ও সময়সাপেক্ষ।',
      strategy:
        'আয়ুর্বেদিক মেটেরিয়াল সাইকোলজি এবং সফট সানলিট স্টুডিও লাইটিং প্রম্পট আর্কিটেকচার নির্ধারণ করে ভেষজ উপাদানের প্রিমিয়াম টেক্সচার হাইলাইট করা হয়।',
      creation:
        'সেন্ট্রাল সিরাম বটলকে ঘিরে আমলকী, ব্রাহ্মী, জাফরান ও গোলাপ পাপড়ির সমন্বয়ে ভিজ্যুয়াল কম্পোজিশন ও নিখুঁত টাইপোগ্রাফিক হায়ারার্কি তৈরি করা হয়।',
      delivery:
        'হাই-রেজোলিউশন মাস্টার পোস্টার (2:3), সোশ্যাল ফিড ক্রিয়েটিভ (1:1), এবং ডিটেইলড লেয়ার স্পেসিফিকেশন।',
      result:
        'ইন্ডিপেন্ডেন্ট কনসেপ্ট আর্টওয়ার্ক হিসেবে উচ্চমানের বোটানিক্যাল ব্যালেন্স, কালার হারমোনি এবং প্রি-প্রেস লেআউট স্ট্যান্ডার্ড সফলভাবে বাস্তবায়িত।',
      clientOrIndustry: 'Ayurvedic Beauty & Wellness (Concept Spec)',
      toolsUsed: ['Midjourney v6', 'Adobe Photoshop', 'Prompt Architecture', 'Color Grading'],
      deliverables: [
        '2:3 Master Campaign Poster',
        '1:1 Social Feed Asset',
        'Detailed Color Hierarchy',
      ],
      galleryItems: [
        {
          title: 'Vedix Master Campaign Poster (2:3)',
          caption: 'Full vertical master advertising frame with botanical balance',
          type: 'vedix',
          variant: 'master',
          aspectRatio: 'portrait',
        },
        {
          title: 'Vedix Social Feed Square (1:1)',
          caption: 'Balanced square composition optimized for Instagram & Meta feeds',
          type: 'vedix',
          variant: 'detail',
          aspectRatio: 'square',
        },
      ],
    },
  },
  {
    id: 'nivea-bengali-skincare',
    code: 'PROJ-02',
    title: 'NIVEA Glowing Skin — Bengali Localized Creative',
    category: 'AI Graphic Design',
    projectType: 'Concept Project / Spec Creative',
    clientOrIndustry: 'Personal Care FMCG (Concept Spec)',
    description:
      'বাংলা আঞ্চলিক টেক্সট ও আইকনিক নিভিয়া ব্লু ব্র্যান্ড আইডেন্টিটির নিখুঁত মেলবন্ধনে তৈরি সোশ্যাল অ্যাড ক্রিয়েটিভ (কনসেপ্ট স্টাডি)।',
    goal: 'গ্লোবাল ব্র্যান্ড স্ট্যান্ডার্ড অক্ষুণ্ণ রেখে বাংলা টেক্সট ও আঞ্চলিক নান্দনিকতার প্রফেশনাল এক্সিকিউশন।',
    scope: 'Bengali Typography Layout, Brand Color Calibration, Clean Commercial Composition',
    focus: ['Bengali Typography', 'Iconic Blue Palette', 'Clean Commercial Lighting', 'Hydration Focus'],
    artwork: {
      type: 'nivea',
      variant: 'master',
      title: 'NIVEA Glowing Skin — Bengali Creative',
      subtitle: 'কোমল ও উজ্জ্বল ত্বকের অনুভূতি • ২৪ ঘণ্টা হাইড্রেশন',
      badge: 'Localized Spec (1:1)',
      aspectRatio: 'square',
    },
    tools: ['Stable Diffusion XL', 'Adobe Illustrator', 'Adobe Photoshop', 'Hind Siliguri Font System'],
    deliverables: [
      '1:1 Localized Social Ad Master',
      'High-Contrast Bengali Typography Layout',
      'Hydration Light-Splash Composition',
    ],
    isFeatured: true,
    caseStudy: {
      problem:
        'আন্তর্জাতিক ব্র্যান্ডের ভিজ্যুয়াল ফ্রেমওয়ার্কে বাংলা টেক্সট বসাতে গেলে প্রায়শই টাইপোগ্রাফিক ডিসব্যালেন্স ও লো-কোয়ালিটি লুক তৈরি হয়।',
      strategy:
        'আইকনিক নিভিয়া ব্লু (#0032A0) এবং সফট হোয়াইট ড্রপলেট গ্রিড বজায় রেখে হিন্দ শিলিগুড়ি টাইপোগ্রাফির হাই-কনট্রাস্ট লেআউট তৈরি করা হয়।',
      creation:
        'হাইড্রেটিং ময়েশ্চার ও পিওর ক্রিমের ব্যাকড্রপে নিখুঁত ব্র্যান্ড লোগো এবং বাংলা হেডলাইনের পারফেক্ট ভারসাম্য এনে তৈরি করা হয় ফাইনাল মাস্টার।',
      delivery:
        'সোশ্যাল মিডিয়া প্ল্যাটফর্মের জন্য অপ্টিমাইজড 1:1 অ্যাড ক্রিয়েটিভ ও ব্র্যান্ড কালার গাইডলাইন।',
      result:
        'আঞ্চলিক বাজারে বাংলা টাইপোগ্রাফি ও গ্লোবাল ব্র্যান্ড গাইডলাইনের পারফেক্ট মেলবন্ধনে একটি প্রফেশনাল সোশ্যাল মিডিয়া ক্রিয়েটিভ আর্টওয়ার্ক প্রস্তুত করা হয়েছে।',
      clientOrIndustry: 'Personal Care FMCG (Concept Spec)',
      toolsUsed: ['Stable Diffusion XL', 'Adobe Photoshop', 'Adobe Illustrator', 'Bengali Typography Suite'],
      deliverables: [
        '1:1 High-Resolution Social Creative',
        'Typography Vector Spec',
        'Brand Color Profile',
      ],
      galleryItems: [
        {
          title: 'NIVEA Bengali Localized Master (1:1)',
          caption: 'Clean, high-trust regional advertising creative with natural Bengali messaging',
          type: 'nivea',
          variant: 'master',
          aspectRatio: 'square',
        },
      ],
    },
  },
  {
    id: 'commercial-video-showcase',
    code: 'PROJ-03',
    title: 'Cinematic Commercial Advertisement Video',
    category: 'AI Video',
    projectType: 'Portfolio Video Production Spec',
    clientOrIndustry: 'Commercial Branding & Media',
    description:
      'এআই-জেনারেটেড সিনেমাটিক ভিজ্যুয়াল ও প্রফেশনাল মোশন এডিটিং-এর সমন্বয়ে তৈরি উচ্চমানের বিজ্ঞাপনী ভিডিও।',
    goal: 'কম্পিউটার ভিশন ও ভিডিও এআই-এর সমন্বয়ে কম সময়ে হাই-কনভার্টিং সিনেমাটিক কমার্শিয়াল প্রোডাকশন।',
    scope: 'AI Prompt Directing, Frame Interpolation, Dynamic Motion Editing, Audio Sync',
    focus: ['Cinematic Pacing', 'Camera Motion Directing', 'Color Consistency', '16:9 Frame Harmony'],
    artwork: {
      type: 'custom',
      variant: 'master',
      title: 'Cinematic Commercial Video Showcase',
      subtitle: 'Commercial Feed • 16:9 HD Broadcast Stream',
      badge: 'Video Production Spec',
      aspectRatio: 'landscape',
    },
    tools: ['Runway Gen-3', 'Luma Dream Machine', 'Adobe Premiere Pro', 'Cloudinary CDN'],
    deliverables: [
      '16:9 Full HD Commercial Stream',
      'Dynamic Audio-Visual Master',
      'Web-Optimized Streaming Embed',
    ],
    isFeatured: true,
    caseStudy: {
      problem:
        'প্রথাগত বিজ্ঞাপনী ভিডিও শুটিং অত্যন্ত ব্যয়বহুল ও সময়সাপেক্ষ, যা ছোট ও মাঝারি ব্যবসার পক্ষে নিয়মিত তৈরি করা অসম্ভব।',
      strategy:
        'লেটেস্ট জেনারেটিভ ভিডিও মডেলের মাধ্যমে প্রম্পট ও ক্যামেরা অ্যাঙ্গেল নিখুঁতভাবে নির্দেশনা দিয়ে সিনেমাটিক ফ্রেম তৈরি করা হয়।',
      creation:
        'মাল্টিপল ক্যামেরা মুভমেন্ট, কালার গ্রেডিং এবং মিউজিক বিট সিঙ্কিং-এর মাধ্যমে একটি সম্পূর্ণ বিজ্ঞাপনী ভিডিও রূপ দান করা হয়।',
      delivery:
        'ক্লাউডিনারি সিডিএন-এ হোস্ট করা 16:9 ব্রডকাস্ট কোয়ালিটি MP4 ফাইল এবং রেসপনসিভ প্লেয়ার ইন্টিগ্রেশন।',
      result:
        'ক্লাউডিনারি সিডিএন-এ হোস্ট করা স্মুথ প্লেব্যাক ও হাই-ডেফিনিশন 16:9 ব্রডকাস্ট কোয়ালিটির এআই-অ্যাসিস্টেড ভিডিও প্রোডাকশন সফলভাবে সম্পন্ন।',
      clientOrIndustry: 'Commercial Branding & Media',
      toolsUsed: ['Runway Gen-3', 'Adobe Premiere Pro', 'Cloudinary CDN', 'Prompt Directing'],
      deliverables: ['16:9 Full HD Video Master', 'Interactive Web Video Stream'],
      galleryItems: [
        {
          title: 'Commercial Video Frame (16:9)',
          caption: 'High-definition video ad showcase streaming from Cloudinary',
          type: 'custom',
          variant: 'master',
          aspectRatio: 'landscape',
        },
      ],
    },
  },
  {
    id: 'mamaearth-packaging-spec',
    code: 'PROJ-04',
    title: 'Mamaearth Tea Tree Ayurvedic Packaging & Dieline',
    category: 'AI Graphic Design',
    projectType: 'Concept Project / Spec Creative',
    clientOrIndustry: 'Natural Cosmetics FMCG (Concept Spec)',
    description:
      'মামাআর্থ টি ট্রি ফেস ওয়াশের জন্য তৈরি প্রিমিয়াম কার্টন ডাইলাইন ও 3:2 ল্যান্ডস্কেপ প্যাকেজিং লেআউট স্পেসিফিকেশন (কনসেপ্ট স্টাডি)।',
    goal: 'আয়ুর্বেদিক ও ক্লিনিক্যাল ফর্মুলেশনের ভারসাম্য বজায় রেখে আধুনিক সেলফ-রেডি প্যাকেজিং ডিজাইন করা।',
    scope: 'Packaging Dieline Architecture, Botanical Ingredient Isolation, Print Standards',
    focus: ['Packaging Dieline', 'FDA Text Hierarchy', 'Botanical Green Palette', 'Clean Typography'],
    artwork: {
      type: 'mamaearth',
      variant: 'carton',
      title: 'Mamaearth Tea Tree Packaging Spec',
      subtitle: 'Natural Anti-Acne Solution • Certified Toxin-Free',
      badge: 'Concept Dieline Spec (3:2)',
      aspectRatio: 'landscape',
    },
    tools: ['Midjourney v6', 'Adobe Illustrator', 'Adobe Photoshop', 'Packaging Studio'],
    deliverables: [
      '3:2 High-Resolution Packaging Overview',
      'Carton Dieline Spec Sheet',
      'Label & Ingredient Compliance Typography',
    ],
    isFeatured: false,
    caseStudy: {
      problem:
        'প্রোডাক্ট প্যাকেজিংয়ে তথ্যবহুল উপাদান তালিকা (Ingredients), ব্র্যান্ড গাইডলাইন এবং ভিজ্যুয়াল ফ্রেশনেসের সঠিক সমন্বয় আনা চ্যালেঞ্জিং।',
      strategy:
        'ন্যাচারাল টি ট্রি গ্রিন (#1B4D3E) ও ক্লিন হোয়াইট ডাইলাইনের মাধ্যমে রেগুলেশন ফ্রেন্ডলি ও কনজিউমার-অ্যাক্টিভ লেআউট প্ল্যান করা হয়।',
      creation:
        'ফ্রন্ট প্যানেল, ইনগ্রেডিয়েন্ট টেক্সট এবং নিমের সতেজ পাতার এআই কম্পোজিশন মিলিয়ে একটি সেলফ-রেডি প্যাকেজিং স্পেক তৈরি করা হয়।',
      delivery:
        'প্রিন্ট স্পেসিফিকেশন, ডাইলাইন লেআউট ও হাই-রেজোলিউশন ল্যান্ডস্কেপ প্যাকেজিং আর্টওয়ার্ক।',
      result:
        'সেলফ-রেডি কার্টন ডাইলাইন ও রেগুলেটরি টেক্সট হায়ারার্কি বজায় রেখে একটি বাস্তবসম্মত প্যাকেজিং আর্টওয়ার্ক ব্লুপ্রিন্ট প্রস্তুত।',
      clientOrIndustry: 'Natural Cosmetics FMCG (Concept Spec)',
      toolsUsed: ['Midjourney v6', 'Adobe Illustrator', 'Adobe Photoshop', 'Packaging Dieline Engine'],
      deliverables: ['3:2 Packaging Art Master', 'Dieline Blueprint', 'Botanical Color Profile'],
      galleryItems: [
        {
          title: 'Mamaearth Packaging Dieline Master (3:2)',
          caption: 'Complete shelf-ready packaging layout with regulatory text harmony',
          type: 'mamaearth',
          variant: 'carton',
          aspectRatio: 'landscape',
        },
      ],
    },
  },
  {
    id: 'modern-responsive-website',
    code: 'PROJ-05',
    title: 'High-Converting Business & Portfolio Frontend',
    category: 'Website',
    projectType: 'Production Web Project',
    clientOrIndustry: 'Professional Web & Creative Services',
    description:
      'ক্লিন কোড, দ্রুত লোডিং এবং অপ্টিমাইজড ইউজার এক্সপেরিয়েন্স সমৃদ্ধ আধুনিক সিঙ্গেল-পেজ রেসপনসিভ পোর্টফোলিও ওয়েবসাইট।',
    goal: 'ভিজিটরদের দ্রুত ক্লায়েন্ট এনকোয়ারিতে কনভার্ট করার জন্য পরিষ্কার ব্র্যান্ড হায়ারার্কি ও নিখুঁত মোবাইল পারফরম্যান্স তৈরি।',
    scope: 'UI/UX Architecture, Frontend Engineering, Bengali Typography Optimization, CRO Tuning',
    focus: ['Mobile-First 360px', 'Clean Architecture', 'Zero Layout Shift', 'Direct WhatsApp CRO'],
    artwork: {
      type: 'custom',
      variant: 'master',
      title: 'Responsive Web Experience',
      subtitle: 'Single Page Architecture • Modern UI/UX',
      badge: 'Web Engineering Spec',
      aspectRatio: 'landscape',
    },
    tools: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Motion'],
    deliverables: [
      'Fully Responsive Frontend Application',
      'Accessible Bengali Typography Baseline',
      'Integrated Video Stream & Filtering Engine',
    ],
    isFeatured: false,
    caseStudy: {
      problem:
        'অনেক ওয়েবসাইটে অতিরিক্ত জটিলতা ও ভারী গ্রাফিক্সের কারণে লোডিং স্পিড কমে যায় এবং ভিজিটররা বিভ্রান্ত হয়ে পেজ ছেড়ে চলে যান।',
      strategy:
        'হোয়াইট ও রয়্যাল ব্লু থিমের ক্লাসিক ভারসাম্য, অপ্টিমাইজড কম্পোনেন্ট আর্কিটেকচার এবং সরাসরি হোয়াটসঅ্যাপ সিটিএ ফানেল নির্ধারণ করা হয়।',
      creation:
        'রিঅ্যাক্ট ও টেলউইন্ডের সাহায্যে নিখুঁত রেসপনসিভ লেআউট, স্মার্ট ফিল্টারিং এবং স্পিডি লোডিং নিশ্চিত করে কোড তৈরি করা হয়।',
      delivery:
        'ক্লিন সোর্স কোড, লাইটওয়েট অ্যাসেট ডেলিভারি এবং ক্রস-ডিভাইস ভেরিফাইড ইউজার এক্সপেরিয়েন্স।',
      result:
        'মোবাইল ও ডেস্কটপ উভয় স্ক্রিনেই দ্রুত লোডিং, জিরো লেআউট শিফট এবং সম্পূর্ণ ফ্লুইড রেসপনসিভ ইউজার এক্সপেরিয়েন্স সফলভাবে কার্যকর করা হয়েছে।',
      clientOrIndustry: 'Professional Web & Creative Services',
      toolsUsed: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Cloudflare CDN'],
      deliverables: ['Production Web Source', 'Responsive Testing Suite', 'SEO Metadata Package'],
      galleryItems: [
        {
          title: 'Responsive Web Architecture',
          caption: 'Clean component structure with zero horizontal overflow',
          type: 'custom',
          variant: 'master',
          aspectRatio: 'landscape',
        },
      ],
    },
  },
  {
    id: 'digital-marketing-campaign-spec',
    code: 'PROJ-06',
    title: 'Integrated Multi-Channel Digital Campaign Strategy',
    category: 'Digital Marketing',
    projectType: 'Strategy Framework Spec',
    clientOrIndustry: 'E-Commerce & Digital Brands (Spec Plan)',
    description:
      'টার্গেট অডিয়েন্স রিসার্চ, বিজ্ঞাপনী কপিরাইটিং এবং সোশ্যাল ফানেল প্ল্যানিং-এর মাধ্যমে ব্র্যান্ড সচেতনতা ও সেলস ড্রাইভ করার পূর্ণাঙ্গ প্ল্যান।',
    goal: 'সঠিক মেসেজিং ও ভিজ্যুয়াল হুকের মাধ্যমে সোশ্যাল মিডিয়া প্ল্যাটফর্মে হাই-এনগেজমেন্ট ও লিড জেনারেশন।',
    scope: 'Audience Persona Mapping, Creative Hook Formats, Ad Funnel Structuring',
    focus: ['Audience Persona', 'Ad Funnel Logic', 'Copywriting & Hooks', 'Conversion Rate Optimization'],
    artwork: {
      type: 'custom',
      variant: 'master',
      title: 'Digital Campaign Funnel Spec',
      subtitle: 'Creative Strategy • Lead Generation Framework',
      badge: 'Marketing Strategy Spec',
      aspectRatio: 'landscape',
    },
    tools: ['ChatGPT', 'Gemini Pro', 'Meta Ads Planner', 'Notion Strategy Hub'],
    deliverables: [
      'Multi-Stage Ad Creative Direction',
      'Target Audience Funnel Blueprints',
      'Actionable Call-to-Action Framework',
    ],
    isFeatured: false,
    caseStudy: {
      problem:
        'সঠিক মার্কেটিং স্ট্র্যাটেজি ছাড়া সোশ্যাল মিডিয়ায় যেকোনো ভালো ডিজাইন বা ভিডিও কাঙ্ক্ষিত লিড ও সেলস এনে দিতে ব্যর্থ হয়।',
      strategy:
        'টপ-অফ-ফানেল অ্যাওয়ারনেস থেকে শুরু করে বটম-অফ-ফানেল ডিরেক্ট কনভার্শন পর্যন্ত প্রতিটি ধাপের জন্য স্পেসিফিক ক্রিয়েটিভ প্ল্যান তৈরি করা হয়।',
      creation:
        'অডিয়েন্স পেইন পয়েন্ট অ্যানালাইসিস, আকর্ষক বাংলা ও ইংরেজি হুকস এবং প্ল্যাটফর্ম-স্পেসিফিক ফরম্যাটিং তৈরি করা হয়।',
      delivery:
        'পূর্ণাঙ্গ ডিজিটাল ক্যাম্পেইন স্ট্র্যাটেজি ডকুমেন্ট এবং অ্যাকশনেবল ক্রিয়েটিভ ব্রিফ।',
      result:
        'টার্গেট অডিয়েন্স রিসার্চ, কপিরাইটিং ফ্রেমওয়ার্ক এবং সোশ্যাল ফানেল স্টেপস সমৃদ্ধ একটি কার্যকর ক্যাম্পেইন স্ট্র্যাটেজি গাইডলাইন চূড়ান্ত করা হয়েছে।',
      clientOrIndustry: 'E-Commerce & Digital Brands (Spec Plan)',
      toolsUsed: ['ChatGPT', 'Gemini Pro', 'Meta Ad Tools', 'Analytics Architecture'],
      deliverables: ['Campaign Strategy Doc', 'Audience Personas', 'Ad Copy Matrix'],
      galleryItems: [
        {
          title: 'Digital Campaign Funnel Blueprint',
          caption: 'Step-by-step audience acquisition and engagement model',
          type: 'custom',
          variant: 'master',
          aspectRatio: 'landscape',
        },
      ],
    },
  },
];

// Tools & Skills Clusters (5 Clean Categories)
export const TOOL_CLUSTERS: ToolCluster[] = [
  {
    id: 'ai-prompting',
    category: 'AI & Prompting',
    bengaliTitle: 'এআই ও প্রম্পট ইঞ্জিনিয়ারিং',
    tools: [
      { name: 'Midjourney v6', description: 'Photo-real art & ad composition' },
      { name: 'Stable Diffusion XL', description: 'ControlNet & precise asset generation' },
      { name: 'ChatGPT (GPT-4o)', description: 'Creative strategy & copy directing' },
      { name: 'Gemini Pro', description: 'Multi-modal analysis & structuring' },
      { name: 'Google AI Studio', description: 'Rapid workflow prototyping' },
    ],
  },
  {
    id: 'design-post',
    category: 'Design & Post-Production',
    bengaliTitle: 'গ্রাফিক ডিজাইন ও ফাইনাল আর্ট',
    tools: [
      { name: 'Adobe Photoshop', description: 'Color grading, retouching & isolation' },
      { name: 'Adobe Illustrator', description: 'Vector typography & packaging specs' },
      { name: 'Canva Pro', description: 'Rapid social creative assembly' },
      { name: 'Figma', description: 'UI layouts & responsive wireframing' },
    ],
  },
  {
    id: 'video-motion',
    category: 'Video & Motion',
    bengaliTitle: 'ভিডিও মেকিং ও মোশন',
    tools: [
      { name: 'Runway Gen-3 Alpha', description: 'Cinematic AI video generation' },
      { name: 'Luma Dream Machine', description: 'Realistic dynamic camera motion' },
      { name: 'Adobe Premiere Pro', description: 'Timeline editing, pacing & audio sync' },
      { name: 'CapCut Pro', description: 'Fast short-form ad delivery' },
    ],
  },
  {
    id: 'web-frontend',
    category: 'Web & Development',
    bengaliTitle: 'ওয়েবসাইট ও ফ্রন্টএন্ড',
    tools: [
      { name: 'React 19', description: 'Modern component-driven web apps' },
      { name: 'TypeScript', description: 'Type-safe scalable code structure' },
      { name: 'Tailwind CSS', description: 'Mobile-first responsive design' },
      { name: 'Vite', description: 'Blazing-fast build & asset pipeline' },
    ],
  },
  {
    id: 'marketing-analytics',
    category: 'Marketing & Strategy',
    bengaliTitle: 'মার্কেটিং ও স্ট্র্যাটেজি',
    tools: [
      { name: 'Meta Campaign Planning', description: 'Audience & ad creative alignment' },
      { name: 'Creative Content Strategy', description: 'High-converting hook creation' },
      { name: 'Conversion Optimization (CRO)', description: 'User-journey friction reduction' },
      { name: 'Audience Persona Mapping', description: 'Target market psychology' },
    ],
  },
];

// 5-Step Work Process
export const WORK_PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Brief',
    bengaliTitle: 'ব্রিফ ও লক্ষ্য নির্ধারণ',
    description:
      'আপনার বিজনেসের লক্ষ্য, টার্গেট অডিয়েন্স এবং প্রজেক্টের সুনির্দিষ্ট চাহিদা বিস্তারিত বুঝে নেওয়া।',
    keyOutputs: ['প্রজেক্ট গোল ডকুমেন্টেশন', 'টার্গেট অডিয়েন্স প্রোফাইল', 'ডেলিভারেবল স্কোপ নির্ধারণ'],
  },
  {
    step: '02',
    title: 'Strategy',
    bengaliTitle: 'ক্রিয়েটিভ স্ট্র্যাটেজি',
    description:
      'সঠিক ভিজ্যুয়াল স্টাইল, এআই টুল নির্বাচন, কালার প্যালেট এবং ডিজিটাল অ্যাপ্রোচ সুনির্দিষ্টভাবে নির্ধারণ।',
    keyOutputs: ['ভিজ্যুয়াল মুডবোর্ড', 'প্রম্পট আর্কিটেকচার প্ল্যান', 'টাইমলাইন ফাইনাল'],
  },
  {
    step: '03',
    title: 'Creation',
    bengaliTitle: 'ডিজাইন, ভিডিও ও ডেভেলপমেন্ট',
    description:
      'এআই-এর দ্রুতগতির জেনারেশন এবং হিউম্যান ফিনিশিং-এর মাধ্যমে প্রিমিয়াম আর্টওয়ার্ক, ভিডিও বা ওয়েবসাইট তৈরি।',
    keyOutputs: ['মাস্টার ক্রিয়েটিভ জেনারেশন', 'ভিডিও/ওয়েব আর্কিটেকচার', 'হাই-রেজোলিউশন প্রোডাকশন'],
  },
  {
    step: '04',
    title: 'Review',
    bengaliTitle: 'রিভিউ ও রিফাইনমেন্ট',
    description:
      'আপনার সুনির্দিষ্ট ফিডব্যাক গ্রহণ করে প্রতিটি ডিটেইল, টাইপোগ্রাফি ও কালার নিখুঁতভাবে পলিশ করা।',
    keyOutputs: ['ফিডব্যাক ইনকর্পোরেশন', 'কোয়ালিটি ও ডিটেইল চেকিং', 'ফাইনাল প্রিভিউ অ্যাপ্রুভাল'],
  },
  {
    step: '05',
    title: 'Delivery',
    bengaliTitle: 'ফাইনাল ডেলিভারি ও সাপোর্ট',
    description:
      'ব্যবহারের জন্য প্রস্তুত হাই-রেজোলিউশন ফাইল, অপ্টিমাইজড ভিডিও বা লাইভ ওয়েব অ্যাসেট বুঝিয়ে দেওয়া।',
    keyOutputs: ['প্রিন্ট/সোশ্যাল রেডি ফাইলস', 'সোর্স অ্যাসেটস', 'পোস্ট-ডেলিভারি গাইডেন্স'],
  },
];

// FAQs (6 Direct, Factual Questions)
export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'আপনি মূলত কোন কোন সার্ভিসে কাজ করেন?',
    answer:
      'আমি প্রধানত চারটি সার্ভিসে কাজ করি: AI Graphic Design (সোশ্যাল অ্যাড, প্রোডাক্ট ও প্যাকেজিং আর্ট), AI Video Making (সিনেমাটিক কমার্শিয়াল ও সোশ্যাল ভিডিও), Website Making (রেসপনসিভ ল্যান্ডিং পেজ ও পোর্টফোলিও) এবং Digital Marketing (ক্যাম্পেইন ও কনটেন্ট স্ট্র্যাটেজি)।',
    category: 'সার্ভিস',
  },
  {
    id: 'faq-2',
    question: 'একটি প্রজেক্ট শুরু করার জন্য কী কী তথ্য প্রয়োজন?',
    answer:
      'আপনার ব্র্যান্ড বা প্রোডাক্টের নাম, কী ধরনের কাজ করতে চান (ডিজাইন, ভিডিও, ওয়েবসাইট বা মার্কেটিং), টার্গেট অডিয়েন্স এবং কোনো পছন্দের রেফারেন্স বা মেসেজ থাকলে তা জানালেই কাজ শুরু করা সম্ভব।',
    category: 'প্রসেস',
  },
  {
    id: 'faq-3',
    question: 'AI Graphic Design ও Video—দুটোই কি একসাথে প্যাকেজ হিসেবে করা যায়?',
    answer:
      'হ্যাঁ, অবশ্যই। অনেক ব্র্যান্ড তাদের ক্যাম্পেইনের জন্য স্ট্যাটিক পোস্টারের পাশাপাশি শর্ট ভিডিও বিজ্ঞাপন চান। আমি একই ভিজ্যুয়াল থিম ধরে দুটি সার্ভিসই একসাথে সরবরাহ করি।',
    category: 'সার্ভিস',
  },
  {
    id: 'faq-4',
    question: 'তৈরি করা ওয়েবসাইটগুলো কি সব ডিভাইসে (Mobile/Desktop) সুন্দরভাবে কাজ করবে?',
    answer:
      'হ্যাঁ, প্রতিটি ওয়েবসাইট সম্পূর্ণ মোবাইল-ফার্স্ট ও রেসপনসিভ কোডিং স্ট্যান্ডার্ডে তৈরি করা হয়, যাতে ৩৬০ পিক্সেল মোবাইল স্ক্রিন থেকে শুরু করে বড় ডেস্কটপ মনিটরেও কোনো টেক্সট বা লেআউট না ভাঙে।',
    category: 'ওয়েবসাইট',
  },
  {
    id: 'faq-5',
    question: 'একটি প্রজেক্ট সম্পন্ন করতে সাধারণত কত সময় লাগে?',
    answer:
      'প্রজেক্টের পরিধি ও জটিলতার ওপর সময় নির্ভর করে। সাধারণ সোশ্যাল ডিজাইন ১-২ দিন, সিনেমাটিক ভিডিও ৩-৫ দিন এবং কাস্টম ওয়েবসাইট সাধারণত ৫-৭ দিনের মধ্যে ডেলিভারি দেওয়া হয়। বিস্তারিত টাইমলাইন আলোচনার মাধ্যমে চূড়ান্ত করা হয়।',
    category: 'টাইমলাইন',
  },
  {
    id: 'faq-6',
    question: 'আপনার সাথে প্রজেক্ট নিয়ে কীভাবে যোগাযোগ করব?',
    answer:
      'খুবই সহজ—ওয়েবসাইটের "Project নিয়ে কথা বলুন" বাটনে ক্লিক করে সরাসরি WhatsApp (+91 9383056369)-এ মেসেজ দিন অথবা mousenguptaudp1988@gmail.com-এ ইমেইল করুন। আমি দ্রুত রেসপন্স করব।',
    category: 'যোগাযোগ',
  },
];
