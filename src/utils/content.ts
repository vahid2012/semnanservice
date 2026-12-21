import type { Appliance } from '../data/appliances';
import type { City } from '../data/cities';

export const PHONE_NUMBER = '09032486073';
export const PHONE_INTL = '+989032486073';
export const SITE_URL = 'https://semnan-service.ir';
export const SITE_NAME = 'سمنان سرویس';

export interface FaqItem {
  question: string;
  answer: string;
}

function safeList(items: string[] | undefined, limit = 3): string[] {
  return (items || []).filter(Boolean).slice(0, limit);
}

function joinList(items: string[], separator = '، '): string {
  return items.length ? items.join(separator) : 'برندهای مختلف';
}

function firstIssue(appliance: Appliance): string {
  return appliance.commonIssues?.[0] || `عملکرد نامناسب ${appliance.name}`;
}

function secondIssue(appliance: Appliance): string {
  return appliance.commonIssues?.[1] || firstIssue(appliance);
}

function cityNeighborhoods(city: City, limit = 3): string {
  return joinList(safeList(city.neighborhoods, limit), '، ');
}

function cityBrands(appliance: Appliance, limit = 3): string {
  return joinList(safeList(appliance.brands, limit), '، ');
}

function cleanText(value: string): string {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

// --- Unique content generators for Level-3 pages ---

export function generateLevel3Intro(
  appliance: Appliance,
  city: City
): string {
  const neighborhoods = cityNeighborhoods(city);
  const climateNote = generateClimateNote(appliance, city);
  const issue = firstIssue(appliance);
  const brands = cityBrands(appliance);

  const templates = [
    `برای تعمیر ${appliance.name} در ${city.name}، ابتدا باید نوع خرابی و وضعیت قطعات دستگاه بررسی شود. ساکنان مناطقی مانند ${neighborhoods} می‌توانند برای ثبت درخواست و دریافت اطلاعات درباره خدمات تعمیر با ${SITE_NAME} تماس بگیرند. ${climateNote} از مشکلات قابل بررسی در این دستگاه می‌توان به ${issue} اشاره کرد. خدمات مربوط به برندهای ${brands} نیز بر اساس مدل دستگاه و نوع ایراد قابل بررسی است. ${cleanText(city.callout || '')}`,

    `اگر ${appliance.name} شما در ${city.name} دچار مشکل شده است، تشخیص صحیح علت خرابی اولین قدم برای انتخاب روش تعمیر خواهد بود. ${SITE_NAME} اطلاعات و درخواست‌های مربوط به تعمیر ${appliance.name} را برای ساکنان ${city.name} پیگیری می‌کند. در مناطقی مانند ${neighborhoods} نیز می‌توانید برای هماهنگی خدمات تماس بگیرید. ${climateNote} هزینه و امکان تعمیر پس از مشخص شدن مدل دستگاه، نوع خرابی و قطعات موردنیاز قابل برآورد است.`,

    `خدمات تعمیر ${appliance.name} در ${city.name} به نوع دستگاه، برند، عمر قطعات و علت خرابی بستگی دارد. اگر در محله‌های ${neighborhoods} سکونت دارید، می‌توانید از طریق شماره ${PHONE_NUMBER} درخواست خود را ثبت کنید. ${climateNote} برندهای ${brands} از جمله برندهایی هستند که اطلاعات تعمیر آن‌ها قابل بررسی است. پیش از شروع تعمیر، درباره علت خرابی و هزینه احتمالی از تعمیرکار توضیح بخواهید.`,
  ];

  const index = hashString(appliance.slug + city.slug) % templates.length;
  return templates[index];
}

export function generateClimateNote(
  appliance: Appliance,
  city: City
): string {
  const climate = cleanText(city.climate || 'شرایط آب‌وهوایی منطقه');

  const climateApplianceMap: Record<string, string[]> = {
    'کولر-گازی': [
      `در شهر ${city.name}، شرایط آب‌وهوایی ${climate} می‌تواند بر میزان استفاده از کولر گازی تأثیر بگذارد. بررسی فیلترها، مسیر تخلیه آب و وضعیت عملکرد دستگاه در زمان سرویس اهمیت دارد.`,
      `میزان استفاده از کولر گازی در ${city.name} به فصل و شرایط آب‌وهوایی ${climate} بستگی دارد. تمیز بودن فیلترها و بررسی دوره‌ای دستگاه می‌تواند به حفظ عملکرد مناسب آن کمک کند.`,
    ],
    'پکیج': [
      `در ${city.name}، با توجه به شرایط آب‌وهوایی ${climate}، عملکرد پکیج در فصل‌های سرد اهمیت بیشتری پیدا می‌کند. بررسی فشار مدار، وضعیت اتصالات و عملکرد سیستم گرمایش از موارد مهم در عیب‌یابی است.`,
      `شرایط آب‌وهوایی ${climate} در ${city.name} می‌تواند میزان استفاده از سیستم گرمایشی را تغییر دهد. سرویس اصولی پکیج باید بر اساس وضعیت واقعی دستگاه و دستورالعمل سازنده انجام شود.`,
    ],
    'یخچال': [
      `یخچال در تمام طول سال باید دمای داخلی مناسبی را حفظ کند. در ${city.name} نیز بهتر است محل نصب دستگاه، فاصله از منابع گرما و وضعیت گردش هوا بررسی شود.`,
      `در زمان عیب‌یابی یخچال در ${city.name}، دمای محیط، تهویه اطراف دستگاه و وضعیت لاستیک درب از موارد قابل بررسی هستند.`,
    ],
    'لباسشویی': [
      `برای عملکرد مناسب ماشین لباسشویی در ${city.name}، بررسی شلنگ‌های ورودی و خروجی آب، فیلتر تخلیه و تراز بودن دستگاه اهمیت دارد.`,
      `در سرویس ماشین لباسشویی، وضعیت اتصالات آب، فیلتر پمپ و میزان بارگیری دستگاه باید بررسی شود. این موارد در زمان عیب‌یابی دستگاه‌های مورد استفاده در ${city.name} نیز اهمیت دارند.`,
    ],
    'ظرفشویی': [
      `در ماشین ظرفشویی، بررسی فیلتر، بازوهای آب‌پاش و مسیر تخلیه از مراحل مهم عیب‌یابی است. نوع آب مصرفی و میزان رسوب نیز باید هنگام بررسی دستگاه در نظر گرفته شود.`,
      `برای حفظ عملکرد ماشین ظرفشویی در ${city.name}، تمیز کردن فیلترها و بررسی مسیر ورود و خروج آب اهمیت دارد. تشخیص رسوب‌گرفتگی باید با بررسی قطعات انجام شود.`,
    ],
    'تلویزیون': [
      `در عیب‌یابی تلویزیون در ${city.name}، وضعیت کابل برق، پریز، اتصالات تصویر و عملکرد دستگاه بررسی می‌شود. استفاده از محافظ برق استاندارد نیز می‌تواند به کاهش خطر آسیب ناشی از نوسانات برق کمک کند.`,
      `مشکلات تصویر و صدا در تلویزیون می‌توانند علت‌های متفاوتی داشته باشند. بررسی اتصالات، منبع تغذیه و بردهای داخلی باید متناسب با نشانه‌های خرابی انجام شود.`,
    ],
    'مایکروویو': [
      `در زمان تعمیر مایکروویو در ${city.name}، بررسی پنل کنترل، درب، سیستم چرخش و مدارهای داخلی اهمیت دارد. باز کردن محفظه داخلی دستگاه باید توسط فرد متخصص انجام شود.`,
      `اگر مایکروویو گرم نمی‌کند یا عملکرد غیرعادی دارد، علت مشکل باید توسط تعمیرکار بررسی شود. تعمیر بخش‌های ولتاژ بالای دستگاه برای افراد غیرمتخصص ایمن نیست.`,
    ],
    'جاروبرقی': [
      `برای عیب‌یابی جاروبرقی در ${city.name}، وضعیت فیلترها، کیسه یا مخزن، خرطومی و مسیر مکش باید بررسی شود. انسداد مسیر هوا می‌تواند عملکرد دستگاه را کاهش دهد.`,
      `تمیز بودن فیلترها و باز بودن مسیر مکش در عملکرد جاروبرقی اهمیت دارد. هنگام تعمیر دستگاه در ${city.name}، وضعیت موتور و اتصالات نیز بررسی می‌شود.`,
    ],
  };

  const notes = climateApplianceMap[appliance.slug] || [
    `در بررسی ${appliance.name} در ${city.name}، شرایط محیط نصب، نحوه استفاده و وضعیت قطعات دستگاه باید در کنار نشانه‌های خرابی در نظر گرفته شود.`,
  ];

  const index = hashString(appliance.slug + city.slug) % notes.length;
  return notes[index];
}

export function generateLevel3Faqs(
  appliance: Appliance,
  city: City
): FaqItem[] {
  const issue1 = firstIssue(appliance);
  const issue2 = secondIssue(appliance);

  return [
    {
      question: `هزینه تعمیر ${appliance.name} در ${city.name} چقدر است؟`,
      answer: `هزینه تعمیر ${appliance.name} در ${city.name} به نوع خرابی، مدل دستگاه، نیاز به تعویض قطعه و دستمزد تعمیر بستگی دارد. بازه درج‌شده برای این دستگاه ${appliance.priceRange || 'پس از بررسی دستگاه مشخص می‌شود'} است. برای دریافت برآورد دقیق‌تر، مدل و نشانه‌های خرابی را هنگام تماس با شماره ${PHONE_NUMBER} اعلام کنید.`,
    },
    {
      question: `چرا ${appliance.name} دچار مشکل ${issue1} می‌شود؟`,
      answer: `${issue1} می‌تواند علت‌های مختلفی داشته باشد و تشخیص قطعی آن به بررسی دستگاه وابسته است. وضعیت قطعات، اتصالات، نحوه استفاده و سابقه سرویس باید بررسی شوند. در برخی مدل‌ها نیز علت خرابی به ساختار فنی دستگاه بستگی دارد.`,
    },
    {
      question: `آیا مشکل ${issue2} در ${appliance.name} قابل تعمیر است؟`,
      answer: `در بسیاری از موارد امکان بررسی و تعمیر مشکل ${issue2} وجود دارد؛ اما تصمیم نهایی به علت خرابی، وضعیت قطعات و مدل دستگاه بستگی دارد. پیش از تعویض قطعه بهتر است امکان تعمیر آن توسط متخصص بررسی شود.`,
    },
    {
      question: `چگونه در ${city.name} درخواست تعمیر ${appliance.name} ثبت کنم؟`,
      answer: `برای ثبت درخواست تعمیر ${appliance.name} در ${city.name} با شماره ${PHONE_NUMBER} تماس بگیرید. بهتر است هنگام تماس، برند و مدل دستگاه، نشانه‌های خرابی و محدوده محل سکونت خود را اعلام کنید تا امکان بررسی و هماهنگی خدمات فراهم شود.`,
    },
    {
      question: `آیا هزینه تعمیر قبل از شروع کار اعلام می‌شود؟`,
      answer: `هزینه نهایی تعمیر پس از بررسی علت خرابی و مشخص شدن قطعات موردنیاز قابل تعیین است. پیش از تأیید تعمیر، درباره هزینه دستمزد و قطعات موردنیاز از تعمیرکار سؤال کنید و با اطلاع از مبلغ، تصمیم بگیرید.`,
    },
  ];
}

export function generateLevel3MetaTitle(
  appliance: Appliance,
  city: City
): string {
  return `تعمیر ${appliance.name} در ${city.name} | ${SITE_NAME}`;
}

export function generateLevel3MetaDescription(
  appliance: Appliance,
  city: City
): string {
  return `درخواست تعمیر ${appliance.name} در ${city.name}. بررسی خرابی، برندهای قابل پشتیبانی و برآورد هزینه تعمیر. تماس و ثبت درخواست: ${PHONE_NUMBER}`;
}

export function generateLevel3Canonical(
  appliance: Appliance,
  city: City
): string {
  return `${SITE_URL}/تعمیرات/لوازم-خانگی/${appliance.slug}/${city.slug}/`;
}

// --- Schema generators ---

export function generateServiceSchema(
  appliance: Appliance,
  city: City,
  imageUrl: string
): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `تعمیر ${appliance.name} در ${city.name}`,
    serviceType: `تعمیر ${appliance.name}`,
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
      telephone: PHONE_INTL,
    },
    areaServed: {
      '@type': 'City',
      name: city.name,
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: 'استان سمنان',
      },
    },
    description: generateLevel3MetaDescription(appliance, city),
    ...(imageUrl ? { image: imageUrl } : {}),
  };
}

export function generateFAQSchema(faqs: FaqItem[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateLocalBusinessSchema(city?: City): object {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/og-default.webp`,
    telephone: PHONE_INTL,
    areaServed: city
      ? {
          '@type': 'City',
          name: city.name,
        }
      : {
          '@type': 'AdministrativeArea',
          name: 'استان سمنان',
        },
  };

  return schema;
}

export function generateBreadcrumbSchema(
  items: { name: string; url: string }[]
): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// --- Direct answers ---

export function generateDirectAnswerAppliance(
  appliance: Appliance,
  city: City
): string {
  const neighborhoods = cityNeighborhoods(city, 3);
  const issue = firstIssue(appliance);

  return `برای تعمیر ${appliance.name} در ${city.name} ابتدا باید علت خرابی، مدل دستگاه و وضعیت قطعات بررسی شود. مشکلاتی مانند ${issue} از موارد قابل بررسی هستند. ساکنان مناطقی مانند ${neighborhoods} می‌توانند برای ثبت درخواست و هماهنگی خدمات با شماره ${PHONE_NUMBER} تماس بگیرند. هزینه تعمیر پس از بررسی دستگاه مشخص می‌شود.`;
}

export function generateDirectAnswerTowTruck(city: City): string {
  return `برای دریافت اطلاعات درباره خدمات خودروبر و امداد خودرو در ${city.name}، می‌توانید با شماره ${PHONE_NUMBER} تماس بگیرید و نوع خودرو، محل فعلی و مقصد موردنظر را اعلام کنید. امکان ارائه خدمت و هزینه آن باید بر اساس موقعیت، نوع خودرو و شرایط حمل بررسی و هماهنگ شود.`;
}

// --- Helpers ---

export function hashString(str: string): number {
  let hash = 0;

  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }

  return Math.abs(hash);
}

export function generateContentBody(
  appliance: Appliance,
  city: City
): { heading: string; paragraphs: string[] }[] {
  const sections: { heading: string; paragraphs: string[] }[] = [];

  const issues = (appliance.commonIssues || []).filter(Boolean);
  const brands = (appliance.brands || []).filter(Boolean);
  const issue1 = issues[0] || `اختلال در عملکرد ${appliance.name}`;
  const issue2 = issues[1] || issue1;
  const neighborhoods = cityNeighborhoods(city, 4);

  // Section 1: Common issues
  sections.push({
    heading: `شایع‌ترین مشکلات ${appliance.name} چیست؟`,
    paragraphs: [
      `برای عیب‌یابی ${appliance.name} در ${city.name} باید نشانه‌های خرابی، مدل دستگاه و شرایط استفاده بررسی شود. برخی ایرادها به قطعات مکانیکی مربوط هستند و برخی دیگر ممکن است از اتصالات یا بخش‌های الکترونیکی ناشی شوند.`,
      issues.length
        ? issues.map((issue, i) => `${i + 1}. ${issue}`).join('\n\n')
        : `مشکلات احتمالی ${appliance.name} باید بر اساس نشانه‌های دستگاه و نظر تعمیرکار بررسی شوند.`,
      `اگر دستگاه شما دچار اختلال شده است، می‌توانید با شماره ${PHONE_NUMBER} تماس بگیرید و نشانه‌های خرابی را برای ثبت درخواست تعمیر در ${city.name} اعلام کنید.`,
    ],
  });

  // Section 2: Brands
  sections.push({
    heading: `تعمیر کدام برندهای ${appliance.name} در ${city.name} قابل بررسی است؟`,
    paragraphs: [
      brands.length
        ? `برندهای قابل بررسی برای تعمیر ${appliance.name} شامل ${joinList(brands.slice(0, 4))} هستند. نوع قطعه و روش تعمیر در هر برند ممکن است با توجه به مدل و سال ساخت متفاوت باشد.`
        : `روش تعمیر ${appliance.name} به مدل، ساختار فنی و نوع خرابی دستگاه بستگی دارد. برای بررسی امکان تعمیر، مدل دقیق دستگاه را اعلام کنید.`,
      `برای جلوگیری از تعویض غیرضروری قطعات، بهتر است ابتدا علت اصلی خرابی مشخص شود. در زمان ثبت درخواست، برند و مدل دستگاه را اعلام کنید تا بررسی اولیه دقیق‌تر انجام شود.`,
    ],
  });

  // Section 3: Climate and maintenance
  sections.push({
    heading: `شرایط محیطی ${city.name} چه ارتباطی با نگهداری ${appliance.name} دارد؟`,
    paragraphs: [
      generateClimateNote(appliance, city),
      `در زمان بررسی ${appliance.name} در ${city.name}، محل نصب، نحوه استفاده و شرایط نگهداری دستگاه اهمیت دارند. نشانه‌هایی مانند ${issue1} و ${issue2} باید جداگانه بررسی شوند و نمی‌توان بدون عیب‌یابی، علت آن‌ها را صرفاً به آب‌وهوا نسبت داد.`,
      `رعایت دستورالعمل سازنده، تمیزکاری بخش‌های قابل دسترس و استفاده صحیح از دستگاه می‌تواند به نگهداری بهتر آن کمک کند. سرویس دوره‌ای نیز باید متناسب با نوع دستگاه و توصیه سازنده انجام شود.`,
    ],
  });

  // Section 4: Price
  sections.push({
    heading: `هزینه تعمیر ${appliance.name} در ${city.name} چگونه محاسبه می‌شود؟`,
    paragraphs: [
      `هزینه تعمیر ${appliance.name} به نوع خرابی، زمان موردنیاز برای تعمیر، دستمزد و قیمت قطعات احتمالی بستگی دارد. بازه قیمت درج‌شده برای این دستگاه ${appliance.priceRange || 'پس از بررسی مشخص می‌شود'} است و لزوماً برای همه مدل‌ها و خرابی‌ها یکسان نیست.`,
      `برای دریافت برآورد قابل اتکا، ابتدا باید نشانه‌های خرابی و مدل دستگاه مشخص شود. پیش از شروع کار، درباره هزینه نهایی و قطعات موردنیاز سؤال کنید و پس از اطلاع از مبلغ، تعمیر را تأیید کنید.`,
    ],
  });

  // Section 5: Process
  sections.push({
    heading: `مراحل ثبت درخواست تعمیر ${appliance.name} در ${city.name}`,
    paragraphs: [
      `۱. ثبت درخواست: با شماره ${PHONE_NUMBER} تماس بگیرید و درخواست تعمیر ${appliance.name} در ${city.name} را مطرح کنید.`,
      `۲. اعلام مشخصات: برند، مدل دستگاه، نشانه‌های خرابی و محدوده محل سکونت خود مانند ${neighborhoods} را اعلام کنید.`,
      `۳. بررسی و عیب‌یابی: علت خرابی و امکان تعمیر دستگاه باید توسط تعمیرکار بررسی شود.`,
      `۴. اعلام هزینه: پیش از شروع تعمیر، درباره دستمزد و هزینه قطعات موردنیاز اطلاعات بگیرید و پس از تأیید خودتان ادامه کار را هماهنگ کنید.`,
    ],
  });

  // Section 6: Practical guidance
  sections.push({
    heading: `پیش از تماس برای تعمیر ${appliance.name} چه اطلاعاتی آماده کنیم؟`,
    paragraphs: [
      `برای پیگیری سریع‌تر درخواست در ${city.name}، نام برند، مدل دستگاه، مدت زمان بروز مشکل و نشانه‌های قابل مشاهده را آماده کنید. توضیح دهید که دستگاه کاملاً از کار افتاده یا هنوز بخشی از عملکرد آن فعال است.`,
      `اگر دستگاه صدای غیرعادی، بوی سوختگی، نشتی آب یا مشکل برقی دارد، از ادامه استفاده خودداری کنید و موضوع را هنگام تماس اعلام کنید. در صورت مشاهده خطر برق‌گرفتگی یا دود، دستگاه را تنها در صورتی که ایمن است از برق جدا کنید.`,
      `برای هماهنگی و دریافت اطلاعات بیشتر درباره تعمیر ${appliance.name} در ${city.name} با شماره ${PHONE_NUMBER} تماس بگیرید.`,
    ],
  });

  return sections;
}

// --- Appliance and City hub content ---

export function generateApplianceHubIntro(appliance: Appliance): string {
  return `${cleanText(appliance.uniqueIntro || '')} خدمات تعمیر ${appliance.name} در استان سمنان به نوع دستگاه، مدل، برند و علت خرابی بستگی دارد. برای بررسی مشکلات دستگاه و ثبت درخواست، می‌توانید با ${SITE_NAME} از طریق شماره ${PHONE_NUMBER} تماس بگیرید. پیش از انتخاب روش تعمیر، عیب‌یابی و برآورد هزینه اهمیت دارد.`;
}

export function generateCityHubIntro(city: City): string {
  return `ساکنان ${city.name} می‌توانند برای دریافت اطلاعات و ثبت درخواست تعمیر لوازم خانگی با ${SITE_NAME} تماس بگیرند. مناطقی مانند ${cityNeighborhoods(city, 5)} در معرفی محدوده خدمات این شهر قابل بررسی هستند. ${cleanText(city.callout || '')} نوع خدمات، امکان هماهنگی و هزینه تعمیر به نوع دستگاه، مدل و محل درخواست بستگی دارد. برای پیگیری خدمات در ${city.name} با شماره ${PHONE_NUMBER} تماس بگیرید.`;
}

export function generateApplianceHubFaqs(
  appliance: Appliance
): FaqItem[] {
  const brands = joinList(safeList(appliance.brands, 10));
  const issue = firstIssue(appliance);

  return [
    {
      question: `تعمیر ${appliance.name} چقدر زمان می‌برد؟`,
      answer: `مدت زمان تعمیر ${appliance.name} به نوع خرابی، دسترسی به قطعه و مدل دستگاه بستگی دارد. برخی ایرادها با بررسی و تعمیر محدود برطرف می‌شوند، اما مشکلات پیچیده‌تر ممکن است به زمان بیشتری نیاز داشته باشند.`,
    },
    {
      question: `هزینه تعمیر ${appliance.name} چقدر است؟`,
      answer: `هزینه تعمیر ${appliance.name} با توجه به نوع خرابی، دستمزد و قطعات احتمالی تعیین می‌شود. بازه قیمت اعلام‌شده برای این دستگاه ${appliance.priceRange || 'پس از بررسی مشخص می‌شود'} است. مبلغ نهایی باید پس از عیب‌یابی اعلام شود.`,
    },
    {
      question: `کدام برندهای ${appliance.name} قابل تعمیر هستند؟`,
      answer: `برندهای ${brands} از جمله برندهای قابل بررسی هستند. امکان تعمیر هر مدل به وضعیت دستگاه، موجود بودن قطعه و ساختار فنی آن بستگی دارد.`,
    },
    {
      question: `برای تعمیر ${appliance.name} چه اطلاعاتی لازم است؟`,
      answer: `بهتر است برند، مدل دستگاه و نشانه‌های خرابی مانند ${issue} را هنگام ثبت درخواست اعلام کنید. این اطلاعات به بررسی اولیه و هماهنگی بهتر کمک می‌کند.`,
    },
  ];
}

export function generateCityHubFaqs(city: City): FaqItem[] {
  return [
    {
      question: `چگونه در ${city.name} درخواست تعمیر لوازم خانگی ثبت کنم؟`,
      answer: `برای ثبت درخواست تعمیر لوازم خانگی در ${city.name} با شماره ${PHONE_NUMBER} تماس بگیرید. نوع دستگاه، برند، مدل و نشانه‌های خرابی را اعلام کنید تا امکان بررسی و هماهنگی خدمات مشخص شود.`,
    },
    {
      question: `تعمیر کدام لوازم خانگی در ${city.name} قابل پیگیری است؟`,
      answer: `برای دریافت اطلاعات درباره تعمیر یخچال، لباسشویی، ظرفشویی، کولر گازی، پکیج، تلویزیون، مایکروویو و جاروبرقی در ${city.name} می‌توانید با ${SITE_NAME} تماس بگیرید.`,
    },
    {
      question: `هزینه تعمیرکار در ${city.name} چقدر است؟`,
      answer: `هزینه تعمیر در ${city.name} به نوع دستگاه، علت خرابی، دستمزد و قطعات احتمالی بستگی دارد. برای اطلاع از هزینه بازدید و تعمیر، پیش از ثبت نهایی درخواست با شماره ${PHONE_NUMBER} تماس بگیرید.`,
    },
    {
      question: `آیا محله‌های مختلف ${city.name} تحت پوشش خدمات هستند؟`,
      answer: `برای بررسی امکان ارائه خدمات در محله‌های ${cityNeighborhoods(city, 3)} و سایر مناطق ${city.name}، محدوده دقیق محل سکونت را هنگام تماس با شماره ${PHONE_NUMBER} اعلام کنید.`,
    },
  ];
}
