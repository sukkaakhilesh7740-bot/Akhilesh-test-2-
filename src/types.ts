export interface Appointment {
  id: string;
  tokenNumber: string;
  patientName: string;
  phoneNumber: string;
  appointmentDate: string;
  timeSlot: string;
  serviceCategory: string;
  doctorName?: string;
  notes?: string;
  isEmergency?: boolean;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Rescheduled';
  createdAt: string;
  preferredLanguage?: string;
}

export interface DentalService {
  id: string;
  title: string;
  category: 'Restorative' | 'Cosmetic' | 'Surgical' | 'Pediatric' | 'Preventive' | 'Orthodontic';
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  highVolumeKeywords: string[];
  benefits: string[];
  procedureSteps: string[];
  duration: string;
  priceEstimate: string;
  suitableFor: string[];
  faqs: { question: string; answer: string }[];
  isPopular?: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  qualifications: string;
  specialization: string;
  experienceYears: number;
  bio: string;
  availableDays: string;
  timing: string;
  image: string;
  regNumber: string;
  phone?: string;
  email?: string;
  isChiefSpecialist?: boolean;
}

export interface LocationCoverage {
  mandal: string;
  distanceFromClinic: string;
  travelTime: string;
  landmarks: string[];
  searchKeywords: string[];
  busRouteInfo: string;
}

export interface PatientReview {
  id: string;
  name: string;
  location: string;
  treatment: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  treatmentType: string;
  description: string;
  timeTaken: string;
  patientAge: string;
  highlights: string[];
  beforeImage: string;
  afterImage: string;
}
