export type RouteView =
  | 'home'
  | 'about'
  | 'services'
  | 'breast-surgery'
  | 'piles-treatment'
  | 'laparoscopic-surgery'
  | 'blogs'
  | 'journals'
  | 'gallery'
  | 'contact'
  | 'privacy-policy'
  | 'not-found';

export const SITE_URL = 'https://profdrsadia.com';
export const DOCTOR_PORTRAIT_URL = 'https://lh3.googleusercontent.com/d/1xAxp0z7c53MA6c2J6f4dGWEizdVMY9aw';

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  ogType?: 'website' | 'article' | 'profile';
  robots?: string;
  breadcrumbs: { name: string; path: string }[];
}

export interface BlogEeatMeta {
  id: number;
  slug: string;
  publishedDate: string;
  updatedDate: string;
  reviewedBy: string;
  references: { label: string; org: string; url: string }[];
  seoTitle: string;
  seoDescription: string;
}

export const BLOG_EEAT_META: Record<number, BlogEeatMeta> = {
  1: {
    id: 1,
    slug: 'breast-lump-causes-and-treatment',
    publishedDate: '2025-01-15',
    updatedDate: '2026-10-12',
    reviewedBy: 'Prof. Dr. Sadia Armin Khan, MBBS (DMC), FCPS (Surgery), MRCS (Edin), FMAS (India)',
    seoTitle: 'Breast Lump Causes & Care | Prof. Dr. Sadia Armin Khan',
    seoDescription:
      'Learn what causes a breast lump, warning signs to watch for, and when to consult a female breast surgeon in Dhaka for clinical breast evaluation.',
    references: [
      {
        label: 'Breast Lumps: Causes & Clinical Evaluation',
        org: 'National Health Service (NHS), UK',
        url: 'https://www.nhs.uk/conditions/breast-lump/'
      },
      {
        label: 'Non-Cancerous Breast Conditions',
        org: 'American Cancer Society',
        url: 'https://www.cancer.org/cancer/types/breast-cancer/non-cancerous-breast-conditions.html'
      }
    ]
  },
  2: {
    id: 2,
    slug: 'breast-cancer-diagnosis-tests',
    publishedDate: '2025-02-02',
    updatedDate: '2026-10-12',
    reviewedBy: 'Prof. Dr. Sadia Armin Khan, MBBS (DMC), FCPS (Surgery), MRCS (Edin), FMAS (India)',
    seoTitle: 'Breast Cancer Diagnosis Tests | Dr. Sadia Armin Khan',
    seoDescription:
      'Overview of triple assessment tests for breast cancer detection including clinical breast exam, ultrasound, mammogram, MRI, and biopsy in Dhaka.',
    references: [
      {
        label: 'Breast Cancer Fact Sheet & Early Diagnosis',
        org: 'World Health Organization (WHO)',
        url: 'https://www.who.int/news-room/fact-sheets/detail/breast-cancer'
      },
      {
        label: 'Tests for Breast Cancer Screening & Diagnosis',
        org: 'National Cancer Institute (NIH)',
        url: 'https://www.cancer.gov/types/breast/patient/breast-screening-pdq'
      }
    ]
  },
  3: {
    id: 3,
    slug: 'breast-infection-and-abscess',
    publishedDate: '2025-02-18',
    updatedDate: '2026-10-12',
    reviewedBy: 'Prof. Dr. Sadia Armin Khan, MBBS (DMC), FCPS (Surgery), MRCS (Edin), FMAS (India)',
    seoTitle: 'Breast Infection & Abscess Care | Dr. Sadia Armin Khan',
    seoDescription:
      'Recognize symptoms of mastitis and breast abscess, including redness, pain, and fever, and learn safe medical and surgical drainage care options in Dhaka.',
    references: [
      {
        label: 'Mastitis & Breast Abscess Clinical Overview',
        org: 'National Health Service (NHS), UK',
        url: 'https://www.nhs.uk/conditions/mastitis/'
      },
      {
        label: 'Breast Infection & Lactation Care Guidance',
        org: 'Centers for Disease Control and Prevention (CDC)',
        url: 'https://www.cdc.gov/breastfeeding/breastfeeding-special-circumstances/maternal-or-infant-illnesses/mastitis.html'
      }
    ]
  },
  4: {
    id: 4,
    slug: 'piles-symptoms-and-treatment',
    publishedDate: '2025-03-04',
    updatedDate: '2026-10-12',
    reviewedBy: 'Prof. Dr. Sadia Armin Khan, MBBS (DMC), FCPS (Surgery), MRCS (Edin), FMAS (India)',
    seoTitle: 'Piles Symptoms & Treatment | Prof. Dr. Sadia Armin Khan',
    seoDescription:
      'Understand piles (hemorrhoids) symptoms, rectal bleeding warning signs, dietary care, and modern surgical treatment in Dhaka with a female specialist.',
    references: [
      {
        label: 'Hemorrhoids: Symptoms, Causes & Treatments',
        org: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK)',
        url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/hemorrhoids'
      },
      {
        label: 'Piles (Haemorrhoids) Guidance',
        org: 'National Health Service (NHS), UK',
        url: 'https://www.nhs.uk/conditions/piles-haemorrhoids/'
      }
    ]
  },
  5: {
    id: 5,
    slug: 'gallbladder-stone-symptoms-and-treatment',
    publishedDate: '2025-03-20',
    updatedDate: '2026-10-12',
    reviewedBy: 'Prof. Dr. Sadia Armin Khan, MBBS (DMC), FCPS (Surgery), MRCS (Edin), FMAS (India)',
    seoTitle: 'Gallbladder Stones & Surgery | Dr. Sadia Armin Khan',
    seoDescription:
      'Guide to gallstone symptoms, upper abdominal pain, and laparoscopic cholecystectomy options with an experienced laparoscopic surgeon in Dhaka.',
    references: [
      {
        label: 'Gallstones: Overview & Laparoscopic Treatment',
        org: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK)',
        url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/gallstones'
      },
      {
        label: 'Gallbladder Removal (Laparoscopic Cholecystectomy) Patient Info',
        org: 'Society of American Gastrointestinal and Endoscopic Surgeons (SAGES)',
        url: 'https://www.sages.org/publications/patient-information/patient-information-for-laparoscopic-gallbladder-removal-cholecystectomy-from-sages/'
      }
    ]
  }
};

export interface DedicatedServiceContent {
  id: 'breast-surgery' | 'piles-treatment' | 'laparoscopic-surgery';
  path: string;
  deptValue: string;
  h1En: string;
  h1Bn: string;
  kickerEn: string;
  kickerBn: string;
  introEn: string;
  introBn: string;
  overviewEn: string;
  overviewBn: string;
  conditionsEn: { title: string; desc: string }[];
  conditionsBn: { title: string; desc: string }[];
  symptomsEn: string[];
  symptomsBn: string[];
  treatmentsEn: { step: string; title: string; desc: string }[];
  treatmentsBn: { step: string; title: string; desc: string }[];
  faqs: { qEn: string; qBn: string; aEn: string; aBn: string }[];
  relatedBlogIds: number[];
}

export const DEDICATED_SERVICES: Record<'breast-surgery' | 'piles-treatment' | 'laparoscopic-surgery', DedicatedServiceContent> = {
  'breast-surgery': {
    id: 'breast-surgery',
    path: '/breast-surgery',
    deptValue: 'Breast Surgery',
    kickerEn: 'Female Breast Surgeon in Dhaka, Bangladesh',
    kickerBn: 'ব্রেস্ট সার্জারি বিশেষজ্ঞ — ঢাকা, বাংলাদেশ',
    h1En: 'Breast Surgery & Evaluation in Dhaka',
    h1Bn: 'ব্রেস্ট সার্জারি ও স্তন রোগ চিকিৎসা — ঢাকা',
    introEn:
      'Professor Dr. Sadia Armin Khan provides confidential, evidence-based breast evaluation and breast surgery in Dhaka, Bangladesh. As a senior female surgeon with MBBS (DMC), FCPS (Surgery), MRCS (Edin), and FMAS (India), she offers calm, patient-centered care for women experiencing breast lumps, pain, infections, or screening concerns.',
    introBn:
      'অধ্যাপক ডা. সাদিয়া আরমিন খান ঢাকা, বাংলাদেশে স্তন সংক্রান্ত বিভিন্ন সমস্যার আধুনিক ও প্রমাণভিত্তিক সার্জিক্যাল সেবা প্রদান করেন। MBBS (DMC), FCPS (Surgery), MRCS (Edin) এবং FMAS (India) ডিগ্রিধারী একজন অভিজ্ঞ নারী সার্জন হিসেবে তিনি সম্পূর্ণ গোপনীয়তা ও আন্তরিকতার সাথে ব্রেস্ট লাম্প, ব্যথা ও ইনফেকশনের চিকিৎসা দিয়ে থাকেন।',
    overviewEn:
      'Most breast symptoms—including benign cysts, fibroadenomas, and mastitis—are non-cancerous, yet timely clinical evaluation is essential to achieve an accurate diagnosis. Consultations follow structured triple-assessment principles combining detailed clinical breast examination, targeted ultrasound or mammography review, and image-guided needle biopsy only when clinically indicated.',
    overviewBn:
      'স্তনের অধিকাংশ চাকা বা ব্যথাই সাধারণত ক্যান্সার নয়; সিস্ট, ফাইব্রোএডেনোমা বা সংক্রমণের কারণেও হতে পারে। তবে সঠিক রোগ নির্ণয়ের জন্য সময়মতো বিশেষজ্ঞ সার্জনের পরামর্শ নেওয়া জরুরি। ক্লিনিক্যাল পরীক্ষা, আল্ট্রাসাউন্ড বা ম্যামোগ্রাম এবং প্রয়োজনে বায়োপসির মাধ্যমে সঠিক চিকিৎসা পরিকল্পনা করা হয়।',
    conditionsEn: [
      {
        title: 'Breast Lump & Fibroadenoma',
        desc: 'Clinical assessment, observation planning, or tissue-preserving excision for benign solid breast lumps and cysts.'
      },
      {
        title: 'Mastitis & Breast Abscess',
        desc: 'Targeted antibiotic management, ultrasound-guided needle aspiration, or gentle surgical drainage for painful breast infections.'
      },
      {
        title: 'Nipple Discharge & Mastalgia',
        desc: 'Structured diagnostic evaluation for cyclical or persistent breast pain and abnormal nipple discharge.'
      },
      {
        title: 'Early Breast Lesion Screening & Biopsy Guidance',
        desc: 'Diagnostic coordination using core needle biopsy, mammography, and multidisciplinary surgical planning when required.'
      }
    ],
    conditionsBn: [
      {
        title: 'স্তনের চাকা ও ফাইব্রোএডেনোমা',
        desc: 'স্তনের নিরীহ টিউমার, সিস্ট বা চাকার সঠিক পরীক্ষা, ফলো-আপ অথবা প্রয়োজনে নিরাপদ অপারেশন।'
      },
      {
        title: 'ম্যাস্টাইটিস ও ব্রেস্ট অ্যাবসেস',
        desc: 'স্তনের সংক্রমণ বা ফোঁড়ার ক্ষেত্রে অ্যান্টিবায়োটিক, নিডল অ্যাসপিরেশন কিংবা নিরাপদ ড্রেইনেজ চিকিৎসা।'
      },
      {
        title: 'নিপল ডিসচার্জ ও স্তনে ব্যথা',
        desc: 'স্তনে দীর্ঘস্থায়ী ব্যথা বা নিপল দিয়ে অস্বাভাবিক তরল/রক্ত বের হওয়ার কারণ নির্ণয় ও চিকিৎসা।'
      },
      {
        title: 'ব্রেস্ট স্ক্রিনিং ও বায়োপসি নির্দেশনা',
        desc: 'সন্দেহজনক পরিবর্তনের ক্ষেত্রে আল্ট্রাসাউন্ড, ম্যামোগ্রাম ও কোর বায়োপসির মাধ্যমে নির্ভুল রোগ নির্ণয়।'
      }
    ],
    symptomsEn: [
      'A new, persistent lump or thickening in the breast or underarm',
      'Changes in breast size, contour, or skin dimpling',
      'Nipple retraction, scaling, or bloody/unusual nipple discharge',
      'Localized redness, warmth, swelling, or fever suggesting infection',
      'Persistent non-cyclical breast tenderness requiring evaluation'
    ],
    symptomsBn: [
      'স্তন বা বগলের নিচে নতুন কোনো চাকা বা গুটি অনুভব করা',
      'স্তনের আকার, আকৃতি বা ত্বকে গর্তের মতো পরিবর্তন দেখা দেওয়া',
      'নিপল ভেতরের দিকে ঢুকে যাওয়া বা অস্বাভাবিক তরল/রক্ত বের হওয়া',
      'স্তনে লালচে ভাব, গরম অনুভূত হওয়া, ফোলা বা জ্বর আসা',
      'দীর্ঘস্থায়ী বা অস্বাভাবিক স্তনে ব্যথা অনুভব করা'
    ],
    treatmentsEn: [
      {
        step: '01',
        title: 'Private Clinical Breast Examination',
        desc: 'Performed by Professor Dr. Sadia Armin Khan in a respectful, female-led clinical setting at Dhanmondi.'
      },
      {
        step: '02',
        title: 'Targeted Imaging & Diagnostic Confirmation',
        desc: 'Review of breast ultrasound, mammography, or tissue biopsy reports to clearly distinguish benign vs. complex conditions.'
      },
      {
        step: '03',
        title: 'Individualized Medical or Surgical Plan',
        desc: 'Clear discussion of watchful observation, medical therapy, needle aspiration, or tissue-conserving breast surgery based on clinical findings.'
      }
    ],
    treatmentsBn: [
      {
        step: '01',
        title: 'গোপনীয়তায় ক্লিনিক্যাল ব্রেস্ট পরীক্ষা',
        desc: 'ধানমন্ডি চেম্বারে অধ্যাপক ডা. সাদিয়া আরমিন খানের তত্ত্বাবধানে নিরাপদ ও সম্মানজনক পরিবেশে পরীক্ষা।'
      },
      {
        step: '02',
        title: 'ডায়াগনস্টিক ইমেজিং ও বায়োপসি মূল্যায়ন',
        desc: 'আল্ট্রাসাউন্ড, ম্যামোগ্রাম ও বায়োপসি রিপোর্ট বিশ্লেষণ করে সঠিক অবস্থা নির্ধারণ।'
      },
      {
        step: '03',
        title: 'রোগী-কেন্দ্রিক চিকিৎসা ও সার্জারি পরিকল্পনা',
        desc: 'ওষুধ, অ্যাসপিরেশন কিংবা প্রয়োজন অনুযায়ী নিরাপদ সার্জারি ও নিয়মিত ফলো-আপ পরামর্শ।'
      }
    ],
    faqs: [
      {
        qEn: 'Does every breast lump mean breast cancer?',
        qBn: 'স্তনের সব চাকা বা গুটি কি ক্যান্সার?',
        aEn: 'No. Most breast lumps evaluated in clinics are benign conditions such as fibroadenomas, cysts, or inflammatory changes. However, any new or persistent lump should be examined promptly by a qualified breast surgeon.',
        aBn: 'না। স্তনের অধিকাংশ চাকাই নিরীহ বা বিনাইন (যেমন ফাইব্রোএডেনোমা, সিস্ট বা ইনফেকশন)। তবে নিশ্চিত হওয়ার জন্য যেকোনো নতুন চাকা বিশেষজ্ঞ সার্জনকে দিয়ে পরীক্ষা করানো জরুরি।'
      },
      {
        qEn: 'Are female assistants available during breast examinations in Dhaka?',
        qBn: 'ঢাকা চেম্বারে ব্রেস্ট পরীক্ষার সময় কি নারী সহকারী উপস্থিত থাকেন?',
        aEn: 'Yes. All consultations are led personally by female surgeon Prof. Dr. Sadia Armin Khan with female clinical assistance to maintain complete privacy and comfort.',
        aBn: 'হ্যাঁ। অভিজ্ঞ নারী সার্জন অধ্যাপক ডা. সাদিয়া আরমিন খানের তত্ত্বাবধানে এবং নারী সহকারীর উপস্থিতিতে সম্পূর্ণ গোপনীয়তা বজায় রেখে পরীক্ষা করা হয়।'
      },
      {
        qEn: 'What reports should I bring to a breast surgery consultation?',
        qBn: 'ব্রেস্ট কনসালটেশনে আসার সময় কোন রিপোর্টগুলো সঙ্গে আনতে হবে?',
        aEn: 'Bring any previous breast ultrasound, mammogram, FNAC/biopsy reports, prescriptions, and blood test reports if already performed. If you have no prior tests, initial tests will be advised after clinical examination.',
        aBn: 'আগে করা কোনো ব্রেস্ট আল্ট্রাসাউন্ড, ম্যামোগ্রাম, এফএনএসি বা বায়োপসি রিপোর্ট এবং পূর্বের প্রেসক্রিপশন থাকলে সঙ্গে আনুন। কোনো পরীক্ষা না করা থাকলে ক্লিনিক্যাল পরীক্ষার পর প্রয়োজনীয় পরামর্শ দেওয়া হবে।'
      }
    ],
    relatedBlogIds: [1, 2, 3]
  },
  'piles-treatment': {
    id: 'piles-treatment',
    path: '/piles-treatment',
    deptValue: 'Piles & Colorectal Surgery',
    kickerEn: 'Female Piles & Colorectal Specialist in Dhaka',
    kickerBn: 'পাইলস ও কলোরেক্টাল চিকিৎসা — ঢাকা, বাংলাদেশ',
    h1En: 'Piles Treatment & Colorectal Care in Dhaka',
    h1Bn: 'পাইলস চিকিৎসা ও কলোরেক্টাল সার্জারি — ঢাকা',
    introEn:
      'Many women hesitate to discuss hemorrhoids (piles), anal fissures, or perianal discomfort due to privacy concerns. Professor Dr. Sadia Armin Khan offers dignified, female-led evaluation and modern piles treatment in Dhaka, Bangladesh—focusing on accurate diagnosis, conservative relief first, and low-pain surgical options when needed.',
    introBn:
      'অনেক নারীই সংকোচের কারণে পাইলস (অর্শ), এনাল ফিশার বা ফিস্টুলার সমস্যা নিয়ে চিকিৎসকের শরণাপন্ন হতে দ্বিধা করেন। অধ্যাপক ডা. সাদিয়া আরমিন খান ঢাকায় সম্পূর্ণ গোপনীয়তা ও সহানুভূতির সাথে পাইলস ও কলোরেক্টাল সমস্যার আধুনিক এবং কম ব্যথাদায়ক চিকিৎসা প্রদান করেন।',
    overviewEn:
      'Rectal bleeding, itching, or pain during bowel movements may result from internal or external piles, anal fissures, fistulas, or other colorectal conditions. Accurate clinical diagnosis ensures proper management—ranging from dietary fiber optimization and medication in early stages to modern surgical care for advanced or persistent cases.',
    overviewBn:
      'পায়খানার সময় রক্ত যাওয়া বা মলদ্বারে ব্যথার পেছনে পাইলস ছাড়াও এনাল ফিশার, ফিস্টুলা বা অন্যান্য কলোরেক্টাল কারণ থাকতে পারে। সঠিক পরীক্ষার মাধ্যমে প্রাথমিক পর্যায়ে ওষুধ ও খাদ্যাভ্যাস পরিবর্তন এবং জটিল ক্ষেত্রে আধুনিক সার্জারির মাধ্যমে চিকিৎসা নির্ধারণ করা হয়।',
    conditionsEn: [
      {
        title: 'Internal & External Piles (Hemorrhoids)',
        desc: 'Comprehensive grading and individualized treatment for Grade I–IV hemorrhoids causing bleeding or prolapse.'
      },
      {
        title: 'Anal Fissure',
        desc: 'Medical soothing regimens, bowel regulation, and gentle surgical options for chronic painful tears.'
      },
      {
        title: 'Perianal Abscess & Fistula',
        desc: 'Careful anatomical evaluation and definitive surgical management for recurring perianal infections and tracts.'
      },
      {
        title: 'Colorectal Bleeding & Bowel Habit Evaluation',
        desc: 'Diagnostic screening to ensure rectal bleeding is properly evaluated rather than assumed to be routine piles.'
      }
    ],
    conditionsBn: [
      {
        title: 'ইন্টারনাল ও এক্সটারনাল পাইলস (অর্শ)',
        desc: 'রক্তপাত বা মাংসপিণ্ড বের হয়ে আসার ধাপ অনুযায়ী ওষুধ কিংবা আধুনিক সার্জিক্যাল চিকিৎসা।'
      },
      {
        title: 'এনাল ফিশার',
        desc: 'মলত্যাগের সময় তীব্র ব্যথা বা জ্বালাপোড়া কমাতে সঠিক ওষুধ, খাদ্যাভ্যাস ও প্রয়োজনীয় চিকিৎসা।'
      },
      {
        title: 'পেরিএনাল অ্যাবসেস ও ফিস্টুলা',
        desc: 'মলদ্বারের পাশে ফোঁড়া বা ফিস্টুলার নির্ভুল পরীক্ষা ও আধুনিক সার্জিক্যাল সমাধান।'
      },
      {
        title: 'পায়ুপথে রক্তপাত ও মলত্যাগের পরিবর্তন',
        desc: 'রক্তপাতের প্রকৃত কারণ নির্ণয়ে নির্ভরযোগ্য ডায়াগনস্টিক মূল্যায়ন ও পরামর্শ।'
      }
    ],
    symptomsEn: [
      'Bright red painless bleeding noticed during or after bowel movements',
      'Swelling, lump, or prolapse around the anal area',
      'Sharp pain during or after passing stool (common in anal fissure)',
      'Persistent itching, mucus discharge, or perianal irritation',
      'Localized tenderness, swelling, or pus discharge near the anus'
    ],
    symptomsBn: [
      'পায়খানার সময় বা পরে উজ্জ্বল লাল রক্ত যাওয়া',
      'মলদ্বারের চারপাশে ফোলা ভাব বা মাংসপিণ্ডের মতো অনুভূত হওয়া',
      'মলত্যাগের সময় বা পরে তীব্র ব্যথা ও জ্বালাপোড়া',
      'মলদ্বারে চুলকানি, অস্বস্তি বা মিউকাস নিঃসরণ',
      'পায়ুপথের পাশে ফোলা বা পুঁজ পড়া'
    ],
    treatmentsEn: [
      {
        step: '01',
        title: 'Respectful Diagnostic Evaluation',
        desc: 'Gentle, private clinical examination to distinguish piles from fissure, fistula, or other causes of bleeding.'
      },
      {
        step: '02',
        title: 'Conservative & Dietary Management',
        desc: 'Early-stage piles and fissures frequently respond well to fiber guidance, hydration, sitz baths, and targeted medications.'
      },
      {
        step: '03',
        title: 'Modern Surgical Care When Indicated',
        desc: 'For persistent or prolapsed piles, evidence-based surgical techniques prioritize comfort, sphincter preservation, and steady recovery.'
      }
    ],
    treatmentsBn: [
      {
        step: '01',
        title: 'গোপনীয় ও সংবেদনশীল পরীক্ষা',
        desc: 'রোগীর অস্বস্তি কমিয়ে পাইলস, ফিশার নাকি ফিস্টুলা—তা সঠিকভাবে নির্ণয় করা।'
      },
      {
        step: '02',
        title: 'ওষুধ ও জীবনযাত্রা নির্দেশনা',
        desc: 'প্রাথমিক পর্যায়ে আঁশযুক্ত খাবার, পর্যাপ্ত পানি, সিটজ বাথ ও ওষুধের মাধ্যমে উপশম।'
      },
      {
        step: '03',
        title: 'প্রয়োজনে আধুনিক ও কম ব্যথার সার্জারি',
        desc: 'জটিল বা দীর্ঘমেয়াদী পাইলসে আধুনিক সার্জিক্যাল পদ্ধতিতে নিরাপদ চিকিৎসা ও দ্রুত সুস্থতা।'
      }
    ],
    faqs: [
      {
        qEn: 'Does piles always require surgery?',
        qBn: 'পাইলস হলেই কি অপারেশন করাতে হয়?',
        aEn: 'No. Early-stage hemorrhoids (Grade I and many Grade II cases) are often managed effectively with dietary adjustments, stool softeners, and medical care. Surgery is considered mainly for persistent bleeding, prolapse, or advanced stages.',
        aBn: 'না। প্রাথমিক ধাপের পাইলস অধিকাংশ সময়ই সঠিক খাদ্যাভ্যাস, পর্যাপ্ত পানি ও ওষুধের মাধ্যমে ভালো থাকে। কেবল দীর্ঘমেয়াদী বা জটিল ধাপের ক্ষেত্রে সার্জারির পরামর্শ দেওয়া হয়।'
      },
      {
        qEn: 'Can I consult a female surgeon for piles treatment in Dhaka?',
        qBn: 'ঢাকায় পাইলস চিকিৎসার জন্য কি নারী সার্জনের পরামর্শ নেওয়া যায়?',
        aEn: 'Yes. Professor Dr. Sadia Armin Khan sees patients Saturday to Thursday (6:00 PM – 9:00 PM) at Popular Diagnostic Centre Ltd., Dhanmondi, providing comfortable female-surgeon-led colorectal care.',
        aBn: 'হ্যাঁ। অধ্যাপক ডা. সাদিয়া আরমিন খান পপুলার ডায়াগনস্টিক সেন্টার, ধানমন্ডিতে শনি থেকে বৃহস্পতিবার সন্ধ্যা 6:00 PM – 9:00 PM পর্যন্ত রোগী দেখেন।'
      },
      {
        qEn: 'Is every rectal bleeding symptom caused by piles?',
        qBn: 'পায়খানার সাথে রক্ত যাওয়া মানেই কি পাইলস?',
        aEn: 'Not always. Anal fissures, polyps, infections, or other colorectal conditions can also cause rectal bleeding. A proper clinical evaluation is important before starting self-medication.',
        aBn: 'সবসময় নয়। এনাল ফিশার, পলিপ, ইনফেকশন বা বৃহদন্ত্রের অন্যান্য সমস্যার কারণেও রক্তপাত হতে পারে। তাই নিজে নিজে ওষুধ না খেয়ে সঠিক পরীক্ষা করানো উচিত।'
      }
    ],
    relatedBlogIds: [4]
  },
  'laparoscopic-surgery': {
    id: 'laparoscopic-surgery',
    path: '/laparoscopic-surgery',
    deptValue: 'Laparoscopic Surgery',
    kickerEn: 'FMAS Certified Laparoscopic Surgeon in Dhaka',
    kickerBn: 'অ্যাডভান্সড ল্যাপারোস্কোপিক সার্জারি — ঢাকা, বাংলাদেশ',
    h1En: 'Laparoscopic (Keyhole) Surgery in Dhaka',
    h1Bn: 'ল্যাপারোস্কোপিক সার্জারি — ঢাকা, বাংলাদেশ',
    introEn:
      'Professor Dr. Sadia Armin Khan is an experienced laparoscopic surgeon in Bangladesh holding a Fellowship in Minimal Access Surgery (FMAS, India) alongside MBBS (DMC), FCPS (Surgery), and MRCS (Edin). She performs minimally invasive keyhole procedures in Dhaka for gallstones, appendicitis, and hernias with focus on surgical safety and faster patient recovery.',
    introBn:
      'অধ্যাপক ডা. সাদিয়া আরমিন খান বাংলাদেশের একজন দক্ষ ল্যাপারোস্কোপিক সার্জন। MBBS (DMC), FCPS (Surgery), MRCS (Edin) এবং FMAS (India) প্রশিক্ষণপ্রাপ্ত এই বিশেষজ্ঞ পিত্তথলির পাথর, অ্যাপেন্ডিসাইটিস ও হার্নিয়াসহ বিভিন্ন পেটের সার্জারিতে আধুনিক মিনিম্যালি ইনভেসিভ পদ্ধতি ব্যবহার করেন।',
    overviewEn:
      'Laparoscopic ("keyhole") surgery uses specialized micro-instruments and a high-definition camera inserted through tiny abdominal incisions instead of a large open cut. When clinically suitable, this minimally invasive approach reduces tissue trauma, post-operative discomfort, wound complications, and hospital length of stay.',
    overviewBn:
      'ল্যাপারোস্কোপিক সার্জারিতে পেট বড় করে না কেটে ছোট ছিদ্রের মাধ্যমে ক্যামেরা ও সূক্ষ্ম যন্ত্র ব্যবহার করে অপারেশন সম্পন্ন করা হয়। রোগীর শারীরিক অবস্থা উপযোগী হলে এই পদ্ধতিতে অপারেশন-পরবর্তী ব্যথা কম হয়, দাগ ছোট থাকে এবং রোগী দ্রুত স্বাভাবিক জীবনে ফিরতে পারেন।',
    conditionsEn: [
      {
        title: 'Gallstones & Gallbladder Disease (Laparoscopic Cholecystectomy)',
        desc: 'Keyhole removal of symptomatic gallstones causing upper abdominal pain, nausea, or recurrent biliary colic.'
      },
      {
        title: 'Appendicitis (Laparoscopic Appendectomy)',
        desc: 'Minimally invasive surgical management for acute or recurrent appendicitis with quick post-op mobilization.'
      },
      {
        title: 'Abdominal Wall & Inguinal Hernia Repair',
        desc: 'Individualized evaluation of umbilical, incisional, and groin hernias using laparoscopic or open surgical repair as safest.'
      },
      {
        title: 'Diagnostic Laparoscopy & General Abdominal Surgery',
        desc: 'Thorough clinical assessment for selected unexplained chronic abdominal symptoms requiring surgical evaluation.'
      }
    ],
    conditionsBn: [
      {
        title: 'পিত্তথলির পাথর (ল্যাপারোস্কোপিক কোলেসিস্টেক্টমি)',
        desc: 'পিত্তথলির পাথর বা প্রদাহের জন্য ছোট ছিদ্রের মাধ্যমে নিরাপদ ল্যাপারোস্কোপিক অপারেশন।'
      },
      {
        title: 'অ্যাপেন্ডিসাইটিস (ল্যাপারোস্কোপিক অ্যাপেনডেক্টমি)',
        desc: 'অ্যাপেন্ডিসাইটিসের আধুনিক মিনিম্যালি ইনভেসিভ সার্জারি ও দ্রুত আরোগ্য সহায়তা।'
      },
      {
        title: 'হার্নিয়া রিপেয়ার',
        desc: 'নাভির, কুঁচকির বা অপারেশন-পরবর্তী হার্নিয়ার অবস্থা অনুযায়ী ল্যাপারোস্কোপিক বা নিরাপদ সার্জারি।'
      },
      {
        title: 'ডায়াগনস্টিক ল্যাপারোস্কোপি ও জেনারেল সার্জারি',
        desc: 'দীর্ঘমেয়াদী বা জটিল পেটের সমস্যার নির্ভুল সার্জিক্যাল মূল্যায়ন ও পরামর্শ।'
      }
    ],
    symptomsEn: [
      'Sharp or cramping pain in the upper right abdomen, especially after fatty meals',
      'Nausea, vomiting, bloating, or pain radiating to the back or shoulder',
      'Right lower abdominal pain with fever or loss of appetite (appendicitis signs)',
      'Noticeable bulge in the abdomen or groin that worsens on standing or coughing',
      'Previous ultrasound showing symptomatic gallstones requiring surgical advice'
    ],
    symptomsBn: [
      'তৈলাক্ত বা ভারী খাবার খাওয়ার পর পেটের ডান পাশের ওপরের দিকে ব্যথা',
      'বমি বমি ভাব, গ্যাস বা ব্যথা পিঠ ও ডান কাঁধের দিকে ছড়িয়ে যাওয়া',
      'তলপেটের ডান দিকে ব্যথা, জ্বর বা ক্ষুধামন্দা',
      'পেটে বা কুঁচকিতে ফোলা ভাব যা দাঁড়ালে বা কাশি দিলে বাড়ে',
      'আল্ট্রাসাউন্ড রিপোর্টে পিত্তথলির পাথর শনাক্ত হওয়া'
    ],
    treatmentsEn: [
      {
        step: '01',
        title: 'Diagnostic & Pre-Operative Assessment',
        desc: 'Detailed review of abdominal ultrasound/CT findings and anesthesia fitness checks prior to scheduling surgery.'
      },
      {
        step: '02',
        title: 'Minimally Invasive Keyhole Procedure',
        desc: 'Executed with FMAS-trained laparoscopic precision through tiny ports to minimize surgical stress.'
      },
      {
        step: '03',
        title: 'Structured Recovery & Follow-Up',
        desc: 'Early mobilization, dietary transition guidance, and scheduled chamber follow-up in Dhanmondi.'
      }
    ],
    treatmentsBn: [
      {
        step: '01',
        title: 'ডায়াগনস্টিক ও প্রি-অপারেটিভ যাচাই',
        desc: 'আল্ট্রাসাউন্ড/সিটি রিপোর্ট ও অ্যানেস্থেশিয়া ফিটনেস পরীক্ষা পর্যালোচনা।'
      },
      {
        step: '02',
        title: 'ছোট ছিদ্রের ল্যাপারোস্কোপিক সার্জারি',
        desc: 'FMAS প্রশিক্ষণপ্রাপ্ত সার্জনের তত্ত্বাবধানে আধুনিক মিনিম্যালি ইনভেসিভ পদ্ধতিতে অপারেশন।'
      },
      {
        step: '03',
        title: 'দ্রুত সুস্থতা ও ফলো-আপ কেয়ার',
        desc: 'খাদ্যাভ্যাস নির্দেশনা, ক্ষতের যত্ন এবং ধানমন্ডি চেম্বারে পরবর্তী ফলো-আপ পরামর্শ।'
      }
    ],
    faqs: [
      {
        qEn: 'How long is hospital stay after laparoscopic gallbladder surgery?',
        qBn: 'ল্যাপারোস্কোপিক গলব্লাডার সার্জারির পর হাসপাতালে কতদিন থাকতে হয়?',
        aEn: 'In uncomplicated elective cases such as laparoscopic cholecystectomy, patients typically stay in the hospital for 24 to 48 hours depending on post-operative recovery and surgeon assessment.',
        aBn: 'জটিলতাবিহীন ল্যাপারোস্কোপিক কোলেসিস্টেক্টমির পর সাধারণত রোগীর অবস্থা অনুযায়ী ২৪ থেকে ৪৮ ঘণ্টা হাসপাতালে থাকার প্রয়োজন হয়।'
      },
      {
        qEn: 'Do all gallstones require laparoscopic surgery?',
        qBn: 'পিত্তথলিতে পাথর থাকলেই কি অপারেশন করাতে হয়?',
        aEn: 'Not always. Asymptomatic gallstones are evaluated individually, while symptomatic stones causing pain, inflammation, or biliary risk are usually advised for laparoscopic gallbladder removal to prevent complications.',
        aBn: 'সব ক্ষেত্রে নয়। উপসর্গহীন পাথরের ক্ষেত্রে চিকিৎসক অবস্থা পর্যবেক্ষণ করতে পারেন; তবে ব্যথা, প্রদাহ বা জটিলতার ঝুঁকি থাকলে ল্যাপারোস্কোপিক অপারেশনের পরামর্শ দেওয়া হয়।'
      },
      {
        qEn: 'Who is eligible for keyhole laparoscopic surgery?',
        qBn: 'কারা ল্যাপারোস্কোপিক সার্জারির জন্য উপযোগী?',
        aEn: 'Most patients with gallstones, appendicitis, or hernias qualify for laparoscopic surgery. Your surgeon reviews prior abdominal surgeries, cardiac/respiratory fitness, and scan results to recommend the safest approach.',
        aBn: 'অধিকাংশ পিত্তথলির পাথর, অ্যাপেন্ডিসাইটিস ও হার্নিয়ার রোগীই ল্যাপারোস্কোপির উপযোগী। পূর্ববর্তী অপারেশন ও শারীরিক ফিটনেস পরীক্ষা করে নিরাপদ পদ্ধতি নির্ধারণ করা হয়।'
      }
    ],
    relatedBlogIds: [5]
  }
};

export const STATIC_ROUTES_META: Record<Exclude<RouteView, 'not-found'>, RouteSeoMeta> = {
  home: {
    path: '/',
    title: 'Best Female Surgeon in Dhaka | Prof. Dr. Sadia Armin Khan',
    description:
      'Consult Prof. Dr. Sadia Armin Khan (MBBS, FCPS, MRCS, FMAS), senior female surgeon in Dhaka for Breast Surgery, Piles Treatment & Laparoscopic Surgery.',
    ogType: 'website',
    breadcrumbs: [{ name: 'Home', path: '/' }]
  },
  about: {
    path: '/about',
    title: 'About Prof. Dr. Sadia Armin Khan | Senior Female Surgeon',
    description:
      'Biography, MBBS (DMC), FCPS, MRCS (Edin), FMAS credentials, hospital roles & patient FAQs of senior female surgeon Prof. Dr. Sadia Armin Khan in Dhaka.',
    ogType: 'profile',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' }
    ]
  },
  services: {
    path: '/services',
    title: 'Surgical Services in Dhaka | Prof. Dr. Sadia Armin Khan',
    description:
      'Specialized surgical care in Dhaka: Breast Surgery, Breast Abscess Care, Piles Treatment, Colorectal & Laparoscopic Surgery by Prof. Dr. Sadia Armin Khan.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' }
    ]
  },
  'breast-surgery': {
    path: '/breast-surgery',
    title: 'Breast Surgeon in Dhaka | Prof. Dr. Sadia Armin Khan',
    description:
      'Female breast surgeon in Dhaka for breast lump evaluation, fibroadenoma, mastitis, breast abscess & breast surgery at Popular Diagnostic Centre, Dhanmondi.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Breast Surgery', path: '/breast-surgery' }
    ]
  },
  'piles-treatment': {
    path: '/piles-treatment',
    title: 'Piles Treatment in Dhaka | Prof. Dr. Sadia Armin Khan',
    description:
      'Confidential female-led piles treatment in Dhaka for hemorrhoids, anal fissure, fistula & colorectal care by Prof. Dr. Sadia Armin Khan at Dhanmondi.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Piles Treatment', path: '/piles-treatment' }
    ]
  },
  'laparoscopic-surgery': {
    path: '/laparoscopic-surgery',
    title: 'Laparoscopic Surgeon in Dhaka | Prof. Dr. Sadia Armin Khan',
    description:
      'Laparoscopic surgery in Bangladesh by FMAS-trained Prof. Dr. Sadia Armin Khan for gallstones, appendicitis & hernia with small incisions & fast recovery.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Laparoscopic Surgery', path: '/laparoscopic-surgery' }
    ]
  },
  blogs: {
    path: '/blogs',
    title: 'Surgical Health Blogs | Prof. Dr. Sadia Armin Khan',
    description:
      'Medically reviewed bilingual patient guides on breast lumps, breast cancer tests, mastitis, piles symptoms, and gallstones by Prof. Dr. Sadia Armin Khan.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Health Blogs', path: '/blogs' }
    ]
  },
  journals: {
    path: '/journals',
    title: 'Surgical Research Journals | Prof. Dr. Sadia Armin Khan',
    description:
      'Peer-reviewed surgical research publications & clinical studies on nipple discharge and surgery by Prof. Dr. Sadia Armin Khan in Bangladesh.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Journals', path: '/journals' }
    ]
  },
  gallery: {
    path: '/gallery',
    title: 'Clinical & Academic Gallery | Prof. Dr. Sadia Armin Khan',
    description:
      'Explore clinical chamber portraits, medical student mentoring, and surgical teaching activities of Prof. Dr. Sadia Armin Khan in Dhaka, Bangladesh.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Gallery', path: '/gallery' }
    ]
  },
  contact: {
    path: '/contact',
    title: 'Contact & Appointment Dhaka | Dr. Sadia Armin Khan',
    description:
      'Book an appointment at Popular Diagnostic Centre, Room 503, House 16, Road 2, Dhanmondi, Dhaka. Hours: Sat–Thu 6:00 PM–9:00 PM. Call +880 1779-224452.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact & Appointment', path: '/contact' }
    ]
  },
  'privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy & Disclaimer | Dr. Sadia Armin Khan',
    description:
      'Patient privacy commitment and medical information disclaimer for Prof. Dr. Sadia Armin Khan’s official surgical practice website in Dhaka, Bangladesh.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' }
    ]
  }
};

export function resolveRouteFromPathname(rawPathname: string): {
  view: RouteView;
  blogSlug: string | null;
} {
  let clean = rawPathname.trim();
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.slice(0, -1);
  }
  const lower = clean.toLowerCase();

  if (lower === '' || lower === '/' || lower === '/index.php' || lower === '/index.html') {
    return { view: 'home', blogSlug: null };
  }
  if (lower === '/about' || lower === '/about.php') return { view: 'about', blogSlug: null };
  if (lower === '/services' || lower === '/services.php') return { view: 'services', blogSlug: null };
  if (lower === '/breast-surgery') return { view: 'breast-surgery', blogSlug: null };
  if (lower === '/piles-treatment') return { view: 'piles-treatment', blogSlug: null };
  if (lower === '/laparoscopic-surgery') return { view: 'laparoscopic-surgery', blogSlug: null };
  if (lower === '/blogs' || lower === '/blogs.php') return { view: 'blogs', blogSlug: null };
  if (lower.startsWith('/blogs/')) {
    const slug = clean.slice('/blogs/'.length).replace(/\/+$/, '');
    const matched = Object.values(BLOG_EEAT_META).find((b) => b.slug === slug);
    if (matched) return { view: 'blogs', blogSlug: matched.slug };
    return { view: 'not-found', blogSlug: null };
  }
  if (lower === '/journals' || lower === '/journals.php') return { view: 'journals', blogSlug: null };
  if (lower === '/gallery' || lower === '/gallery.php') return { view: 'gallery', blogSlug: null };
  if (lower === '/contact' || lower === '/contact.php') return { view: 'contact', blogSlug: null };
  if (lower === '/privacy-policy' || lower === '/privacy-policy.php') return { view: 'privacy-policy', blogSlug: null };

  return { view: 'not-found', blogSlug: null };
}

export function buildPhysicianEntity() {
  return {
    '@type': ['Physician', 'Person'],
    '@id': `${SITE_URL}/#physician`,
    name: 'Professor Dr. Sadia Armin Khan',
    alternateName: [
      'Prof. Dr. Sadia Armin Khan',
      'অধ্যাপক ডা. সাদিয়া আরমিন খান'
    ],
    description:
      'Senior Female Surgeon and Professor (CC) in the Department of Surgery at Holy Family Red Crescent Medical College Hospital, specializing in Breast Surgery, Piles Treatment, Colorectal Surgery, and Laparoscopic Surgery in Dhaka, Bangladesh.',
    url: SITE_URL,
    image: DOCTOR_PORTRAIT_URL,
    telephone: '+8801779224452',
    jobTitle: 'Professor (CC), Department of Surgery',
    medicalSpecialty: [
      'Surgery',
      'Breast Surgery',
      'Colorectal Surgery',
      'Laparoscopic Surgery'
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'MBBS (DMC)',
        recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Dhaka Medical College' }
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'FCPS (Surgery)',
        recognizedBy: { '@type': 'Organization', name: 'Bangladesh College of Physicians and Surgeons' }
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'membership',
        name: 'MRCS (Edin)',
        recognizedBy: { '@type': 'Organization', name: 'Royal College of Surgeons of Edinburgh' }
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'fellowship',
        name: 'FMAS (India)',
        recognizedBy: { '@type': 'Organization', name: 'Fellowship in Minimal Access Surgery' }
      }
    ],
    affiliation: {
      '@type': 'Hospital',
      name: 'Holy Family Red Crescent Medical College Hospital',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Dhaka',
        addressCountry: 'BD'
      }
    },
    worksFor: {
      '@id': `${SITE_URL}/#clinic`
    },
    sameAs: ['https://www.facebook.com/sadiaarmindr/']
  };
}

export function buildClinicEntity() {
  return {
    '@type': ['MedicalClinic', 'MedicalBusiness'],
    '@id': `${SITE_URL}/#clinic`,
    name: 'Prof. Dr. Sadia Armin Khan Chamber — Popular Diagnostic Centre Ltd.',
    url: `${SITE_URL}/contact`,
    image: DOCTOR_PORTRAIT_URL,
    telephone: '+8801779224452',
    medicalSpecialty: ['Surgery', 'Breast Surgery', 'Colorectal Surgery', 'Laparoscopic Surgery'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Building-1, Room No-503, House-16, Road-2, Dhanmondi',
      addressLocality: 'Dhaka',
      addressRegion: 'Dhaka Division',
      postalCode: '1205',
      addressCountry: 'BD'
    },
    areaServed: [
      { '@type': 'City', name: 'Dhaka' },
      { '@type': 'Country', name: 'Bangladesh' }
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '18:00',
        closes: '21:00'
      }
    ],
    sameAs: ['https://www.facebook.com/sadiaarmindr/']
  };
}

export function buildWebsiteEntity() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: 'Professor Dr. Sadia Armin Khan — Official Surgical Practice',
    inLanguage: ['en', 'bn'],
    publisher: { '@id': `${SITE_URL}/#physician` }
  };
}

export function buildJsonLdForRoute(params: {
  meta: RouteSeoMeta;
  view: RouteView;
  blogArticle?: {
    id: number;
    slug: string;
    titleEn: string;
    introEn: string;
    category: string;
  } | null;
  aboutFaqs?: { qEn: string; aEn: string }[];
}) {
  const { meta, view, blogArticle, aboutFaqs } = params;
  const canonicalUrl = meta.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${meta.path}`;

  const graph: Record<string, unknown>[] = [
    buildWebsiteEntity(),
    buildPhysicianEntity(),
    buildClinicEntity(),
    {
      '@type': view === 'about' ? 'ProfilePage' : view === 'contact' ? 'ContactPage' : 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#physician` },
      mainEntity: { '@id': `${SITE_URL}/#physician` }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: meta.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${crumb.path}`
      }))
    }
  ];

  if (view === 'about' && aboutFaqs && aboutFaqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: aboutFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.qEn,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.aEn
        }
      }))
    });
  }

  if (
    view === 'breast-surgery' ||
    view === 'piles-treatment' ||
    view === 'laparoscopic-surgery'
  ) {
    const svc = DEDICATED_SERVICES[view];
    graph.push({
      '@type': 'MedicalWebPage',
      '@id': `${canonicalUrl}#medicalpage`,
      url: canonicalUrl,
      name: svc.h1En,
      description: meta.description,
      about: {
        '@type': 'MedicalProcedure',
        name: svc.h1En,
        procedureType: 'SurgicalProcedure'
      },
      reviewedBy: { '@id': `${SITE_URL}/#physician` },
      lastReviewed: '2026-10-12'
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: svc.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.qEn,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.aEn
        }
      }))
    });
  }

  if (view === 'blogs' && blogArticle) {
    const eeat = BLOG_EEAT_META[blogArticle.id];
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${canonicalUrl}#article`,
      mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
      headline: blogArticle.titleEn,
      description: blogArticle.introEn,
      articleSection: blogArticle.category,
      image: DOCTOR_PORTRAIT_URL,
      datePublished: eeat?.publishedDate || '2025-01-15',
      dateModified: eeat?.updatedDate || '2026-10-12',
      author: { '@id': `${SITE_URL}/#physician` },
      publisher: { '@id': `${SITE_URL}/#physician` },
      reviewedBy: { '@id': `${SITE_URL}/#physician` },
      isAccessibleForFree: true
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}
