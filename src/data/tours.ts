/** Shape of each item in futureTours from the sale-website API */
export interface ApiTour {
  id: number;
  title: string;
  price: number;
  start: string;   // ISO datetime
  end: string;     // ISO datetime
  photo: string;       // CDN URL — used as hero background
  thumbPhoto?: string; // alternate photo for card thumbnails
  cityName: string;
  style: string;   // e.g. "طبيعت گردي"
  styleId: number;
  remainingCapacity: number;
  tags: string[];
}

export function formatPrice(price: number): string {
  return price.toLocaleString('fa-IR') + ' تومان';
}

export function formatDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat('fa-IR', { day: 'numeric', month: 'long' }).format(
      new Date(isoDate)
    );
  } catch {
    return isoDate;
  }
}

function netlifyImg(url: string, width: number, height?: number, quality = 75): string {
  if (import.meta.env.DEV) return url;
  const h = height ? `&h=${height}` : '';
  return `/.netlify/images?url=${encodeURIComponent(url)}&w=${width}${h}&q=${quality}&fit=cover&fm=webp`;
}

export function cardImageAttrs(url: string) {
  return {
    src:    netlifyImg(url, 400, 250),
    srcset: `${netlifyImg(url, 400, 250)} 400w, ${netlifyImg(url, 800, 500)} 800w`,
    sizes:  '(min-width: 1024px) 390px, (min-width: 640px) calc(50vw - 2rem), calc(100vw - 2.5rem)',
  };
}

export function heroImageAttrs(url: string) {
  return {
    src:    netlifyImg(url, 1200, undefined, 80),
    srcset: [600, 900, 1200, 1600].map(w => `${netlifyImg(url, w, undefined, 80)} ${w}w`).join(', '),
    sizes:  '100vw',
  };
}

export function heroSlideUrl(url: string): string {
  return netlifyImg(url, 1600, undefined, 80);
}

export function thumbUrl(url: string): string {
  return netlifyImg(url, 400, 560, 80);
}

export interface HeroSlide {
  id: number;
  slug: string;
  title: string;
  dateRange: string;
  description: string;
  image: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: 10512,
    slug: 'rudtrip-azerbaijan-gharbi',
    title: 'رودتریپ آذربایجان غربی',
    dateRange: '۲ تیر – ۵ تیر',
    description: 'سفر به دشت‌ها و دریاچه‌های بکر آذربایجان غربی با راهنمایان متخصص',
    image: 'https://s.winoper.com/winoper/Tour-d40e9266.jpeg',
  },
  {
    id: 10513,
    slug: 'rudtrip-azerbaijan-sharqi',
    title: 'رودتریپ آذربایجان شرقی',
    dateRange: '۲ تیر – ۵ تیر',
    description: 'کشف طبیعت بی‌نظیر آذربایجان شرقی با جاذبه‌های تاریخی و طبیعی',
    image: 'https://s.winoper.com/winoper/Tour-c5dc93e6.jpeg',
  },
  {
    id: 10586,
    slug: 'oramanat-kermanshah',
    title: 'اورامانات کرمانشاه',
    dateRange: '۲ تیر – ۵ تیر',
    description: 'تجربه فرهنگ کُردی در دره‌های سرسبز اورامانات',
    image: 'https://s.winoper.com/winoper/Tour-c588fdd1.jpeg',
  },
  {
    id: 10544,
    slug: 'meshgin-shahr-ecocamp',
    title: 'مشگین‌شهر – اکوکمپ دورنا',
    dateRange: '۲ تیر – ۵ تیر',
    description: 'شب‌نشینی در اکوکمپ دورنا، در میان طبیعت بکر مشگین‌شهر',
    image: 'https://s.winoper.com/winoper/Tour-94d779ac.jpeg',
  },
  {
    id: 10504,
    slug: 'nayor-to-sobatan',
    title: 'پیمایش نئور به سوباتان',
    dateRange: '۲ تیر – ۵ تیر',
    description: 'پیمایش مسیر نئور به سوباتان از میان جنگل‌های انبوه گیلان',
    image: 'https://s.winoper.com/winoper/Tour-1e959f66.jpeg',
  },
];
