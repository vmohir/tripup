// Only fields that are either sourced from Winoper or needed for routing.
// Everything else (description, difficulty, includes, etc.) is fetched live
// from https://api.winoper.com/api/Tour/{id}?sellerId=305 at build time.
export interface Tour {
  id: number;
  slug: string;
  title: string;
  destination: string; // display label for cards — not in API
  category: 'nature' | 'mountaineering' | 'iran' | 'world' | 'water'; // mapped from styleName
  price: number;       // approximate — real price comes from sessions
  dateStart: string;   // approximate — real dates come from sessions
  dateEnd: string;
  departure: string;
  image: string;       // real — from s.winoper.com CDN
}

export const tours: Tour[] = [
  {
    id: 10512,
    slug: 'rudtrip-azerbaijan-gharbi',
    title: 'رودتریپ آذربایجان غربی',
    destination: 'آذربایجان غربی',
    category: 'nature',
    price: 19900000,
    dateStart: '۲ تیر',
    dateEnd: '۵ تیر',
    departure: 'تهران (میدان آرژانتین)',
    image: 'https://s.winoper.com/winoper/Tour-d40e9266.jpeg',
  },
  {
    id: 10513,
    slug: 'rudtrip-azerbaijan-sharqi',
    title: 'رودتریپ آذربایجان شرقی',
    destination: 'آذربایجان شرقی',
    category: 'nature',
    price: 19900000,
    dateStart: '۲ تیر',
    dateEnd: '۵ تیر',
    departure: 'تهران (میدان آرژانتین)',
    image: 'https://s.winoper.com/winoper/Tour-c5dc93e6.jpeg',
  },
  {
    id: 10586,
    slug: 'oramanat-kermanshah',
    title: 'اورامانات کرمانشاه',
    destination: 'کرمانشاه',
    category: 'nature',
    price: 16900000,
    dateStart: '۲ تیر',
    dateEnd: '۵ تیر',
    departure: 'تهران (میدان شهید بهشتی)',
    image: 'https://s.winoper.com/winoper/Tour-c588fdd1.jpeg',
  },
  {
    id: 10544,
    slug: 'meshgin-shahr-ecocamp',
    title: 'مشگین شهر (اکوکمپ دورنا)',
    destination: 'مشگین شهر',
    category: 'nature',
    price: 18950000,
    dateStart: '۲ تیر',
    dateEnd: '۵ تیر',
    departure: 'تهران',
    image: 'https://s.winoper.com/winoper/Tour-94d779ac.jpeg',
  },
  {
    id: 10504,
    slug: 'nayor-to-sobatan',
    title: 'پیمایش نئور به سوباتان',
    destination: 'اردبیل - گیلان',
    category: 'mountaineering',
    price: 15900000,
    dateStart: '۲ تیر',
    dateEnd: '۵ تیر',
    departure: 'تهران',
    image: 'https://s.winoper.com/winoper/Tour-1e959f66.jpeg',
  },
  {
    id: 10506,
    slug: 'suha-to-laton',
    title: 'سوها به لاتون',
    destination: 'گیلان - اردبیل',
    category: 'mountaineering',
    price: 15500000,
    dateStart: '۲ تیر',
    dateEnd: '۵ تیر',
    departure: 'تهران',
    image: 'https://s.winoper.com/winoper/Tour-1ceeec1a.jpeg',
  },
  {
    id: 10510,
    slug: 'rudtrip-chal-kandi',
    title: 'رودتریپ چال کندی تا توبیرون',
    destination: 'گیلان',
    category: 'nature',
    price: 17900000,
    dateStart: '۳ تیر',
    dateEnd: '۵ تیر',
    departure: 'تهران',
    image: 'https://s.winoper.com/winoper/Tour-9feac532.jpeg',
  },
  {
    id: 10594,
    slug: 'takht-soleiman',
    title: 'تخت سلیمان',
    destination: 'آذربایجان غربی',
    category: 'iran',
    price: 11500000,
    dateStart: '۱۰ تیر',
    dateEnd: '۱۲ تیر',
    departure: 'تهران (میدان آرژانتین)',
    image: 'https://s.winoper.com/winoper/Tour-2c6b918d.jpeg',
  },
  {
    id: 10590,
    slug: 'paddle-board',
    title: 'پدل‌بورد',
    destination: 'تهران - اطراف',
    category: 'water',
    price: 5900000,
    dateStart: '۱۲ تیر',
    dateEnd: '۱۲ تیر',
    departure: 'تهران',
    image: 'https://s.winoper.com/winoper/Tour-d645dc97.jpeg',
  },
  {
    id: 10592,
    slug: 'safari-sobatan-july',
    title: 'سافاری سوباتان',
    destination: 'اردبیل - گیلان',
    category: 'nature',
    price: 11500000,
    dateStart: '۱۷ تیر',
    dateEnd: '۱۹ تیر',
    departure: 'تهران',
    image: 'https://s.winoper.com/winoper/Tour-3d8e83f8.jpeg',
  },
  {
    id: 10593,
    slug: 'yeilaq-masal',
    title: 'ییلاق ماسال',
    destination: 'گیلان',
    category: 'nature',
    price: 10500000,
    dateStart: '۱۷ تیر',
    dateEnd: '۱۹ تیر',
    departure: 'تهران',
    image: 'https://s.winoper.com/winoper/Tour-c65b2e08.jpeg',
  },
  {
    id: 10588,
    slug: 'rafting-zayandeh-rud',
    title: 'رفتینگ زاینده رود',
    destination: 'اصفهان',
    category: 'water',
    price: 5950000,
    dateStart: '۱۸ تیر',
    dateEnd: '۱۹ تیر',
    departure: 'تهران',
    image: 'https://s.winoper.com/winoper/Tour-c658f186.jpeg',
  },
  {
    id: 10589,
    slug: 'yeilaq-javaherdash',
    title: 'ییلاق جواهردشت',
    destination: 'گیلان',
    category: 'nature',
    price: 10500000,
    dateStart: '۲۴ تیر',
    dateEnd: '۲۶ تیر',
    departure: 'تهران',
    image: 'https://s.winoper.com/winoper/Tour-cc253aac.jpeg',
  },
];

export const categories = [
  { id: 'all', label: 'همه تورها' },
  { id: 'nature', label: 'طبیعت‌گردی' },
  { id: 'mountaineering', label: 'کوهنوردی' },
  { id: 'iran', label: 'گردشگری ایران' },
  { id: 'water', label: 'ورزش‌های آبی' },
  { id: 'world', label: 'تورهای خارجی' },
];

export function formatPrice(price: number): string {
  return price.toLocaleString('fa-IR') + ' تومان';
}

function netlifyImg(url: string, width: number, height?: number, quality = 75): string {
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
