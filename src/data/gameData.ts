export interface CropRect {
  src: string;
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  alt: string;
}

export interface RatioVisualBar {
  leftLabel: string;
  leftValue: number;
  leftColor: string;
  rightLabel: string;
  rightValue: number;
  rightColor: string;
  summaryText: string;
}

export interface StageData {
  id: number;
  mapLabel: string;
  title: string;
  question: string;
  options: string[];
  correctIndex: number; // 0-based index
  cutsceneHeading: string;
  cutsceneSummary: string;
  explanationLines: string[];
  questionImage: CropRect;
  cutsceneImage: CropRect;
  ratioVisual: RatioVisualBar;
  embeddedVideoCandidates: string[];
}

export const STATIC_ARTWORKS = {
  title: {
    src: '/assets/aistudio/1_302f988b.webp',
    sx: 658,
    sy: 0,
    sw: 708,
    sh: 820,
    alt: 'นักเรียนชายและนักเรียนหญิงโบกมือทักทายในสวนกล้วยเล็บมือนาง',
  } satisfies CropRect,
  rules: {
    src: '/assets/aistudio/2_fb0582e0.webp',
    sx: 887,
    sy: 167,
    sw: 406,
    sh: 486,
    alt: 'นักเรียนสองคนเก็บกล้วยเล็บมือนางใส่ตะกร้าในสวน',
  } satisfies CropRect,
  map: {
    src: '/assets/aistudio/3_564fe0cb.webp',
    sx: 57,
    sy: 237,
    sw: 325,
    sh: 406,
    alt: 'ตัวละครนักเรียนคู่หู Banana Honey Adventure',
  } satisfies CropRect,
  certificate: {
    src: '/assets/aistudio/16_ba5546d9.webp',
    sx: 963,
    sy: 232,
    sw: 330,
    sh: 293,
    alt: 'นักเรียนคู่หูพร้อมโหลน้ำผึ้งและสวนกล้วยเล็บมือนาง',
  } satisfies CropRect,
};

export const GAME_RULES = [
  'ผ่าน 6 ด่านเพื่อผลิตสินค้า OTOP ชุมพร',
  'ตอบคำถามอัตราส่วนให้ถูกต้อง',
  'สะสมด่านละ 10 คะแนน รวม 60 คะแนน',
  'เมื่อผ่านครบ ได้รับใบประกาศนียบัตรผู้พิชิต',
];

export const STAGES: StageData[] = [
  {
    id: 1,
    mapLabel: 'สวนกล้วย',
    title: 'ด่าน 1  ภารกิจอัตราส่วนสวนกล้วยมหัศจรรย์',
    question:
      'นักเรียนเก็บกล้วยเล็บมือนางได้ 120 ผล แบ่งเป็นกล้วยขนาดใหญ่ 72 ผล และกล้วยขนาดเล็ก 48 ผล อัตราส่วนของกล้วยขนาดใหญ่ต่อกล้วยขนาดเล็ก เขียนได้ตรงกับข้อใด',
    options: ['1) 2:3', '2) 3:2', '3) 3:5', '4) 5:3'],
    correctIndex: 1,
    cutsceneHeading: 'ฉากคั่นที่ 1',
    cutsceneSummary: 'เด็กนักเรียน 2 คน เดินสำรวจต้นกล้วย และตัดกล้วยเล็บมือนางมา',
    explanationLines: [
      'อัตราส่วนกล้วยขนาดใหญ่ต่อกล้วยขนาดเล็ก = 72 : 48',
      'หารทั้งสองจำนวนด้วย ห.ร.ม. คือ 24',
      '72 ÷ 24 : 48 ÷ 24 = 3 : 2',
      'อัตราส่วนอย่างต่ำคือ 3 : 2 จึงตอบ ข้อ 2. 3 : 2',
    ],
    questionImage: {
      src: '/assets/aistudio/4_bc7b4c2c.webp',
      sx: 56,
      sy: 127,
      sw: 461,
      sh: 586,
      alt: 'นักเรียนสำรวจและตัดกล้วยเล็บมือนางในสวน',
    },
    cutsceneImage: {
      src: '/assets/aistudio/5_d06bf1f9.webp',
      sx: 57,
      sy: 127,
      sw: 685,
      sh: 510,
      alt: 'ฉากคั่นที่ 1 นักเรียนช่วยกันถือเครือกล้วยเล็บมือนาง',
    },
    ratioVisual: {
      leftLabel: 'กล้วยขนาดใหญ่ (72 ผล)',
      leftValue: 3,
      leftColor: '#E59A1B',
      rightLabel: 'กล้วยขนาดเล็ก (48 ผล)',
      rightValue: 2,
      rightColor: '#2F855A',
      summaryText: '72 : 48 = 3 : 2 (หารด้วย 24)',
    },
    embeddedVideoCandidates: [
      '/videos/stage1.mp4',
      '/videos/ด่าน 1 ภารกิจคัดขนาดกล้วย.mp4',
    ],
  },
  {
    id: 2,
    mapLabel: 'คัดแยกกล้วย',
    title: 'ด่าน 2  ภารกิจอัตราส่วนคัดแยกกล้วย',
    question:
      'นักเรียนคัดแยกกล้วยในอัตราส่วนกล้วยที่สุกผ่านเกณฑ์ต่อกล้วยที่สุกไม่ผ่านเกณฑ์ เป็น 5 : 2 ถ้ามีทั้งหมด 210 ผล โรงงานมีกล้วยที่สุกผ่านเกณฑ์กี่ผล',
    options: ['1) 120 ผล', '2) 140 ผล', '3) 150 ผล', '4) 180 ผล'],
    correctIndex: 2,
    cutsceneHeading: 'ฉากคั่นที่ 2',
    cutsceneSummary:
      'เด็กนักเรียน 2 คน แยกกล้วยเล็บมือนางบนที่นั่งทำอาหารครัวไทย แยกระหว่างกองกล้วยสุกและกองกล้วยดิบ',
    explanationLines: [
      'ส่วนทั้งหมด 5 + 2 = 7 ส่วน',
      'กล้วย 1 ส่วน = 210 ÷ 7 = 30 ผล',
      'กล้วยสุกผ่านเกณฑ์ 5 ส่วน = 5 × 30 = 150 ผล',
      'จึงตอบ ข้อ 3. 150 ผล',
    ],
    questionImage: {
      src: '/assets/aistudio/6_bdc959ed.webp',
      sx: 57,
      sy: 127,
      sw: 460,
      sh: 586,
      alt: 'นักเรียนคัดแยกกล้วยสุกสีเหลืองและกล้วยดิบสีเขียวใส่ตะกร้า',
    },
    cutsceneImage: {
      src: '/assets/aistudio/7_188760f7.webp',
      sx: 57,
      sy: 127,
      sw: 685,
      sh: 510,
      alt: 'ฉากคั่นที่ 2 นักเรียนคัดแยกกล้วยบนโต๊ะไม้ในครัวไทย',
    },
    ratioVisual: {
      leftLabel: 'สุกผ่านเกณฑ์ 5 ส่วน (150 ผล)',
      leftValue: 5,
      leftColor: '#F5B52E',
      rightLabel: 'ไม่ผ่านเกณฑ์ 2 ส่วน (60 ผล)',
      rightValue: 2,
      rightColor: '#488B49',
      summaryText: 'ทั้งหมด 7 ส่วน = 210 ผล (ส่วนละ 30 ผล)',
    },
    embeddedVideoCandidates: [
      '/videos/stage2.mp4',
      '/videos/ด่าน 2 ภารกิจคัดกล้วยสุก.mp4',
    ],
  },
  {
    id: 3,
    mapLabel: 'ปรุงน้ำผึ้ง',
    title: 'ด่าน 3  ภารกิจอัตราส่วนการปรุงน้ำผึ้ง',
    question:
      'นักเรียนผสมน้ำผึ้งต่อน้ำในอัตราส่วน 10 : 5 หากต้องการเตรียมน้ำผึ้งผสมน้ำทั้งหมด 150 มิลลิลิตร ต้องใช้น้ำผึ้งและน้ำ อย่างละกี่มิลลิลิตร',
    options: [
      '1) 90 และ 60 มล.',
      '2) 100 และ 50 มล.',
      '3) 110 และ 40 มล.',
      '4) 120 และ 30 มล.',
    ],
    correctIndex: 1,
    cutsceneHeading: 'ฉากคั่นที่ 3',
    cutsceneSummary: 'เด็กนักเรียน 2 คน ผสมน้ำผึ้งกับน้ำเข้าด้วยกันในโถแก้ว คนจนเป็นเนื้อเดียวกัน',
    explanationLines: [
      'น้ำผึ้ง : น้ำ = 10 : 5 รวม 10 + 5 = 15 ส่วน',
      '150 ÷ 15 = 10 จึงคูณอัตราส่วนด้วย 10',
      '10 × 10 : 5 × 10 = 100 : 50',
      'ใช้น้ำผึ้ง 100 มล. และน้ำ 50 มล. จึงตอบ ข้อ 2.',
    ],
    questionImage: {
      src: '/assets/aistudio/8_2e37a971.webp',
      sx: 57,
      sy: 127,
      sw: 460,
      sh: 586,
      alt: 'นักเรียนผสมน้ำผึ้งและน้ำลงในโถแก้ว',
    },
    cutsceneImage: {
      src: '/assets/aistudio/9_1eeca90a.webp',
      sx: 56,
      sy: 127,
      sw: 686,
      sh: 510,
      alt: 'ฉากคั่นที่ 3 ตวงน้ำผึ้งผสมน้ำในถ้วยตวงและชามแก้ว',
    },
    ratioVisual: {
      leftLabel: 'น้ำผึ้ง 10 ส่วน (100 มล.)',
      leftValue: 10,
      leftColor: '#E89B1E',
      rightLabel: 'น้ำ 5 ส่วน (50 มล.)',
      rightValue: 5,
      rightColor: '#3B9ED8',
      summaryText: 'รวม 15 ส่วน = 150 มล. (ส่วนละ 10 มล.)',
    },
    embeddedVideoCandidates: [
      '/videos/stage3.mp4',
      '/videos/ด่าน 3 ภารกิจตวงน้ำผึ้งผสมน้ำ.mp4',
    ],
  },
  {
    id: 4,
    mapLabel: 'ทาน้ำผึ้ง',
    title: 'ด่าน 4  ภารกิจอัตราส่วนการผลิตกล้วยเล็บมือนางอบน้ำผึ้ง',
    question:
      'นักเรียนใช้กล้วย 1 กิโลกรัม ต่อน้ำปรุงน้ำผึ้ง 150 มิลลิลิตร หากต้องการผลิตกล้วยเล็บมือนางอบน้ำผึ้งโดยใช้กล้วยเล็บมือนาง 2 กิโลกรัม ต้องใช้น้ำปรุงน้ำผึ้งกี่มิลลิลิตร จึงจะทำให้กล้วยเล็บมือนางอบน้ำผึ้งเหมาะสม',
    options: ['1) 200 มล.', '2) 250 มล.', '3) 300 มล.', '4) 350 มล.'],
    correctIndex: 2,
    cutsceneHeading: 'ฉากคั่นที่ 4',
    cutsceneSummary: 'เด็กนักเรียน 2 คน ทาน้ำผึ้งลงบนกล้วยจนครบ แล้วจัดกล้วยลงถาดพร้อมอบ',
    explanationLines: [
      'กล้วย (กก.) : น้ำปรุงน้ำผึ้ง (มล.) = 1 : 150',
      'เพิ่มกล้วยจาก 1 เป็น 2 กก. คือคูณด้วย 2',
      '1 × 2 : 150 × 2 = 2 : 300',
      'ต้องใช้น้ำปรุงน้ำผึ้ง 300 มล. จึงตอบ ข้อ 3.',
    ],
    questionImage: {
      src: '/assets/aistudio/10_63f34aa1.webp',
      sx: 57,
      sy: 127,
      sw: 460,
      sh: 586,
      alt: 'นักเรียนใช้แปรงทาน้ำผึ้งลงบนกล้วยเล็บมือนางบนถาดไม้ไผ่',
    },
    cutsceneImage: {
      src: '/assets/aistudio/11_fdf516ea.webp',
      sx: 56,
      sy: 127,
      sw: 687,
      sh: 511,
      alt: 'ฉากคั่นที่ 4 จุ่มแปรงทาน้ำผึ้งเตรียมทาลงบนกล้วย',
    },
    ratioVisual: {
      leftLabel: 'ชุดที่ 1: กล้วย 1 กก. (150 มล.)',
      leftValue: 1,
      leftColor: '#E59A1B',
      rightLabel: 'ชุดที่ 2: กล้วย 1 กก. (+150 มล.)',
      rightValue: 1,
      rightColor: '#D97706',
      summaryText: '1 : 150 → คูณ 2 → 2 กก. : 300 มล.',
    },
    embeddedVideoCandidates: [
      '/videos/stage4.mp4',
      '/videos/ด่าน 4 ภารกิจทาน้ำผึ้งบนกล้วย.mp4',
    ],
  },
  {
    id: 5,
    mapLabel: 'อบกล้วย',
    title: 'ด่าน 5  ภารกิจอัตราส่วนการอบกล้วยเล็บมือนาง',
    question:
      'นักเรียนอบกล้วยเล็บมือนางอบน้ำผึ้ง กำหนดแผนการอบ 2 ช่วง ดังนี้ ช่วงแรก ใช้อุณหภูมิ 60 องศาเซลเซียส เป็นเวลา 4 ชั่วโมง ช่วงที่สอง ใช้อุณหภูมิ 70 องศาเซลเซียส เป็นเวลา 6 ชั่วโมง จงหาอัตราส่วนของเวลาการอบช่วงแรกต่อเวลาการอบช่วงที่สองในรูปอย่างต่ำ',
    options: ['1) 1:2', '2) 2:3', '3) 2:5', '4) 3:5'],
    correctIndex: 1,
    cutsceneHeading: 'ฉากคั่นที่ 5',
    cutsceneSummary:
      'เด็กนักเรียน 2 คน อบกล้วยเล็บมือนางในเตาอบ มีทั้งการวัดองศาเซลเซียสและการตั้งเวลาอบ',
    explanationLines: [
      'เวลาอบช่วงแรก : ช่วงที่สอง = 4 : 6',
      'ห.ร.ม. ของ 4 และ 6 คือ 2',
      '4 ÷ 2 : 6 ÷ 2 = 2 : 3',
      'อัตราส่วนอย่างต่ำคือ 2 : 3 จึงตอบ ข้อ 2.',
    ],
    questionImage: {
      src: '/assets/aistudio/12_4968c5bf.webp',
      sx: 56,
      sy: 127,
      sw: 461,
      sh: 586,
      alt: 'นักเรียนวัดอุณหภูมิและตรวจสอบกล้วยอบน้ำผึ้งในถาด',
    },
    cutsceneImage: {
      src: '/assets/aistudio/13_67a59acd.webp',
      sx: 56,
      sy: 127,
      sw: 686,
      sh: 511,
      alt: 'ฉากคั่นที่ 5 นักเรียนนำถาดกล้วยเข้าเตาอบ',
    },
    ratioVisual: {
      leftLabel: 'ช่วงแรก 4 ชม. (60°C)',
      leftValue: 2,
      leftColor: '#F59E0B',
      rightLabel: 'ช่วงที่สอง 6 ชม. (70°C)',
      rightValue: 3,
      rightColor: '#B45309',
      summaryText: '4 : 6 = 2 : 3 (หารด้วย 2)',
    },
    embeddedVideoCandidates: [
      '/videos/stage5.mp4',
      '/videos/ด่าน 5 ภารกิจนำกล้วยเข้าเตาอบ.mp4',
    ],
  },
  {
    id: 6,
    mapLabel: 'บรรจุภัณฑ์',
    title: 'ด่าน 6  ภารกิจอัตราส่วนผู้จัดการผลิตกล้วยเล็บมือนางอบน้ำผึ้ง',
    question:
      'นักเรียนผลิตกล้วยเล็บมือนางอบน้ำผึ้งได้ 800 ผล โดยกำหนดให้กล้วย 20 ผล บรรจุลงกล่องได้ 1 กล่อง และใน 1 แพ็คมีทั้งหมด 5 กล่อง นักเรียนสามารถจัดใส่กล่องได้กี่กล่อง และจัดใส่เป็นแพ็คได้กี่แพ็ค',
    options: [
      '1) 40 กล่อง 8 แพ็ค',
      '2) 50 กล่อง 8 แพ็ค',
      '3) 40 กล่อง 7 แพ็ค',
      '4) 50 กล่อง 7 แพ็ค',
    ],
    correctIndex: 0,
    cutsceneHeading: 'ฉากจบ',
    cutsceneSummary:
      'เด็กนักเรียน 2 คน บรรจุกล้วยเล็บมือนางอบน้ำผึ้งลงกล่องเรียบร้อย ติดหน้ากล่อง "สินค้า OTOP Chumphon" พร้อมจำหน่าย',
    explanationLines: [
      'จำนวนกล่อง 800 ÷ 20 = 40 กล่อง',
      'จำนวนแพ็ค 40 ÷ 5 = 8 แพ็ค',
      'ตรวจคำตอบ: 8 × 5 = 40 กล่อง และ 40 × 20 = 800 ผล ครบพอดี',
      'จึงตอบ ข้อ 1. 40 กล่อง 8 แพ็ค',
    ],
    questionImage: {
      src: '/assets/aistudio/14_9fd39dd5.webp',
      sx: 24,
      sy: 140,
      sw: 473,
      sh: 561,
      alt: 'นักเรียนถือกล้วยอบน้ำผึ้งและบรรจุลงกล่องสินค้า OTOP ชุมพร',
    },
    cutsceneImage: {
      src: '/assets/aistudio/15_92f628ba.webp',
      sx: 56,
      sy: 127,
      sw: 686,
      sh: 510,
      alt: 'ฉากจบ นักเรียนบรรจุกล้วยอบน้ำผึ้งลงกล่องพร้อมจำหน่าย',
    },
    ratioVisual: {
      leftLabel: '40 กล่อง (กล่องละ 20 ผล)',
      leftValue: 5,
      leftColor: '#C27824',
      rightLabel: '8 แพ็ค (แพ็คละ 5 กล่อง)',
      rightValue: 1,
      rightColor: '#2F855A',
      summaryText: '800 ผล → 40 กล่อง → 8 แพ็ค',
    },
    embeddedVideoCandidates: [
      '/videos/stage6.mp4',
      '/videos/Untitled design.mp4',
    ],
  },
];
