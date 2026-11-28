export interface NoticeItem {
  id: string;
  title: string;
  date: string;
  category: "Admission" | "Academic" | "Holiday" | "Event";
  summary: string;
  isPlaceholder?: boolean;
}

export interface FacilityItem {
  title: string;
  description: string;
  icon: "BookOpen" | "Monitor" | "FlaskConical" | "Trophy" | "Bus" | "ShieldCheck";
}

export interface StaffMember {
  name: string;
  role: string;
  qualification: string;
  subject?: string;
}

export interface HolidayItem {
  occasion: string;
  date: string;
  day: string;
}

export const schoolData = {
  name: "Gyan Deep Public School",
  shortName: "GDPS Ghallour",
  tagline: "Nurturing Knowledge, Character & Excellence in the Heart of Kangra",
  established: "2008", // [UPDATE NEEDED] Verify exact establishment year
  board: "HPBOSE", // [UPDATE NEEDED] Confirm exact board affiliation
  recognitionNo: "HP-DEE/45709/918134",

  contact: {
    addressLine1: "Ghallour, Tehsil Jwalamukhi",
    addressLine2: "Distt. Kangra, Himachal Pradesh - 176066",
    phone: "+91-9805961954",
    phoneRaw: "+919805961954",
    whatsappUrl: "https://wa.me/919805961954",
    email: "deepgyan876@gmail.com",
    gmailComposeUrl:
      "https://mail.google.com/mail/?view=cm&fs=1&to=deepgyan876@gmail.com",
    mapLat: 31.836325,
    mapLng: 76.28014,
    mapsUrl: "https://goo.gl/maps/6oxV2CDCZvjP5Kxe6?g_st=aw",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13558.335265397991!2d76.28014!3d31.836325000000002!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x6d61ef9cf0756b8e!2sGyan%20Deep%20Public%20School!5e0!3m2!1sen!2sin!4v1583414215162!5m2!1sen!2sin",
  },

  images: {
    about: "/images/school/About.jpg",
    sliders: [
      {
        src: "/images/school/Slider_1.jpg",
        alt: "Gyan Deep Public School Campus & Students",
        caption: "Empowering Young Minds in Ghallour, Kangra",
      },
      {
        src: "/images/school/Slider_2.jpg",
        alt: "Students Engaged in School Activities",
        caption: "Holistic Learning Beyond the Classroom",
      },
      {
        src: "/images/school/Slider_3.jpg",
        alt: "School Assembly & Cultural Programs",
        caption: "Building Discipline, Confidence & Values",
      },
      {
        src: "/images/school/Slider_4.jpg",
        alt: "Gyan Deep Public School Campus View",
        caption: "Safe, Peaceful & Inspiring Environment",
      },
      {
        src: "/images/school/Slider_5.jpg",
        alt: "Academic & Co-curricular Excellence",
        caption: "Dedicated Faculty & Personalized Attention",
      },
    ],
  },

  stats: [
    { label: "Classes Offered", value: "Nursery – 8th" },
    { label: "Student-Teacher Ratio", value: "25:1" }, // [UPDATE NEEDED]
    { label: "Campus Environment", value: "Green & Safe" },
    { label: "Location", value: "Ghallour, Kangra" },
  ],

  welcome: {
    heading: "Welcome to Gyan Deep Public School",
    paragraphs: [
      "Situated in the serene surroundings of Ghallour, Tehsil Jwalamukhi, District Kangra (Himachal Pradesh), Gyan Deep Public School is dedicated to providing quality, value-based education to students from the region.",
      "Our goal is to nurture curious minds, build strong academic foundations, and instill moral values, discipline, and confidence so every child can thrive in an ever-changing world.",
    ],
    salientFeatures: [
      "Experienced, caring, and dedicated teaching faculty",
      "Focus on strong fundamentals in English, Mathematics, Science & Hindi",
      "Safe, disciplined, and student-friendly campus in Ghallour",
      "Balanced emphasis on academics, sports, and cultural activities",
      "Regular parent-teacher interaction and personal progress tracking",
      "Affordable fee structure serving families across Jwalamukhi & Kangra",
    ],
  },

  mission: {
    title: "Our Mission",
    text: "To provide accessible, high-quality education in a supportive and disciplined environment that empowers students in rural and semi-urban Himachal Pradesh with knowledge, critical thinking, ethical values, and life skills.",
  },

  vision: {
    title: "Our Vision",
    text: "To be a center of educational excellence in Kangra district—shaping responsible, compassionate, and confident citizens who contribute positively to their families, community, and nation.",
  },

  directorDesk: {
    name: "Manishu Kumari",
    designation: "Managing Director (MD) • Graduate, JBT (Since 2016)",
    message: [
      "Dear Parents and Students,",
      "Education is the strongest foundation we can give to the next generation. At Gyan Deep Public School, Ghallour, we believe every child carries unique potential waiting to be discovered and guided with care.",
      "Our dedicated teachers work tirelessly not only to help students excel in board and school examinations, but also to cultivate honesty, respect, curiosity, and resilience. We deeply value the trust parents place in us and look forward to partnering with you in shaping a bright future for your children.",
    ],
  },

  notices: [
    {
      id: "1",
      title: "Admissions Open for Upcoming Academic Session",
      date: "Updated for 2026–27",
      category: "Admission",
      summary:
        "Registration and admission enquiries are open for Nursery to Class VIII. Visit the school office or submit an online enquiry.",
      isPlaceholder: true,
    },
    {
      id: "2",
      title: "Parent-Teacher Meeting (PTM) Schedule",
      date: "Monthly",
      category: "Academic",
      summary:
        "Parents are requested to check the school diary or contact the office for the upcoming PTM date and timings.",
      isPlaceholder: true,
    },
    {
      id: "3",
      title: "Annual Sports & Cultural Week",
      date: "Upcoming",
      category: "Event",
      summary:
        "Details and house-wise participation schedules will be shared with students in morning assembly.",
      isPlaceholder: true,
    },
  ] as NoticeItem[],

  facilities: [
    {
      title: "Spacious Classrooms",
      description:
        "Well-ventilated, bright classrooms designed for comfortable and focused learning.",
      icon: "BookOpen",
    },
    {
      title: "Computer Education",
      description:
        "Practical computer lab sessions to build essential digital literacy from early grades.",
      icon: "Monitor",
    },
    {
      title: "Science & Activity Learning",
      description:
        "Hands-on demonstrations and laboratory learning to spark scientific curiosity.",
      icon: "FlaskConical",
    },
    {
      title: "Sports & Playground",
      description:
        "Open playground for outdoor games, morning PT, athletics, and annual sports events.",
      icon: "Trophy",
    },
    {
      title: "School Transport",
      description:
        "Safe transport connectivity covering nearby villages around Ghallour and Jwalamukhi.",
      icon: "Bus",
    },
    {
      title: "Safe & Caring Campus",
      description:
        "Clean drinking water, first-aid support, and attentive supervision throughout school hours.",
      icon: "ShieldCheck",
    },
  ] as FacilityItem[],

  timings: {
    regular: {
      label: "School Timings (All Seasons)",
      hours: "9:00 AM – 3:00 PM",
      assembly: "9:00 AM – 9:20 AM",
    },
    officeHours: "9:00 AM – 3:00 PM (Mon – Sat)",
    visitingHours: [
      { title: "Managing Director (MD) / Principal", time: "10:00 AM – 12:30 PM (Mon – Sat)" },
      { title: "School Office & Admissions", time: "9:00 AM – 3:00 PM (Mon – Sat)" },
      { title: "Meeting Teachers", time: "During PTM or after school hours with prior permission" },
    ],
  },

  holidays: [
    { occasion: "Winter Vacation", date: "January", day: "Full Month" },
    { occasion: "Republic Day", date: "26 January", day: "Observed" },
    { occasion: "Himachal Day", date: "15 April", day: "Observed" },
    { occasion: "Summer Vacation", date: "June", day: "Full Month" },
    { occasion: "Monsoon Break", date: "July – August", day: "One Month" },
    { occasion: "Independence Day", date: "15 August", day: "Observed" },
    { occasion: "Gandhi Jayanti", date: "2 October", day: "Observed" },
    { occasion: "Diwali Holiday", date: "Starts 2 days before Diwali", day: "Ends 2 days after Diwali" },
  ] as HolidayItem[],

  staff: [
    {
      name: "Manishu Kumari",
      role: "Managing Director (MD) & JBT Teacher",
      qualification: "Graduate, Basic Teachers' Training (JBT)",
      subject: "Primary Wing (All Subjects)",
    },
    {
      name: "Ashu Sharma",
      role: "Head Mistress & TGT (Non-Medical)",
      qualification: "Graduate, B.Ed.",
      subject: "Mathematics (Upper Primary)",
    },
    {
      name: "Sapna Kumari",
      role: "TGT (Arts)",
      qualification: "Post Graduate, B.Ed.",
      subject: "Mathematics (Upper Primary)",
    },
    {
      name: "Sonika",
      role: "TGT (Arts)",
      qualification: "Graduate, B.Ed.",
      subject: "English (Upper Primary)",
    },
    {
      name: "Surekha Sharma",
      role: "JBT Teacher",
      qualification: "Post Graduate, Basic Teachers' Training (JBT)",
      subject: "Primary & Upper Primary",
    },
    {
      name: "Kusam Lata",
      role: "Pre-Primary Teacher",
      qualification: "Secondary, Teacher Training",
      subject: "Pre-Primary Wing",
    },
  ] as StaffMember[],

  admissions: {
    session: "2026–27",
    classes: "Nursery, LKG, UKG & Classes I to VIII",
    documentsRequired: [
      "Birth Certificate (photocopy)",
      "2 Passport-size photographs of the student",
      "Aadhaar Card copy of student & parents",
      "Previous class Report Card / Marksheet",
      "Transfer Certificate (TC) / School Leaving Certificate (for Class II & above)",
    ],
    steps: [
      "Submit the online Admission Enquiry form below or visit the school office in Ghallour.",
      "Collect the prospectus and admission form from the school office during working hours.",
      "Submit the completed form along with the required documents.",
      "Complete interaction / baseline assessment (as applicable) and fee submission.",
    ],
  },

  navigation: [
    { label: "Home", href: "/" },
    {
      label: "About Us",
      href: "/about",
      children: [
        { label: "About School", href: "/about" },
        { label: "MD's Desk", href: "/about#director" },
        { label: "Mission & Vision", href: "/about#mission-vision" },
        { label: "Facilities", href: "/about#facilities" },
        { label: "Faculty & Staff", href: "/about#staff" },
      ],
    },
    {
      label: "Academics",
      href: "/academics",
      children: [
        { label: "School Timings", href: "/academics#timings" },
        { label: "Visiting Hours", href: "/academics#visiting" },
        { label: "Holiday List", href: "/academics#holidays" },
        { label: "Recognition & Disclosure", href: "/academics#affiliation" },
        { label: "Notice Board", href: "/academics#notices" },
      ],
    },
    { label: "Admissions", href: "/admissions" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
};
