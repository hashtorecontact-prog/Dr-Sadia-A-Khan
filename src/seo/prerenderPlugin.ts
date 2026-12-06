import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';
import {
  BLOG_EEAT_META,
  DEDICATED_SERVICES,
  SITE_URL,
  STATIC_ROUTES_META,
  buildJsonLdForRoute,
  RouteSeoMeta,
  RouteView
} from './seoData';

interface PrerenderTarget {
  filePath: string;
  view: RouteView;
  meta: RouteSeoMeta;
  blogArticle?: {
    id: number;
    slug: string;
    titleEn: string;
    introEn: string;
    category: string;
  };
  noscriptHtml: string;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getPrerenderTargets(): PrerenderTarget[] {
  const targets: PrerenderTarget[] = [
    {
      filePath: 'index.html',
      view: 'home',
      meta: STATIC_ROUTES_META.home,
      noscriptHtml: `
        <main>
          <h1>Professor Dr. Sadia Armin Khan — Senior Female Surgeon in Dhaka, Bangladesh</h1>
          <p>MBBS (DMC), FCPS (Surgery), MRCS (Edin), FMAS (India) — Professor (CC), Department of Surgery, Holy Family Red Crescent Medical College Hospital.</p>
          <p>Specialties: Breast Surgery, Piles &amp; Colorectal Surgery, and Laparoscopic Surgery at Popular Diagnostic Centre Ltd., Building-1, Room No-503, House-16, Road-2, Dhanmondi, Dhaka. Phone: +880 1779-224452.</p>
          <nav><a href="/about">About</a> | <a href="/services">Services</a> | <a href="/breast-surgery">Breast Surgery</a> | <a href="/piles-treatment">Piles Treatment</a> | <a href="/laparoscopic-surgery">Laparoscopic Surgery</a> | <a href="/blogs">Blogs</a> | <a href="/journals">Journals</a> | <a href="/contact">Contact</a></nav>
        </main>`
    },
    {
      filePath: 'about.html',
      view: 'about',
      meta: STATIC_ROUTES_META.about,
      noscriptHtml: `
        <main>
          <h1>About Professor Dr. Sadia Armin Khan</h1>
          <p>Senior Female Surgeon and Professor (CC), Department of Surgery, Holy Family Red Crescent Medical College Hospital, Dhaka, Bangladesh. Verified Qualifications: MBBS (DMC), FCPS (Surgery), MRCS (Edin), FMAS (India).</p>
        </main>`
    },
    {
      filePath: 'services.html',
      view: 'services',
      meta: STATIC_ROUTES_META.services,
      noscriptHtml: `
        <main>
          <h1>Specialized Surgical Services in Dhaka</h1>
          <p>Breast Surgery, Breast Disease Evaluation, Breast Infection &amp; Abscess Treatment, Piles Treatment, Colorectal Surgery, and Laparoscopic Surgery by Prof. Dr. Sadia Armin Khan.</p>
        </main>`
    },
    {
      filePath: 'breast-surgery.html',
      view: 'breast-surgery',
      meta: STATIC_ROUTES_META['breast-surgery'],
      noscriptHtml: `
        <main>
          <h1>${escapeHtml(DEDICATED_SERVICES['breast-surgery'].h1En)}</h1>
          <p>${escapeHtml(DEDICATED_SERVICES['breast-surgery'].introEn)}</p>
          <p>${escapeHtml(DEDICATED_SERVICES['breast-surgery'].overviewEn)}</p>
        </main>`
    },
    {
      filePath: 'piles-treatment.html',
      view: 'piles-treatment',
      meta: STATIC_ROUTES_META['piles-treatment'],
      noscriptHtml: `
        <main>
          <h1>${escapeHtml(DEDICATED_SERVICES['piles-treatment'].h1En)}</h1>
          <p>${escapeHtml(DEDICATED_SERVICES['piles-treatment'].introEn)}</p>
          <p>${escapeHtml(DEDICATED_SERVICES['piles-treatment'].overviewEn)}</p>
        </main>`
    },
    {
      filePath: 'laparoscopic-surgery.html',
      view: 'laparoscopic-surgery',
      meta: STATIC_ROUTES_META['laparoscopic-surgery'],
      noscriptHtml: `
        <main>
          <h1>${escapeHtml(DEDICATED_SERVICES['laparoscopic-surgery'].h1En)}</h1>
          <p>${escapeHtml(DEDICATED_SERVICES['laparoscopic-surgery'].introEn)}</p>
          <p>${escapeHtml(DEDICATED_SERVICES['laparoscopic-surgery'].overviewEn)}</p>
        </main>`
    },
    {
      filePath: 'blogs.html',
      view: 'blogs',
      meta: STATIC_ROUTES_META.blogs,
      noscriptHtml: `
        <main>
          <h1>Health Awareness &amp; Surgical Blogs</h1>
          <p>Patient education articles authored and reviewed by Prof. Dr. Sadia Armin Khan on breast lumps, breast cancer diagnosis, mastitis, piles, and gallbladder stones.</p>
        </main>`
    },
    {
      filePath: 'journals.html',
      view: 'journals',
      meta: STATIC_ROUTES_META.journals,
      noscriptHtml: `
        <main>
          <h1>Academic Journals &amp; Clinical Research Publications</h1>
          <p>Nipple Discharge: Evidence-Based Observation from Department of Surgery, Ad-din Hospital (Volume 9, Number 1, January 2021) — Prof. Dr. Sadia Armin Khan.</p>
        </main>`
    },
    {
      filePath: 'gallery.html',
      view: 'gallery',
      meta: STATIC_ROUTES_META.gallery,
      noscriptHtml: `
        <main>
          <h1>Gallery &amp; Professional Activities</h1>
          <p>Clinical chamber portraits, academic teaching, and medical student mentoring by Prof. Dr. Sadia Armin Khan in Dhaka, Bangladesh.</p>
        </main>`
    },
    {
      filePath: 'contact.html',
      view: 'contact',
      meta: STATIC_ROUTES_META.contact,
      noscriptHtml: `
        <main>
          <h1>Chamber &amp; Appointment Request — Dhaka</h1>
          <p>Popular Diagnostic Centre Ltd., Building-1, Room No-503, House-16, Road-2, Dhanmondi, Dhaka, Bangladesh. Saturday to Thursday: 6:00 PM – 9:00 PM. Phone: +880 1779-224452.</p>
        </main>`
    },
    {
      filePath: 'privacy-policy.html',
      view: 'privacy-policy',
      meta: STATIC_ROUTES_META['privacy-policy'],
      noscriptHtml: `
        <main>
          <h1>Privacy Policy &amp; Medical Disclaimer</h1>
          <p>Patient appointment coordination privacy notice and general medical information disclaimer for profdrsadia.com.</p>
        </main>`
    }
  ];

  const blogMetaEntries: { id: number; slug: string; titleEn: string; introEn: string; category: string }[] = [
    {
      id: 1,
      slug: 'breast-lump-causes-and-treatment',
      titleEn: 'What to Do If You Feel a Breast Lump?',
      introEn:
        'Many women feel anxious upon discovering a breast lump. However, not all breast lumps are cancer—benign conditions like cysts, fibroadenomas, or infections can also cause lumps.',
      category: 'Breast Health'
    },
    {
      id: 2,
      slug: 'breast-cancer-diagnosis-tests',
      titleEn: 'Diagnostic Tests Used to Detect Breast Cancer',
      introEn:
        'Diagnostic tests for breast cancer are selected based on the patient’s age, symptoms, and clinical findings. Prompt consultation is vital if you notice any unusual lump or change.',
      category: 'Breast Cancer Awareness'
    },
    {
      id: 3,
      slug: 'breast-infection-and-abscess',
      titleEn: 'Breast Infection & Breast Abscess: Symptoms and Care',
      introEn:
        'A breast infection can cause pain, redness, swelling, and tenderness. Sometimes an infection leads to a localized collection of pus inside the breast, known as a Breast Abscess.',
      category: 'Breast Health'
    },
    {
      id: 4,
      slug: 'piles-symptoms-and-treatment',
      titleEn: 'Piles Symptoms & When to See a Specialist',
      introEn:
        'Piles (hemorrhoids) are swollen blood vessels around the anus and lower rectum. It is a common condition that can cause significant daily discomfort if left unaddressed.',
      category: 'Piles & Colorectal Surgery'
    },
    {
      id: 5,
      slug: 'gallbladder-stone-symptoms-and-treatment',
      titleEn: 'Gallbladder Stones: Symptoms and Treatment Options',
      introEn:
        'Gallbladder stones (gallstones) are a common condition. While some patients remain symptom-free, symptomatic gallstones can cause upper right abdominal pain, nausea, or vomiting.',
      category: 'Laparoscopic Surgery'
    }
  ];

  for (const blog of blogMetaEntries) {
    const eeat = BLOG_EEAT_META[blog.id];
    targets.push({
      filePath: `blogs/${blog.slug}.html`,
      view: 'blogs',
      blogArticle: blog,
      meta: {
        path: `/blogs/${blog.slug}`,
        title: eeat.seoTitle,
        description: eeat.seoDescription,
        ogType: 'article',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Health Blogs', path: '/blogs' },
          { name: blog.titleEn, path: `/blogs/${blog.slug}` }
        ]
      },
      noscriptHtml: `
        <main>
          <article>
            <h1>${escapeHtml(blog.titleEn)}</h1>
            <p>Author &amp; Medical Reviewer: ${escapeHtml(eeat.reviewedBy)}</p>
            <p>${escapeHtml(blog.introEn)}</p>
          </article>
        </main>`
    });
  }

  return targets;
}

export function seoPrerenderPlugin(): Plugin {
  return {
    name: 'seo-prerender-html',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const templatePath = path.join(distDir, 'index.html');
      if (!fs.existsSync(templatePath)) return;

      const baseHtml = fs.readFileSync(templatePath, 'utf-8');
      const targets = getPrerenderTargets();

      for (const target of targets) {
        const canonicalUrl =
          target.meta.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${target.meta.path}`;
        const ldJson = JSON.stringify(
          buildJsonLdForRoute({
            meta: target.meta,
            view: target.view,
            blogArticle: target.blogArticle,
            aboutFaqs:
              target.view === 'about'
                ? [
                    {
                      qEn: 'What should I bring to my consultation?',
                      aEn: 'Please bring your previous prescriptions, recent blood test reports, imaging films and reports (Ultrasound, Mammogram, CT, or MRI), any prior biopsy/FNAC reports, and a list of all current medications.'
                    },
                    {
                      qEn: 'How should I prepare for a scheduled surgery?',
                      aEn: 'Before surgery, routine pre-anesthetic fitness investigations (such as CBC, blood sugar, ECG, and chest X-ray) are reviewed, and fasting instructions are followed as directed.'
                    },
                    {
                      qEn: 'How do consultation fees, surgical billing, and medical insurance work?',
                      aEn: 'Chamber consultation fees are settled at Popular Diagnostic Centre Ltd. (Dhanmondi) reception. Itemized bills and discharge summaries are provided for insurance reimbursement.'
                    }
                  ]
                : undefined
          })
        );

        let html = baseHtml;
        html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(target.meta.title)}</title>`);
        html = html.replace(
          /<meta name="description" content="[^"]*"\s*\/?>/,
          `<meta name="description" content="${escapeHtml(target.meta.description)}" />`
        );
        html = html.replace(
          /<link rel="canonical" href="[^"]*"\s*\/?>/,
          `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
        );
        html = html.replace(
          /<meta property="og:type" content="[^"]*"\s*\/?>/,
          `<meta property="og:type" content="${escapeHtml(target.meta.ogType || 'website')}" />`
        );
        html = html.replace(
          /<meta property="og:url" content="[^"]*"\s*\/?>/,
          `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
        );
        html = html.replace(
          /<meta property="og:title" content="[^"]*"\s*\/?>/,
          `<meta property="og:title" content="${escapeHtml(target.meta.title)}" />`
        );
        html = html.replace(
          /<meta property="og:description" content="[^"]*"\s*\/?>/,
          `<meta property="og:description" content="${escapeHtml(target.meta.description)}" />`
        );
        html = html.replace(
          /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
          `<meta name="twitter:title" content="${escapeHtml(target.meta.title)}" />`
        );
        html = html.replace(
          /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
          `<meta name="twitter:description" content="${escapeHtml(target.meta.description)}" />`
        );
        html = html.replace(
          /<script id="ld-json-seo" type="application\/ld\+json">[\s\S]*?<\/script>/,
          `<script id="ld-json-seo" type="application/ld+json">${ldJson}</script>`
        );

        if (!html.includes('<noscript>')) {
          html = html.replace(
            '<div id="root"></div>',
            `<div id="root"></div>\n    <noscript>${target.noscriptHtml.trim()}</noscript>`
          );
        }

        const outPath = path.join(distDir, target.filePath);
        fs.mkdirSync(path.dirname(outPath), { recursive: true });
        fs.writeFileSync(outPath, html, 'utf-8');
      }
    }
  };
}
