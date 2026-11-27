/**
 * Scientific Environmental Health & Atmospheric Constants
 * Based on WHO (2021), US EPA, CPCB, and Berkeley Earth scientific standards.
 */

/**
 * World Health Organization (WHO) 2021 Global Air Quality Guidelines
 * 24-hour mean limit for PM2.5 in ambient air: 15 µg/m³
 */
export const WHO_DAILY_PM25_LIMIT_UG_M3 = 15;

/**
 * Standard adult daily resting air inhalation volume in m³
 * Average tidal breathing of 0.6 m³/hour across 24 hours ≈ 14.4 m³ (modeled as 14.0 m³)
 */
export const AVERAGE_DAILY_INHALATION_VOLUME_M3 = 14;

/**
 * WHO 24-hour total inhaled PM2.5 threshold: 15 µg/m³ * 14 m³ = 210 µg
 */
export const WHO_TOTAL_DAILY_PM25_THRESHOLD_UG = WHO_DAILY_PM25_LIMIT_UG_M3 * AVERAGE_DAILY_INHALATION_VOLUME_M3; // 210 µg

/**
 * Berkeley Earth epidemiological approximation:
 * Inhalation of 22 µg/m³ of PM2.5 over 24 hours delivers alveolar particulate
 * deposition roughly equivalent to smoking 1 cigarette.
 */
export const BERKELEY_EARTH_CIGARETTE_EQUIV_RATIO = 22;

/**
 * Human tidal breathing volume rates (m³/hour)
 */
export const TIDAL_BREATHING_RATES = {
  restingIndoor: 0.6,
  activeOutdoorCommute: 1.8,
  transitPassenger: 1.0,
} as const;

/**
 * Thermal Inversion Diurnal Hours
 */
export const INVERSION_PEAK_HOURS = {
  morningStart: '06:00',
  morningEnd: '09:30',
  eveningStart: '18:30',
  eveningEnd: '22:30',
  optimalSolarWindowStart: '12:30',
  optimalSolarWindowEnd: '15:00',
  maxCrossVentilationMinutes: 15,
} as const;

/**
 * Baseline building infiltration penetration fractions (outdoor to indoor)
 */
export const INFILTRATION_FACTORS = {
  tightly_sealed_hvac: 0.20,
  moderately_sealed: 0.50,
  natural_drafty: 0.75,
  cross_ventilated: 0.85,
} as const;

/**
 * Proximity hazard outdoor PM2.5 concentration multipliers
 */
export const PROXIMITY_HAZARD_MULTIPLIERS = {
  suburban: 1.0,
  dense_urban: 1.15,
  near_highway: 1.35,
  near_industrial: 1.40,
  near_agricultural_burn: 1.50,
} as const;

/**
 * Commute transit exposure inhalation weights
 */
export const COMMUTE_EXPOSURE_WEIGHTS = {
  work_from_home: 0.15,
  carpool_ev: 0.65,
  public_transit_bus_metro: 0.80,
  private_car_ice: 1.0,
  two_wheeler_motorcycle: 1.60,
  walking_cycling: 1.80,
} as const;
