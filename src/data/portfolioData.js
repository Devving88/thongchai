export const personalInfo = {
  name: 'Thongchai Radomyos',
  titles: ['FRONTEND DEVELOPER', 'UI/UX DESIGNER', 'IT SUPPORT', 'DATA SCIENCE STUDENT'],
  bio: 'นักศึกษาชั้นปีที่ 3 สาขาเทคโนโลยีสารสนเทศ (Data Science) มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ (KMUTNB) มีความมุ่งมั่นในการพัฒนาเว็บแอปพลิเคชัน Frontend, ออกแบบ UI/UX และการแก้ปัญหาด้าน IT Support พร้อมเปิดรับโอกาสฝึกงานเพื่อนำทักษะมาสร้างสรรค์งานจริง',
  aboutText: 'มุ่งมั่นสร้างสรรค์เว็บแอปพลิเคชันที่ตอบโจทย์ผู้ใช้งานด้วยดีไซน์ที่ทันสมัยและประสิทธิภาพสูง มีพื้นฐานตั้งแต่การซ่อมบำรุงคอมพิวเตอร์ การเขียนโปรแกรม ไปจนถึงการจัดการข้อมูลและการประยุกต์ใช้ AI',
  details: {
    'First Name': 'Thongchai',
    'Last Name': 'Radomyos',
    'Age': '22 Years',
    'Nationality': 'Thai',
    'Freelance': 'หาสถานที่ฝึกงาน',
    'Address': 'Prachinburi, Thailand',
    'Phone': '092-267-5371',
    'Email': 's6706021611171@email.kmutnb.ac.th',
    'Languages': 'Thai, English',
    'Education': 'KMUTNB - IT Data Science',
  },
  socialLinks: {
    github: 'https://github.com/Devving88',
    facebook: 'https://www.facebook.com/non.dew.9',
    email: 'mailto:s6706021611171@email.kmutnb.ac.th',
  },
  cvUrl: '/certificate-cybersecurity.pdf',
  certificateUrl: '/certificate-cybersecurity.pdf',
};

export const stats = [
  {
    value: '10+',
    label: 'Completed Projects',
  },
  {
    value: '1',
    label: 'Cybersecurity Certificate (NCSA)',
  },
  {
    value: '3+',
    label: 'Years Tech Background',
  },
  {
    value: '100%',
    label: 'Ready for Internship',
  },
];

export const skills = [
  { name: 'React & Next.js', percentage: 90 },
  { name: 'Tailwind CSS', percentage: 95 },
  { name: 'JavaScript / TypeScript', percentage: 85 },
  { name: 'HTML5 & CSS3', percentage: 90 },
  { name: 'Node.js & Express', percentage: 75 },
  { name: 'Python & Machine Learning', percentage: 80 },
  { name: 'PHP & MySQL', percentage: 80 },
  { name: 'UI/UX & Figma', percentage: 85 },
  { name: 'IT Support & Hardware', percentage: 90 },
  { name: 'Git & GitHub', percentage: 88 },
];

export const resume = {
  experience: [
    {
      year: '2565 - 2566 (2022 - 2023)',
      title: 'ช่างคอมพิวเตอร์ (IT Support & Hardware Trainee)',
      place: 'หจก. อาร์แอนด์พี คอมพ์ซิสเต็ม (R&P Comp System)',
      description: 'ฝึกงานตรวจเช็ค ซ่อมบำรุง ติดตั้งระบบปฏิบัติการและซอฟต์แวร์ รวมถึงดูแลระบบเครือข่ายและฮาร์ดแวร์คอมพิวเตอร์',
    },
  ],
  education: [
    {
      year: '2567 - ปัจจุบัน (2024 - Present)',
      title: 'ระดับปริญญาตรี - เทคโนโลยีสารสนเทศ (IT Data Science)',
      place: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ (KMUTNB)',
      description: 'ศึกษาการพัฒนาซอฟต์แวร์, การวิเคราะห์ข้อมูล (Data Science), Machine Learning, และระบบฐานข้อมูลขั้นสูง',
    },
    {
      year: '2563 - 2566 (2020 - 2023)',
      title: 'ระดับ ปวช.3 - แผนกคอมพิวเตอร์ธุรกิจ',
      place: 'วิทยาลัยเทคนิคปราจีนบุรี',
      description: 'ศึกษาพื้นฐานระบบคอมพิวเตอร์ธุรกิจ การเขียนโปรแกรมเบื้องต้น งานระบบฐานข้อมูล และเครือข่ายสารสนเทศ',
    },
    {
      year: '2554 - 2563 (2011 - 2020)',
      title: 'ระดับมัธยมศึกษาตอนต้น (ม.3)',
      place: 'โรงเรียนเทวรักษ์',
      description: 'สำเร็จการศึกษาภาคบังคับ สั่งสมความสนใจและความสามารถด้านคอมพิวเตอร์และเทคโนโลยีสารสนเทศ',
    },
  ],
};

// Alias for compatibility if imported as esume
export const esume = resume;

export const projects = [
  {
    id: '1',
    title: 'Bottle Detection & Classification',
    category: 'AI & Machine Learning',
    description: 'ระบบตรวจจับและจำแนกขวดอัจฉริยะด้วยโมเดล Machine Learning / YOLO และเว็บแอปพลิเคชันสำหรับทดสอบภาพ',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80',
    techStack: ['Python', 'Streamlit', 'YOLO / OpenCV', 'Machine Learning'],
    client: 'Academic Data Science Project',
    liveUrl: 'https://bottle-detection-ef.streamlit.app/',
    githubUrl: 'https://github.com/Devving88',
  },
  {
    id: '2',
    title: 'Gym & Fitness Management System',
    category: 'Web Application',
    description: 'ระบบบริหารจัดการฟิตเนสและสมาชิกแบบครบวงจร มีระบบล็อกอิน คอร์สออกกำลังกาย และฐานข้อมูลจัดการสมาชิก',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    techStack: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS', 'Render'],
    client: 'Coursework / Fullstack Project',
    liveUrl: '',
    githubUrl: 'https://github.com/Devving88',
  },
  {
    id: '3',
    title: 'Love Vault - Interactive Anniversary Web',
    category: 'Frontend & UI',
    description: 'เว็บแอปพลิเคชันอินเทอร์แอคทีฟ Love Vault ตกแต่งด้วย Floating Particles และ Floating Music Player Widget พร้อมระบบ Song Selector Dropdown เมนูเลือกเพลง และเชื่อมต่อเพลงผ่าน YouTube API รองรับ Responsive ทุกหน้าจอ',
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80',
    techStack: ['HTML5', 'CSS3 Animations', 'JavaScript (ES6+)', 'YouTube API', 'Vercel'],
    client: 'Personal Project',
    liveUrl: 'https://love-vault-iota.vercel.app/',
    githubUrl: 'https://github.com/Devving88',
  },
  {
    id: '4',
    title: 'Space Shooter 2D Arcade Game',
    category: 'Game Development',
    description: 'เกมยิงยานอวกาศ 2D แบบคลาสสิก พัฒนาด้วย Python และ Pygame มีระบบ Multi-Stage Progression (3 ด่าน), ระบบยิงกระสุนต่อเนื่องอัตโนมัติ (Auto-Fire), ปรับความสมดุลความเร็ว HP ศัตรู และหน้าจอ Game Over / Restart',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    techStack: ['Python', 'Pygame', 'OOP', 'Game Physics'],
    client: 'Personal Project',
    liveUrl: 'https://github.com/Devving88/pygame-shooter-game',
    githubUrl: 'https://github.com/Devving88/pygame-shooter-game',
  },
  {
    id: '5',
    title: 'Modern Tunis Personal Portfolio',
    category: 'React App',
    description: 'เว็บพอร์ตโฟลิโอส่วนตัวสไตล์ Dark Theme ถอดแบบจาก Tunis Template พร้อมระบบ Dynamic Color Switcher และ Bidirectional Scroll Reveal',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Lucide Icons'],
    client: 'Personal Portfolio',
    liveUrl: 'https://thongchai-theta.vercel.app',
    githubUrl: 'https://github.com/Devving88/thongchai',
  },
];
