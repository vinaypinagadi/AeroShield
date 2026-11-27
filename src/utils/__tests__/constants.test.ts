import { describe, it, expect } from 'vitest';
import {
  WHO_DAILY_PM25_LIMIT_UG_M3,
  AVERAGE_DAILY_INHALATION_VOLUME_M3,
  WHO_TOTAL_DAILY_PM25_THRESHOLD_UG,
  BERKELEY_EARTH_CIGARETTE_EQUIV_RATIO,
  TIDAL_BREATHING_RATES,
  INVERSION_PEAK_HOURS,
  INFILTRATION_FACTORS,
  PROXIMITY_HAZARD_MULTIPLIERS,
  COMMUTE_EXPOSURE_WEIGHTS,
} from '../constants';

describe('Scientific Environmental Constants & Formula Verification', () => {
  it('validates WHO 2021 air quality guideline thresholds', () => {
    expect(WHO_DAILY_PM25_LIMIT_UG_M3).toBe(15);
    expect(AVERAGE_DAILY_INHALATION_VOLUME_M3).toBe(14);
    expect(WHO_TOTAL_DAILY_PM25_THRESHOLD_UG).toBe(210);
  });

  it('validates Berkeley Earth cigarette particulate equivalence ratio', () => {
    expect(BERKELEY_EARTH_CIGARETTE_EQUIV_RATIO).toBe(22);
  });

  it('verifies human tidal breathing rates reflect resting vs active exertion', () => {
    expect(TIDAL_BREATHING_RATES.activeOutdoorCommute).toBeGreaterThan(
      TIDAL_BREATHING_RATES.transitPassenger
    );
    expect(TIDAL_BREATHING_RATES.transitPassenger).toBeGreaterThan(
      TIDAL_BREATHING_RATES.restingIndoor
    );
    expect(TIDAL_BREATHING_RATES.restingIndoor).toBe(0.6);
    expect(TIDAL_BREATHING_RATES.activeOutdoorCommute).toBe(1.8);
  });

  it('verifies thermal inversion diurnal window hours', () => {
    expect(INVERSION_PEAK_HOURS.morningStart).toBe('06:00');
    expect(INVERSION_PEAK_HOURS.morningEnd).toBe('09:30');
    expect(INVERSION_PEAK_HOURS.optimalSolarWindowStart).toBe('12:30');
    expect(INVERSION_PEAK_HOURS.optimalSolarWindowEnd).toBe('15:00');
    expect(INVERSION_PEAK_HOURS.maxCrossVentilationMinutes).toBe(15);
  });

  it('verifies building envelope infiltration factors order', () => {
    expect(INFILTRATION_FACTORS.tightly_sealed_hvac).toBeLessThan(
      INFILTRATION_FACTORS.moderately_sealed
    );
    expect(INFILTRATION_FACTORS.moderately_sealed).toBeLessThan(
      INFILTRATION_FACTORS.natural_drafty
    );
    expect(INFILTRATION_FACTORS.natural_drafty).toBeLessThan(
      INFILTRATION_FACTORS.cross_ventilated
    );
  });

  it('verifies proximity hazard multipliers strictly reflect diesel and biomass plumes', () => {
    expect(PROXIMITY_HAZARD_MULTIPLIERS.near_agricultural_burn).toBe(1.50);
    expect(PROXIMITY_HAZARD_MULTIPLIERS.near_industrial).toBe(1.40);
    expect(PROXIMITY_HAZARD_MULTIPLIERS.near_highway).toBe(1.35);
    expect(PROXIMITY_HAZARD_MULTIPLIERS.dense_urban).toBe(1.15);
    expect(PROXIMITY_HAZARD_MULTIPLIERS.suburban).toBe(1.0);
  });

  it('verifies commute exposure weights rank active transit above EV carpools', () => {
    expect(COMMUTE_EXPOSURE_WEIGHTS.walking_cycling).toBe(1.80);
    expect(COMMUTE_EXPOSURE_WEIGHTS.two_wheeler_motorcycle).toBe(1.60);
    expect(COMMUTE_EXPOSURE_WEIGHTS.private_car_ice).toBe(1.0);
    expect(COMMUTE_EXPOSURE_WEIGHTS.carpool_ev).toBe(0.65);
    expect(COMMUTE_EXPOSURE_WEIGHTS.work_from_home).toBe(0.15);
  });
});
