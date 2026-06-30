// ─────────────────────────────────────────────────────────────────────────────
// Winoper API — TripUp seller (sellerId=305)
//
// Base URL: https://api.winoper.com/api
//   Site data:   GET /sale-website/public/tripup
//   Tour detail: GET /Tour/{id}?sellerId=305
//   Reservation: POST /tour/{id}/reservation/session/{sessionId}
// ─────────────────────────────────────────────────────────────────────────────

// ── Shared primitives ─────────────────────────────────────────────────────────

/**
 * ISO 8601 datetime string, e.g. "2026-07-01T21:00:00"
 * All times are in Tehran local time (IRST, UTC+3:30).
 */
type ISODateTime = string;

/** CDN URL pointing to Winoper's image server (s.winoper.com). */
type ImageUrl = string;

/**
 * Vehicle type codes used throughout the API.
 * - `"Bus25"`      — VIP 25-seater coach (Scania or similar)
 * - `"PrivateCar"` — private / chartered car
 */
export type VehicleTypeCode = 'Bus25' | 'PrivateCar' | string;

/**
 * Human-readable vehicle title returned in session detail.
 * Examples: "اسکانیا ( vip 25 نفره)", "خودروی شخصی"
 */
export type VehicleTypeTitle = string;

/**
 * Accommodation label. Examples seen in production:
 * - `"هتل چهار ستاره"`     — 4-star hotel
 * - `"خانه محلی"`          — local family house
 * - `"اقامتگاه بومگردی"`  — eco-guesthouse
 * - `"کلبه جنگلی"`         — forest cabin
 * - `"ویلا دربستی"`        — private villa (closed-door rental)
 * - `"بدون اقامت"`         — no accommodation (day trip)
 * - `"کمپ"`                — camping
 */
export type AccommodationLabel = string;

/**
 * Tags attached to a tour. For `futureTours` these are category labels.
 * Examples: "تورهای چندروزه", "تورهای یک‌روزه", "سفرهای نوروز"
 */
export type TourTag = string;

/**
 * Tour style (nature/activity category).
 * Examples: "طبيعت گردي", "کوهنوردي", "رودتریپ"
 */
export type TourStyle = string;

/**
 * Session registration status.
 * - `"ActiveRegistration"` — open for booking
 * - `"FullCapacity"`       — sold out
 * - `"Closed"`             — registration window passed
 * - `"Cancelled"`          — tour cancelled
 */
export type SessionStatus = 'ActiveRegistration' | 'FullCapacity' | 'Closed' | 'Cancelled' | string;

/**
 * Tour type.
 * - `"SimpleTour"` — the only observed value; standard tour with sessions.
 */
export type TourType = 'SimpleTour' | string;

/**
 * Tour publication status.
 * - `"Enabled"`  — visible and active
 * - `"Disabled"` — hidden
 */
export type TourStatus = 'Enabled' | 'Disabled' | string;

// ── Site API — GET /sale-website/public/tripup ────────────────────────────────

export interface SiteApiResponse {
  saleWebsite: SaleWebsite;
}

export interface SaleWebsite {
  hasDedicatedDomain: boolean;
  domain: string | null;
  colorPalette: string | null;
  policy: string | null;
  customHeadElements: string | null;
  customBodyElements: string | null;
  customFooterElements: string | null;
  certificatePhotoName: string | null;
  planType: string | null;
  websiteFeatures: string[];
  tags: TourTag[];
  productStoreTags: string[];
  metaData: SiteMetaData;
  owner: SellerProfile;
  futureTours: FutureTour[];
  previouslyHeldTours: FutureTour[];
  featuredTours: FeaturedTour[];
  linkGroups: unknown[];
}

export interface SiteMetaData {
  /** Total number of tours ever held by this seller. */
  toursHeldCount: number;
  /** Total number of tour-days held (sum of durations). */
  toursHeldDayCount: number;
  /** Total number of online ticket sales. */
  onlineSaleCount: number;
  /** Total number of passengers served. */
  passengersCount: number;
}

/**
 * Lightweight tour summary — used in the main tour listing grid.
 * Does NOT include accommodation, vehicle type, or session detail.
 * Those fields are only available in `FeaturedTour` or the Tour Detail endpoint.
 */
export interface FutureTour {
  id: number;
  title: string;
  /** Base price per adult in IRR (Iranian Rial). Divide by 10 for Toman. */
  price: number;
  type: TourType;
  /** Number of sessions still open for registration. */
  remainingSessionCount: number;
  /** Earliest session start time. */
  start: ISODateTime;
  /** Latest session end time. */
  end: ISODateTime;
  /** Primary photo URL (CDN). */
  photo: ImageUrl;
  cityId: number;
  /** Departure city name, e.g. "تهران". */
  cityName: string;
  styleId: number;
  style: TourStyle;
  /** Seats remaining across all active sessions combined. */
  remainingCapacity: number;
  /**
   * Category and promotional tags.
   * Observed values: "تورهای چندروزه", "تورهای یک‌روزه", "سفرهای نوروز"
   * Note: does NOT include accommodation or vehicle info — see FeaturedTour.
   */
  tags: TourTag[];
}

/**
 * Richer tour card used in the hero slider.
 * Returned in `saleWebsite.featuredTours[]`.
 * Includes accommodation and vehicle type, plus multiple photos.
 */
export interface FeaturedTour {
  id: number;
  userId: number;
  title: string;
  /** Ordered list of photo URLs; use [0] for hero bg, [1] for thumbnail. */
  photos: ImageUrl[];
  /** Base price per adult in IRR. */
  price: number;
  startTime: ISODateTime;
  endTime: ISODateTime;
  /**
   * Accommodation types for this tour.
   * See `AccommodationLabel` for documented values.
   */
  accommodations: AccommodationLabel[];
  /** Minimum allowed passenger age. */
  startAge: number;
  /** Maximum allowed passenger age. */
  endAge: number;
  /**
   * Vehicle type codes for this tour.
   * See `VehicleTypeCode` for documented values.
   * Examples: ["Bus25"], ["PrivateCar"]
   */
  vehicleTypes: VehicleTypeCode[];
  /** Departure city name, e.g. "تهران". */
  startCity: string;
  styleId: number;
  style: TourStyle;
}

// ── Tour Detail API — GET /Tour/{id}?sellerId=305 ─────────────────────────────

export interface TourDetailResponse {
  type: TourType;
  status: TourStatus;
  title: string;
  slug: string;
  photos: ImageUrl[];
  /** Rich HTML string — may contain Persian text with inline styles. */
  description: string | null;
  startCityId: number;
  /** Departure city name, e.g. "تهران". */
  startCityName: string;
  /** Specific departure location text, e.g. "میدان آرژانتین". */
  startPlaceText: string | null;
  endPlaceText: string | null;
  latitude: number | null;
  longitude: number | null;
  isAbroad: boolean;
  styleId: number;
  styleName: TourStyle;
  hardshipId: number | null;
  /**
   * Difficulty level label.
   * Examples: "درجه سختي يک", "درجه سختي دو", "درجه سختي سه"
   */
  hardshipName: string | null;
  hardshipDescription: string | null;
  showHardShipDescriptionInBuyTime: boolean;
  /**
   * Accommodation types for this tour.
   * See `AccommodationLabel` for documented values.
   */
  accommodations: AccommodationLabel[];
  /** Minimum passenger age. */
  startAge: number | null;
  /** Maximum passenger age. */
  endAge: number | null;
  /** Rich HTML string describing the day-by-day itinerary. */
  dailyProgram: string | null;
  /** List of items passengers should bring. */
  checklists: string[];
  /**
   * Services included in the tour price.
   * Examples: "اتوبوس vip", "راهنماي طبيعت گردي", "بيمه", "صبحانه"
   */
  services: string[];
  extraItems: unknown[];
  localLeaderFullName: string | null;
  localLeaderPhoto: ImageUrl | null;
  extraFieldTitle: string | null;
  isExtraFieldDate: boolean;
  answerToExtraQuestionIsRequired: boolean;
  refundRules: RefundRule[];
  comments: unknown[];
  tags: TourTag[];
  sessions: TourSession[];
  tourLeaderView: SellerProfile;
  tourSeller: unknown | null;
  feedbacks: unknown | null;
  locationImage: ImageUrl | null;
  /** HTML string shown to passengers after booking. */
  ticketNote: string | null;
  travelHistoryMeta: unknown | null;
  embeddedVideoTitle: string | null;
  embeddedVideoLocation: string | null;
  definitionInstallments: unknown[];
  isActive: boolean;
  created: ISODateTime;
  modified: ISODateTime;
}

export interface TourSession {
  id: number;
  /** Price per adult in IRR. */
  price: number;
  /** Price per child (under 12) in IRR. Null means 50% of adult price. */
  childPrice: number | null;
  /** Price per infant in IRR. */
  infantPrice: number | null;
  /** Total remaining seats in this specific session. */
  capacity: number;
  startTime: ISODateTime;
  endTime: ISODateTime;
  registrationEndTime: ISODateTime;
  vehicles: SessionVehicle[];
  isFinished: boolean;
  status: SessionStatus;
}

export interface SessionVehicle {
  id: number;
  /**
   * Vehicle type code.
   * See `VehicleTypeCode`: "Bus25" | "PrivateCar" | …
   */
  type: VehicleTypeCode;
  /** Whether passengers can choose their seat on this bus. */
  busPassengersCanChooseSeat: boolean;
  /** Additional vehicle fee in IRR (usually 0). */
  price: number;
  /**
   * Human-readable vehicle description.
   * Examples: "اسکانیا ( vip 25 نفره)", "خودروی شخصی"
   */
  typeTitle: VehicleTypeTitle;
  remainingCapacity: number | null;
}

export interface RefundRule {
  id: number;
  /** Cancellation allowed up to this many days before departure. */
  daysBefore: number;
  /** Penalty charged as a percentage of the ticket price (0–100). */
  penaltyPercent: number;
}

export interface SellerProfile {
  id: number;
  fullName: string;
  photo: ImageUrl | null;
  mobile: string;
  instagram: string | null;
  telegram: string | null;
  rating: number;
  brand: string;
  commission: number;
  commissionIsInPercent: boolean;
  gettingVAT: boolean;
  vatPercentage: number;
}
