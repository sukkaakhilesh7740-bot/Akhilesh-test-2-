import { DentalService, Doctor, LocationCoverage, PatientReview, BeforeAfterCase } from '../types';
import drAkhileshImg from '../assets/images/dr_akhilesh_profile_1787295819574.jpg';

export const CLINIC_INFO = {
  name: "Sri Sai Balaji Multi-Speciality Dental Hospital & Laser Implant Center",
  shortName: "Kamareddy Dental Hospital",
  tagline: "Kamareddy's Most Trusted Super Speciality Dental Hospital Since 2012",
  address: "H.No. 4-2-108, Beside Union Bank, Opp. Old Bus Stand, Ashok Nagar Main Road, Kamareddy, Telangana 503111",
  landmark: "Beside Union Bank & Near Old Bus Stand, Ashok Nagar",
  phonePrimary: "+91 94401 28990",
  phoneSecondary: "+91 8468 223344",
  emergencyPhone: "+91 94401 28990",
  whatsappNumber: "919440128990",
  email: "care@kamareddydentalhospital.com",
  timing: "Mon - Sat: 8:30 AM – 9:00 PM | Sunday: 9:00 AM – 2:00 PM (24/7 Emergency Available)",
  googleRating: 4.9,
  totalReviews: 1850,
  yearsOfExcellence: 14,
  patientsTreated: 45000,
  doctorsCount: 6,
  districtsServed: "Kamareddy, Nizamabad, Medak, Rajanna Sircilla",
};

export const HIGH_VOLUME_DENTAL_KEYWORDS = [
  "Best Dental Hospital in Kamareddy",
  "Top Dentist in Kamareddy",
  "Painless Root Canal Treatment in Kamareddy",
  "Dental Implants Specialist Kamareddy",
  "Laser Teeth Whitening Kamareddy",
  "Invisible Braces & Clear Aligners Kamareddy",
  "Teeth Cleaning & Polishing Scaling",
  "Wisdom Tooth Removal Surgery Kamareddy",
  "Kids Dental Clinic Kamareddy",
  "Zirconia Dental Crown & Ceramic Bridge",
  "Emergency 24/7 Dentist in Kamareddy",
  "Cosmetic Smile Makeover & Veneers",
  "Gum Disease & Pyorrhea Laser Treatment",
  "Affordable Dental Clinic Kamareddy",
  "Full Mouth Dental Rehabilitation",
  "Tooth Extraction & Minor Oral Surgery",
  "BPS Dentures & False Teeth Kamareddy",
  "Bleeding Gums Treatment Near Me"
];

export const LOCATION_COVERAGE_DATA: LocationCoverage[] = [
  {
    mandal: "Kamareddy Town & Ashok Nagar",
    distanceFromClinic: "0.2 km",
    travelTime: "2 mins",
    landmarks: ["Old Bus Stand", "Station Road", "Gandhi Chowk", "Vidyanagar", "Sirsilla Road", "Nizamabad Bypass"],
    searchKeywords: [
      "Dentist in Ashok Nagar Kamareddy",
      "Dental hospital near Kamareddy Bus Stand",
      "Station Road Kamareddy dental clinic",
      "Gandhi Chowk dental surgeon",
      "Vidyanagar Kamareddy teeth clinic"
    ],
    busRouteInfo: "Direct walking distance from Main Bus Station and Kamareddy Railway Station."
  },
  {
    mandal: "Banswada",
    distanceFromClinic: "48 km",
    travelTime: "50 mins",
    landmarks: ["Banswada Bus Station", "Old Banswada", "Tadkol", "Kollur Road"],
    searchKeywords: [
      "Best Dental Hospital for Banswada patients",
      "Root canal doctor near Banswada",
      "Dental implant surgeon Banswada to Kamareddy",
      "Teeth braces specialist Banswada"
    ],
    busRouteInfo: "Regular TSRTC express buses every 15 minutes to Kamareddy Old Bus Stand."
  },
  {
    mandal: "Yellareddy",
    distanceFromClinic: "38 km",
    travelTime: "40 mins",
    landmarks: ["Yellareddy X Roads", "Nizam Sagar Link", "Gandhari Bypass"],
    searchKeywords: [
      "Dentist near Yellareddy",
      "Kamareddy dental hospital for Yellareddy patients",
      "Teeth fixing and dentures Yellareddy",
      "Painless tooth extraction Yellareddy"
    ],
    busRouteInfo: "Direct bus line along Medak-Kamareddy state highway stopping near clinic."
  },
  {
    mandal: "Bhiknoor",
    distanceFromClinic: "18 km",
    travelTime: "20 mins",
    landmarks: ["Bhiknoor Siddi Ramappa Temple", "NH-44 Toll", "Rythu Bazar"],
    searchKeywords: [
      "Dental clinic near Bhiknoor",
      "Dentist Bhiknoor Kamareddy NH 44",
      "Fast emergency toothache clinic Bhiknoor"
    ],
    busRouteInfo: "Located right off NH-44 highway express route into Kamareddy town."
  },
  {
    mandal: "Domakonda",
    distanceFromClinic: "15 km",
    travelTime: "18 mins",
    landmarks: ["Domakonda Fort", "Gadi Kot", "Main Market"],
    searchKeywords: [
      "Dentist Domakonda",
      "Dental hospital Domakonda Kamareddy",
      "Root canal treatment Domakonda"
    ],
    busRouteInfo: "Auto & bus service directly arrives at Kamareddy Old Bus Stand (2 mins walk to clinic)."
  },
  {
    mandal: "Ramareddy",
    distanceFromClinic: "22 km",
    travelTime: "25 mins",
    landmarks: ["Ramareddy Cross Road", "Gollapally", "Kanna Reddy"],
    searchKeywords: [
      "Dentist in Ramareddy mandal",
      "Dental care center Ramareddy Kamareddy",
      "Teeth replacement Ramareddy"
    ],
    busRouteInfo: "Frequent bus connectivity connecting Ramareddy via Sircilla road into Kamareddy."
  },
  {
    mandal: "Machareddy & Palvancha",
    distanceFromClinic: "24 km",
    travelTime: "30 mins",
    landmarks: ["Machareddy Police Station", "Chukkapur", "Bhavanipet"],
    searchKeywords: [
      "Dentist Machareddy",
      "Dental implants and caps Machareddy",
      "Top teeth doctor near Machareddy"
    ],
    busRouteInfo: "State transport buses running every 20 minutes."
  },
  {
    mandal: "Tadwai & Gandhari",
    distanceFromClinic: "35 km",
    travelTime: "40 mins",
    landmarks: ["Tadwai X Road", "Gandhari Forest Road", "Devanpally"],
    searchKeywords: [
      "Dentist near Tadwai",
      "Gandhari to Kamareddy dental specialist",
      "Kids dentist and tooth filling Tadwai"
    ],
    busRouteInfo: "Banswada-Kamareddy highway connectivity with drop off at Bus stand."
  },
  {
    mandal: "Pitlam & Nizamsagar",
    distanceFromClinic: "52 km",
    travelTime: "55 mins",
    landmarks: ["Nizamsagar Dam Road", "Pitlam Bus Stand", "Madnoor Border"],
    searchKeywords: [
      "Best dental hospital near Pitlam",
      "Nizamsagar dental implant clinic",
      "Clear braces orthodontist Pitlam"
    ],
    busRouteInfo: "Direct bus connectivity from Nizamsagar highway straight to Kamareddy."
  }
];

export const DENTAL_SERVICES_DATA: DentalService[] = [
  {
    id: "root-canal-treatment",
    title: "Painless Root Canal Treatment (RCT)",
    category: "Restorative",
    shortDesc: "Save infected or deeply decayed teeth with advanced single-sitting rotary microscope RCT.",
    fullDesc: "Our computer-assisted Rotary Endodontic system allows 100% painless, single-visit root canal therapy. We remove infection from the dental pulp, disinfect micro-canals with 3D ultrasonic irrigation, and seal with bio-ceramic sealers. Topped with custom CAD/CAM Zirconia or Ceramic crowns.",
    iconName: "Stethoscope",
    isPopular: true,
    highVolumeKeywords: [
      "Root Canal Treatment in Kamareddy",
      "Painless RCT Clinic Kamareddy",
      "Single Sitting Root Canal Cost",
      "Best Endodontist in Kamareddy",
      "Dental Cap & Ceramic Crown Kamareddy",
      "Tooth Nerve Pain Relief Kamareddy"
    ],
    benefits: [
      "Preserves your natural tooth structure for life",
      "Zero pain with computer-controlled local anesthesia",
      "Completed in just 45 minutes (Single Sitting RCT)",
      "High-precision digital apex locators prevent under/over filling",
      "Backed by 10-15 Year Warranty on Zirconia Caps"
    ],
    procedureSteps: [
      "Digital RVG X-Ray & 3D infection mapping",
      "Painless computerized numbing of the target area",
      "Rotary cleaning & disinfection of root canals",
      "Bio-inert Gutta Percha filling & sealing",
      "Digital 3D scanning for custom Zirconia Crown"
    ],
    duration: "40 - 60 Mins (1 to 2 visits)",
    priceEstimate: "₹2,499 - ₹4,999 (Inclusive of X-Ray)",
    suitableFor: [
      "Severe throbbing toothache especially at night",
      "Sensitivity while drinking hot or cold items",
      "Pus discharge, swelling or gum boil near tooth",
      "Broken or deeply cracked tooth exposing pulp"
    ],
    faqs: [
      {
        question: "Is Root Canal Treatment painful at Kamareddy Dental Hospital?",
        answer: "No! With our modern computerized numbing and rotary nickel-titanium instruments, 98% of patients experience zero pain during or after the procedure."
      },
      {
        question: "Can RCT be finished in a single sitting?",
        answer: "Yes, unless there is acute active pus infection requiring calcium hydroxide medicament, most RCTs are completed smoothly in a single 45-minute sitting."
      }
    ]
  },
  {
    id: "dental-implants",
    title: "Permanent Dental Implants & Full Mouth Rehabilitation",
    category: "Surgical",
    shortDesc: "Permanent titanium and zirconia root implants that feel, chew, and look just like natural teeth.",
    fullDesc: "Missing teeth can impair speech, digestion, and facial structure. We specialize in Swiss & German certified Titanium Implants, Immediate Loading Implants, All-on-4 / All-on-6 full arch restorations, and bone grafting with digital guided surgical precision.",
    iconName: "Sparkles",
    isPopular: true,
    highVolumeKeywords: [
      "Dental Implants in Kamareddy",
      "Best Dental Implant Surgeon Kamareddy",
      "Permanent Teeth Replacement Kamareddy",
      "Full Mouth Dental Implants Cost",
      "All-on-4 Dental Implants Kamareddy",
      "Fixed Dentures and Teeth"
    ],
    benefits: [
      "Permanent solution that lasts 25+ years to lifetime",
      "Chew hard foods (apples, mutton, nuts) with 100% bite force",
      "Prevents facial bone loss and hollow cheek aging",
      "No damage to adjacent healthy natural teeth",
      "Custom monolithic zirconia teeth made with German milling"
    ],
    procedureSteps: [
      "CBCT 3D Bone Density scan and virtual planning",
      "Minimally invasive keyhole implant placement",
      "Osseointegration (bone fusion) phase",
      "Digital optical scan for final custom teeth crown",
      "Fixed permanent tooth delivery and bite calibration"
    ],
    duration: "Keyhole placement in 20 mins per implant",
    priceEstimate: "₹18,000 - ₹35,000 (Based on Swiss/German system)",
    suitableFor: [
      "Single or multiple missing teeth due to decay or injury",
      "Loose, uncomfortable traditional dentures",
      "Difficulty in chewing food and speech clarity",
      "Patients needing complete upper or lower teeth restoration"
    ],
    faqs: [
      {
        question: "Are dental implants safe for diabetic patients in Kamareddy?",
        answer: "Yes, controlled diabetic patients can safely receive dental implants. We perform pre-procedure HbA1c screening and use laser-assisted sterile protocols for optimal healing."
      }
    ]
  },
  {
    id: "teeth-whitening-cleaning",
    title: "Laser Teeth Whitening & Ultrasonic Scaling",
    category: "Cosmetic",
    shortDesc: "Transform stained, yellow teeth into a sparkling bright white smile in just 45 minutes.",
    fullDesc: "Remove stubborn tobacco, tea, coffee, fluorosis, and tartar stains with German Ultrasonic Scalers and advanced Cold Blue LED Laser Bleaching. 100% enamel-safe treatment that brightens teeth by up to 6 to 8 shades in a single sitting.",
    iconName: "Sun",
    isPopular: true,
    highVolumeKeywords: [
      "Teeth Whitening in Kamareddy",
      "Teeth Cleaning and Polishing Cost",
      "Laser Teeth Bleaching Kamareddy",
      "Remove Tobacco & Pan Stains Teeth",
      "Fluorosis Teeth Treatment Kamareddy",
      "Deep Ultrasonic Scaling"
    ],
    benefits: [
      "Instant 6-8 shade brighter white smile",
      "Removes bad breath (halitosis) and hardened calculus",
      "Strengthens gums and prevents bleeding pyorrhea",
      "Zero enamel thinning – 100% medically proven safe",
      "Special fluorosis tint correction for regional water stains"
    ],
    procedureSteps: [
      "Ultrasonic tartar and plaque removal",
      "Diamond paste air-flow polishing",
      "Protective gingival barrier application for gums",
      "Laser photo-activated whitening gel application (3 cycles)",
      "Fluoride mineral glaze for long-lasting gloss"
    ],
    duration: "45 Minutes",
    priceEstimate: "Cleaning ₹800 - ₹1,500 | Laser Whitening ₹4,500 - ₹7,000",
    suitableFor: [
      "Yellow or discolored teeth before weddings/events",
      "Smokers, tea/coffee lovers with deep stains",
      "Swollen, bleeding gums or chronic bad breath",
      "Telangana regional water fluorosis brown patches"
    ],
    faqs: [
      {
        question: "Does teeth cleaning make teeth loose or create gaps?",
        answer: "No, this is a common myth! Cleaning only removes the infected tartar (calculus) that was pushing the gums away. Your gums will tighten and become healthier within days."
      }
    ]
  },
  {
    id: "invisible-aligners-braces",
    title: "Clear Invisible Aligners & Orthodontic Braces",
    category: "Orthodontic",
    shortDesc: "Straighten crooked, overlapping teeth and close gaps with invisible custom clear aligners.",
    fullDesc: "Say goodbye to metallic wires with US FDA approved Transparent Clear Aligners, self-ligating Damon Ceramic Braces, and traditional metal braces. 3D digital simulation shows your smile transformation before starting.",
    iconName: "Smile",
    isPopular: true,
    highVolumeKeywords: [
      "Clear Aligners in Kamareddy",
      "Invisible Braces Cost Kamareddy",
      "Teeth Clips Treatment Doctor",
      "Orthodontist in Kamareddy",
      "Crooked Teeth Alignment Near Me",
      "Teeth Gap Closing Treatment"
    ],
    benefits: [
      "Almost 100% invisible – no one notices you are wearing them",
      "Removable while eating, brushing, and attending functions",
      "Faster alignment with predictive AI 3D software",
      "No painful wire cuts or mouth ulcers",
      "Flexible monthly installment (EMI) options available"
    ],
    procedureSteps: [
      "3D Intraoral digital scan (no messy clay molds)",
      "Digital 3D Smile Simulator video review",
      "Custom set of medical-grade aligners fabricated",
      "Wear aligners for 20-22 hours daily",
      "Periodic progress checkups (can be monitored virtually)"
    ],
    duration: "6 - 14 Months depending on case",
    priceEstimate: "Braces from ₹22,000 | Clear Aligners from ₹45,000 (EMI Available)",
    suitableFor: [
      "Forward projecting front teeth (rabbit teeth)",
      "Crowded, overlapping or rotated teeth",
      "Spacing and gaps between front or side teeth",
      "Improper bite, crossbite or underbite"
    ],
    faqs: [
      {
        question: "Is there an age limit for braces or clear aligners?",
        answer: "Not at all! Teeth can be moved at any age from 9 years old up to 60+ as long as your gums and bone support are healthy."
      }
    ]
  },
  {
    id: "wisdom-tooth-surgery",
    title: "Painless Wisdom Tooth Extraction & Oral Surgery",
    category: "Surgical",
    shortDesc: "Expert surgical removal of impacted, tilted, or painful third molar wisdom teeth.",
    fullDesc: "Impacted wisdom teeth often cause intense jaw pain, earaches, and damage to adjacent molars. Our Maxillofacial Surgeons perform painless surgical extractions with piezosurgery and laser soft-tissue management.",
    iconName: "Activity",
    highVolumeKeywords: [
      "Wisdom Tooth Removal Kamareddy",
      "Impacted Tooth Surgery Cost",
      "Oral and Maxillofacial Surgeon Kamareddy",
      "Jaw Pain and Swelling Wisdom Tooth",
      "Painless Tooth Extraction Clinic"
    ],
    benefits: [
      "Immediate relief from severe jaw throbbing and neck pain",
      "Prevents decay in adjacent crucial second molars",
      "Piezosurgery minimizes bone loss and post-op swelling",
      "Fast recovery in 2-3 days with PRF healing therapy"
    ],
    procedureSteps: [
      "Full digital OPG X-ray to check nerve proximity",
      "Profound localized numbing",
      "Microsurgical sectioning and gentle removal",
      "Dissolvable suture placement and ice pack application"
    ],
    duration: "25 - 35 Minutes",
    priceEstimate: "Simple: ₹1,500 | Surgical Impaction: ₹3,500 - ₹5,500",
    suitableFor: [
      "Severe pain in the back of the jaw with difficulty opening mouth",
      "Food getting trapped and gum swelling behind last tooth",
      "Horizontally tilted wisdom tooth pushing other teeth",
      "Cysts or infections around impacted third molars"
    ],
    faqs: [
      {
        question: "Will my face swell up after wisdom tooth extraction?",
        answer: "With our minimally invasive technique and prescribed anti-inflammatory protocol, swelling is minimal and subsides within 48 hours."
      }
    ]
  },
  {
    id: "pediatric-kids-dentistry",
    title: "Kids & Pediatric Dentistry (Painless Child Dental Care)",
    category: "Pediatric",
    shortDesc: "Friendly, tear-free dental clinic environment designed specifically for children and toddlers.",
    fullDesc: "We provide milk tooth fillings, pit & fissure sealants to prevent cavities, fluoride varnish, habit-breaking appliances (for thumb sucking / tongue thrusting), and colorful zirconia crowns for kids.",
    iconName: "Heart",
    highVolumeKeywords: [
      "Best Kids Dentist in Kamareddy",
      "Pediatric Dental Clinic Kamareddy",
      "Child Milk Tooth Cavity Filling",
      "Fluoride Treatment for Children",
      "Thumb Sucking Appliance Kamareddy"
    ],
    benefits: [
      "100% fear-free, playful clinic atmosphere for kids",
      "Prevents premature loss of milk teeth which guides permanent teeth",
      "Protects developing enamel from sweet & chocolate cavities",
      "Gentle female pedodontist specialized in child psychology"
    ],
    procedureSteps: [
      "Friendly behavioral introduction & play session",
      "Painless colored filling / fluoride application",
      "Habit-breaking appliance fitting if needed",
      "Brave Child Medal & gift reward!"
    ],
    duration: "20 - 30 Minutes",
    priceEstimate: "₹500 - ₹2,000",
    suitableFor: [
      "Early childhood caries (bottle rot) in toddlers",
      "Tooth pain or cavities in milk teeth",
      "Thumb sucking, mouth breathing, or nail biting habits",
      "Fractured teeth during sports/play"
    ],
    faqs: [
      {
        question: "Why treat milk teeth if they will fall out anyway?",
        answer: "Milk teeth hold the exact space for permanent teeth. Losing them early leads to severe crookedness, chewing problems, and speech defects."
      }
    ]
  },
  {
    id: "cosmetic-smile-design",
    title: "Digital Smile Designing & Ceramic Veneers",
    category: "Cosmetic",
    shortDesc: "Celebrity smile makeovers with ultra-thin porcelain veneers, bonding, and gummy smile correction.",
    fullDesc: "Recreate your dream smile using AI-driven Digital Smile Design (DSD). We sculpt front teeth gaps, chipped corners, uneven gumlines, and deep discolorations with ultra-thin 0.3mm E-max porcelain veneers.",
    iconName: "Wand2",
    highVolumeKeywords: [
      "Smile Makeover in Kamareddy",
      "Dental Veneers Cost Kamareddy",
      "Composite Tooth Bonding Near Me",
      "Gummy Smile Laser Correction",
      "Celebrity Smile Design Telangana"
    ],
    benefits: [
      "Flawless natural aesthetics matching your face contour",
      "Resistant to coffee, tea, and curry stains",
      "Minimal to zero natural enamel preparation",
      "Laser gum contouring for symmetrical gummy smiles"
    ],
    procedureSteps: [
      "High-res facial photography & digital 3D smile mapping",
      "Try-in temporary mock smile preview",
      "Precision German E-max veneer fabrication",
      "Permanent resin bonding & shine polish"
    ],
    duration: "2 - 3 Visits",
    priceEstimate: "₹6,000 - ₹12,000 per tooth",
    suitableFor: [
      "Gaps between front teeth (diastema)",
      "Chipped, worn-down, or uneven teeth edges",
      "Severe tetracycline or fluorosis stains",
      "High gumline showing too much pink gum when smiling"
    ],
    faqs: [
      {
        question: "How long do porcelain veneers last?",
        answer: "With standard oral hygiene, high-grade E-Max porcelain veneers easily last 15 to 20+ years without staining or losing color."
      }
    ]
  },
  {
    id: "crowns-bridges-dentures",
    title: "CAD/CAM Zirconia Crowns, Bridges & BPS Dentures",
    category: "Restorative",
    shortDesc: "High-strength metal-free crowns and ultra-comfortable flexible dentures for senior citizens.",
    fullDesc: "We provide unbreakable German Multi-layered Zirconia Crowns with 15-year warranty cards, fixed ceramic bridges to replace 1-3 missing teeth, and lightweight BPS unbreakable flexible dentures.",
    iconName: "ShieldCheck",
    highVolumeKeywords: [
      "Zirconia Dental Crown Kamareddy",
      "Ceramic Dental Bridge Price",
      "BPS Dentures Clinic Kamareddy",
      "Flexible False Teeth for Old Age",
      "Tooth Cap with 15 Year Warranty"
    ],
    benefits: [
      "100% metal-free – no black lines at the gum margin",
      "Extreme durability (over 1200 MPa crushing strength)",
      "BPS Dentures fit tightly with superior suction and no soreness",
      "Official warranty card and QR-code authenticity certificate"
    ],
    procedureSteps: [
      "Tooth preparation with rounded margins",
      "Intraoral digital optical scan (3D STL file)",
      "Robotic 5-axis German CAD/CAM milling",
      "Trial and permanent glass-ionomer cementation"
    ],
    duration: "2 Visits (24-48 hours turnaround)",
    priceEstimate: "Crowns: ₹3,500 - ₹9,000 | Complete BPS Denture: ₹25,000 - ₹40,000",
    suitableFor: [
      "Teeth that have undergone Root Canal Treatment",
      "Severely worn down, fractured, or decayed teeth",
      "Elderly patients needing complete upper/lower teeth sets"
    ],
    faqs: [
      {
        question: "What is the difference between Metal Ceramic and Zirconia Crowns?",
        answer: "Zirconia crowns have zero metal, never turn black at the gum border, look 100% like natural translucent teeth, and are 5x stronger than traditional PFM metal crowns."
      }
    ]
  },
  {
    id: "laser-gum-pyorrhea",
    title: "Laser Gum Treatment & Pyorrhea Cure",
    category: "Preventive",
    shortDesc: "Eliminate bleeding gums, bad breath, and loose teeth with painless Biolase laser technology.",
    fullDesc: "Pyorrhea (Periodontitis) is the leading cause of loose teeth in adults. We use targeted dental lasers to vaporize subgingival bacterial colonies, tighten loose gum pockets, and stimulate bone regrowth without painful surgical blade incisions.",
    iconName: "Zap",
    highVolumeKeywords: [
      "Pyorrhea Treatment in Kamareddy",
      "Bleeding Gums Laser Clinic",
      "Loose Teeth Tightening Doctor",
      "Laser Periodontal Flap Surgery",
      "Bad Breath Treatment Kamareddy"
    ],
    benefits: [
      "No surgical blades, cuts, or bleeding",
      "Saves shaky/loose teeth from needing extraction",
      "Eliminates chronic bad breath caused by deep bacteria",
      "Promotes natural reattachment of gum fibers to tooth roots"
    ],
    procedureSteps: [
      "Comprehensive periodontal pocket depth charting",
      "Laser bacterial debridement inside gum pockets",
      "Subgingival ultrasonic root planing",
      "Low-Level Laser Therapy (LLLT) for rapid cell healing"
    ],
    duration: "30 - 45 Minutes per quadrant",
    priceEstimate: "₹2,000 - ₹6,000 depending on stage",
    suitableFor: [
      "Bleeding while brushing or biting into apples",
      "Teeth starting to feel shaky, loose, or elongated",
      "Chronic foul smell in mouth despite brushing",
      "Red, swollen, or tender gums"
    ],
    faqs: [
      {
        question: "Can shaky teeth become firm again?",
        answer: "Yes! If treated before severe grade-3 bone loss, laser decontamination allows the surrounding bone and periodontal ligament to regenerate and stabilize the tooth."
      }
    ]
  }
];

export const DOCTORS_DATA: Doctor[] = [
  {
    id: "dr-akhilesh",
    name: "Dr. Akhilesh",
    qualifications: "BDS, MDS (Dental Specialist & Implant Surgeon)",
    specialization: "Chief Dental Specialist, Kamareddy",
    experienceYears: 10,
    bio: "Lead Dental Specialist & Surgeon in Kamareddy specializing in painless single-sitting root canal treatments, Swiss & German dental implants, laser cosmetic smile designing, and comprehensive oral surgeries.",
    availableDays: "Daily (Monday to Sunday)",
    timing: "9:00 AM – 2:00 PM & 4:30 PM – 9:00 PM",
    image: drAkhileshImg,
    regNumber: "TS-DC-10948",
    phone: "+91 94401 28990",
    email: "sukkaakhilesh77@gmail.com",
    isChiefSpecialist: true
  },
  {
    id: "dr-srinivas-reddy",
    name: "Dr. Srinivas Reddy MDS (Prostho & Implantology)",
    qualifications: "BDS, MDS, FICOI (USA)",
    specialization: "Chief Dental Surgeon & Implantologist",
    experienceYears: 16,
    bio: "Pioneer in immediate dental implants and full mouth rehabilitation in Kamareddy district. Trained in Switzerland & Germany with over 8,000 successful implants placed.",
    availableDays: "Monday to Saturday",
    timing: "9:00 AM – 2:00 PM & 4:30 PM – 8:30 PM",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&auto=format&fit=crop&q=80",
    regNumber: "TS-DC-4421"
  },
  {
    id: "dr-sneha-latha",
    name: "Dr. K. Snehalatha MDS (Endodontics & RCT)",
    qualifications: "BDS, MDS (Micro-Endodontics)",
    specialization: "Microscopic Root Canal & Restorative Specialist",
    experienceYears: 12,
    bio: "Specialized in painless single-visit root canal treatments, rotary endodontics, and aesthetic smile restorations with exceptional clinical gentleness.",
    availableDays: "Daily (Mon - Sat)",
    timing: "9:30 AM – 1:30 PM & 4:00 PM – 8:00 PM",
    image: "https://images.unsplash.com/photo-1594824813593-90d1f4d38c11?w=500&auto=format&fit=crop&q=80",
    regNumber: "TS-DC-6890"
  },
  {
    id: "dr-vikram-shekar",
    name: "Dr. Vikram Shekar MDS (Orthodontics)",
    qualifications: "BDS, MDS (Orthodontics & Dentofacial Orthopedics)",
    specialization: "Clear Aligners & Braces Specialist",
    experienceYears: 14,
    bio: "Certified Diamond Provider for Clear Aligners and Damon self-ligating braces. Expert in correcting crooked teeth, gaps, and severe bite misalignments.",
    availableDays: "Tuesday, Thursday & Sunday",
    timing: "10:00 AM – 6:00 PM",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&auto=format&fit=crop&q=80",
    regNumber: "TS-DC-5120"
  },
  {
    id: "dr-pranavi-rao",
    name: "Dr. P. Pranavi BDS, FAGE (Pedodontics & Laser)",
    qualifications: "BDS, Fellowship in Pediatric Dental Care",
    specialization: "Kids Dentist & Preventive Dental Care",
    experienceYears: 9,
    bio: "Loved by children across Kamareddy for her joyful, gentle approach to toddler tooth health, habit breaking, and painless milk tooth fillings.",
    availableDays: "Monday to Saturday",
    timing: "10:00 AM – 7:30 PM",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=80",
    regNumber: "TS-DC-8219"
  }
];

export const PATIENT_REVIEWS_DATA: PatientReview[] = [
  {
    id: "rev-1",
    name: "Rajeshwar Rao",
    location: "Ashok Nagar, Kamareddy",
    treatment: "Root Canal Treatment + Zirconia Cap",
    rating: 5,
    date: "10 days ago",
    comment: "I was suffering from unbearable tooth pain at 10 PM. Dr. Snehalatha did a painless single sitting RCT. Zero pain throughout. The best dental hospital in Kamareddy town without doubt!",
    verified: true
  },
  {
    id: "rev-2",
    name: "Lavanya Reddy",
    location: "Banswada, Kamareddy Dist",
    treatment: "Clear Aligners (Invisible Braces)",
    rating: 5,
    date: "3 weeks ago",
    comment: "Travelled from Banswada for my front teeth gap. Within 7 months with their invisible aligners, my smile is completely transformed. Very friendly staff and reasonable cost with monthly installment.",
    verified: true
  },
  {
    id: "rev-3",
    name: "Mallesh Goud",
    location: "Yellareddy Mandal",
    treatment: "Full Mouth Dental Implants",
    rating: 5,
    date: "1 month ago",
    comment: "My father lost all his teeth and couldn't chew food. Dr. Srinivas Reddy placed fixed dental implants. Now my father happily eats mutton, apples and nuts. God bless the doctors!",
    verified: true
  },
  {
    id: "rev-4",
    name: "Kavitha Sharma",
    location: "Domakonda, Kamareddy",
    treatment: "Laser Teeth Whitening & Cleaning",
    rating: 5,
    date: "1 month ago",
    comment: "Got laser whitening before my wedding function. All tea and fluorosis yellow stains vanished in just 45 minutes. My teeth are shining bright white in photos.",
    verified: true
  },
  {
    id: "rev-5",
    name: "Mohd. Azharuddin",
    location: "Station Road, Kamareddy",
    treatment: "Wisdom Tooth Surgery",
    rating: 5,
    date: "2 months ago",
    comment: "Had severe swelling and mouth opening issue. The surgeon removed my impacted wisdom tooth in 20 minutes smoothly. Neat German autoclaved instruments and clean hospital.",
    verified: true
  }
];

export const BEFORE_AFTER_CASES_DATA: BeforeAfterCase[] = [
  {
    id: "case-1",
    title: "Diastema (Front Gap) Closure with Invisible Aligners",
    treatmentType: "Clear Aligners / Orthodontics",
    description: "4mm space between upper front central incisors closed seamlessly in 6 months without metallic braces.",
    timeTaken: "6 Months",
    patientAge: "23 Years (Banswada)",
    highlights: ["100% Wire-free", "No tooth cutting", "Retained natural enamel"],
    beforeImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&auto=format&fit=crop&q=80",
    afterImage: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "case-2",
    title: "Severe Yellow Fluorosis Stain Correction",
    treatmentType: "Laser Whitening + E-max Ceramic Veneers",
    description: "Deep brown water-fluorosis bands on smile zone restored to natural pearl-white aesthetic.",
    timeTaken: "2 Sittings",
    patientAge: "28 Years (Kamareddy)",
    highlights: ["Permanent color stability", "Stain-resistant porcelain", "Zero gum irritation"],
    beforeImage: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&auto=format&fit=crop&q=80",
    afterImage: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "case-3",
    title: "Immediate Fixed Dental Implants (Missing Molar Replacement)",
    treatmentType: "Swiss Titanium Implants + Zirconia Crown",
    description: "Extracted fractured infected molar and placed immediate titanium implant with same-month fixed chewing tooth.",
    timeTaken: "4 Weeks",
    patientAge: "45 Years (Yellareddy)",
    highlights: ["Keyhole incision", "Full chewing power", "Lifelong bone preservation"],
    beforeImage: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&auto=format&fit=crop&q=80",
    afterImage: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&auto=format&fit=crop&q=80"
  }
];

export const TIME_SLOTS = [
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "12:00 PM - 01:00 PM",
  "02:00 PM - 03:00 PM",
  "04:00 PM - 05:00 PM",
  "05:00 PM - 06:00 PM",
  "06:00 PM - 07:00 PM",
  "07:00 PM - 08:30 PM"
];

export const SYMPTOM_CHECKER_ITEMS = [
  {
    id: "toothache",
    symptom: "Severe Throbbing Toothache (especially night time)",
    likelyTreatment: "Painless Root Canal Treatment (RCT)",
    serviceId: "root-canal-treatment",
    urgency: "Urgent (Within 24 Hours)"
  },
  {
    id: "missing-tooth",
    symptom: "One or Multiple Missing Teeth / Loose Denture",
    likelyTreatment: "Permanent Dental Implants / Fixed Zirconia Bridge",
    serviceId: "dental-implants",
    urgency: "Moderate"
  },
  {
    id: "crooked-gaps",
    symptom: "Crooked, Irregular Teeth or Wide Gaps",
    likelyTreatment: "Invisible Clear Aligners / Ceramic Braces",
    serviceId: "invisible-aligners-braces",
    urgency: "Elective Consultation"
  },
  {
    id: "yellow-stains",
    symptom: "Yellow Stains, Tobacco Marks & Bleeding Gums",
    likelyTreatment: "Ultrasonic Scaling & Laser Teeth Whitening",
    serviceId: "teeth-whitening-cleaning",
    urgency: "Routine Care"
  },
  {
    id: "wisdom-jaw-pain",
    symptom: "Back Jaw Pain, Swelling & Difficulty Opening Mouth",
    likelyTreatment: "Wisdom Tooth Surgical Extraction",
    serviceId: "wisdom-tooth-surgery",
    urgency: "High Priority"
  },
  {
    id: "kids-decay",
    symptom: "Child / Toddler Tooth Cavities & Black Dots",
    likelyTreatment: "Pediatric Gentle Fillings & Fluoride Shield",
    serviceId: "pediatric-kids-dentistry",
    urgency: "Moderate"
  }
];
