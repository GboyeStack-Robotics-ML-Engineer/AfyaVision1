import { HealthCase } from './types';

export const mockCases: HealthCase[] = [
  {
    id: '1',
    timestamp: Date.now() - 3600000 * 2,
    location: { lat: 6.5244, lng: 3.3792, village: 'Ikorodu' },
    symptoms: 'High fever, cough',
    diagnosis: 'Malaria',
    severity: 'MEDIUM',
    outbreakAlert: false,
  },
  {
    id: '2',
    timestamp: Date.now() - 3600000 * 5,
    location: { lat: 6.4547, lng: 3.3888, village: 'Lagos Island' },
    symptoms: 'Rapid breathing, chest indrawing',
    diagnosis: 'Pneumonia',
    severity: 'HIGH',
    outbreakAlert: true,
  },
  {
    id: '3',
    timestamp: Date.now() - 3600000 * 1,
    location: { lat: 6.6018, lng: 3.3515, village: 'Ikeja' },
    symptoms: 'Watery diarrhea, vomiting',
    diagnosis: 'Cholera',
    severity: 'CRITICAL',
    outbreakAlert: true,
  },
  {
    id: '4',
    timestamp: Date.now() - 3600000 * 12,
    location: { lat: 7.3775, lng: 3.9470, village: 'Ibadan North' },
    symptoms: 'Fever, headache',
    diagnosis: 'Malaria',
    severity: 'LOW',
    outbreakAlert: false,
  },
  {
    id: '5',
    timestamp: Date.now() - 3600000 * 0.5,
    location: { lat: 6.5244, lng: 3.3792, village: 'Ikorodu' },
    symptoms: 'High fever, chills',
    diagnosis: 'Malaria',
    severity: 'MEDIUM',
    outbreakAlert: false,
  }
];
