export interface Major {
  name: string;
  subjectGroups: string[];
  scores: {
    [year: number]: number;
  };
}

export interface University {
  id: string;
  name: string;
  shortName: string;
  img: string;
  city: string;
  type: string;
  isTop: boolean;

  majors: Major[];

  tuition: string;
  description: string;

  logo?: string;
}

export const UNIVERSITIES: University[] = [
  {
    id: '1',
    name: 'Đại học Bách Khoa - ĐHQG TP.HCM',
    shortName: 'HCMUT',
    img: 'https://cdn-media.sforum.vn/storage/app/media/ctv_seo3/hoc-phi-hcmus-2.jpg',
    city: 'Hồ Chí Minh',
    type: 'Công lập',
    isTop: true,

    majors: [
      {
        name: 'Khoa học máy tính',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 28.5,
          2023: 28.2,
          2022: 27.9
        }
      },
      {
        name: 'Kỹ thuật phần mềm',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 28.0,
          2023: 27.7,
          2022: 27.3
        }
      },
      {
        name: 'Hệ thống thông tin',
        subjectGroups: ['A00', 'A01', 'D01'],
        scores: {
          2024: 27.2,
          2023: 26.8,
          2022: 26.5
        }
      },
      {
        name: 'Kỹ thuật máy tính',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 27.5,
          2023: 27.1,
          2022: 26.8
        }
      },
      {
        name: 'Trí tuệ nhân tạo',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 28.2,
          2023: 27.9,
          2022: 27.5
        }
      },
      {
        name: 'Kỹ thuật điện - điện tử',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 26.5,
          2023: 26.2,
          2022: 25.8
        }
      },
      {
        name: 'Kỹ thuật cơ khí',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 25.5,
          2023: 25.2,
          2022: 24.8
        }
      },
      {
        name: 'Kỹ thuật cơ điện tử',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 26.8,
          2023: 26.4,
          2022: 26.0
        }
      },
      {
        name: 'Kỹ thuật hóa học',
        subjectGroups: ['A00', 'B00'],
        scores: {
          2024: 25.8,
          2023: 25.5,
          2022: 25.0
        }
      },
      {
        name: 'Kỹ thuật xây dựng',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 24.5,
          2023: 24.2,
          2022: 23.8
        }
      }
    ],

    tuition: '30tr/kỳ',
    description: 'Top đầu kỹ thuật Việt Nam'
  },
  {
    id: '2',
    name: 'Đại học Bách Khoa - ĐHQG TP.HCM',
    shortName: 'HCMUT',
    img: 'https://cdn-media.sforum.vn/storage/app/media/ctv_seo3/hoc-phi-hcmus-2.jpg',
    city: 'Hồ Chí Minh',
    type: 'Công lập',
    isTop: true,

    majors: [
      {
        name: 'Khoa học máy tính',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 28.5,
          2023: 28.2,
          2022: 27.9
        }
      },
      {
        name: 'Kỹ thuật phần mềm',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 28.0,
          2023: 27.7,
          2022: 27.3
        }
      },
      {
        name: 'Hệ thống thông tin',
        subjectGroups: ['A00', 'A01', 'D01'],
        scores: {
          2024: 27.2,
          2023: 26.8,
          2022: 26.5
        }
      },
      {
        name: 'Kỹ thuật máy tính',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 27.5,
          2023: 27.1,
          2022: 26.8
        }
      },
      {
        name: 'Trí tuệ nhân tạo',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 28.2,
          2023: 27.9,
          2022: 27.5
        }
      },
      {
        name: 'Kỹ thuật điện - điện tử',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 26.5,
          2023: 26.2,
          2022: 25.8
        }
      },
      {
        name: 'Kỹ thuật cơ khí',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 25.5,
          2023: 25.2,
          2022: 24.8
        }
      },
      {
        name: 'Kỹ thuật cơ điện tử',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 26.8,
          2023: 26.4,
          2022: 26.0
        }
      },
      {
        name: 'Kỹ thuật hóa học',
        subjectGroups: ['A00', 'B00'],
        scores: {
          2024: 25.8,
          2023: 25.5,
          2022: 25.0
        }
      },
      {
        name: 'Kỹ thuật xây dựng',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 24.5,
          2023: 24.2,
          2022: 23.8
        }
      }
    ],

    tuition: '30tr/kỳ',
    description: 'Top đầu kỹ thuật Việt Nam'
  },
  {
    id: '3',
    name: 'Đại học Bách Khoa - ĐHQG TP.HCM',
    shortName: 'HCMUT',
    img: 'https://cdn-media.sforum.vn/storage/app/media/ctv_seo3/hoc-phi-hcmus-2.jpg',
    city: 'Hồ Chí Minh',
    type: 'Công lập',
    isTop: true,

    majors: [
      {
        name: 'Khoa học máy tính',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 28.5,
          2023: 28.2,
          2022: 27.9
        }
      },
      {
        name: 'Kỹ thuật phần mềm',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 28.0,
          2023: 27.7,
          2022: 27.3
        }
      },
      {
        name: 'Hệ thống thông tin',
        subjectGroups: ['A00', 'A01', 'D01'],
        scores: {
          2024: 27.2,
          2023: 26.8,
          2022: 26.5
        }
      },
      {
        name: 'Kỹ thuật máy tính',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 27.5,
          2023: 27.1,
          2022: 26.8
        }
      },
      {
        name: 'Trí tuệ nhân tạo',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 28.2,
          2023: 27.9,
          2022: 27.5
        }
      },
      {
        name: 'Kỹ thuật điện - điện tử',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 26.5,
          2023: 26.2,
          2022: 25.8
        }
      },
      {
        name: 'Kỹ thuật cơ khí',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 25.5,
          2023: 25.2,
          2022: 24.8
        }
      },
      {
        name: 'Kỹ thuật cơ điện tử',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 26.8,
          2023: 26.4,
          2022: 26.0
        }
      },
      {
        name: 'Kỹ thuật hóa học',
        subjectGroups: ['A00', 'B00'],
        scores: {
          2024: 25.8,
          2023: 25.5,
          2022: 25.0
        }
      },
      {
        name: 'Kỹ thuật xây dựng',
        subjectGroups: ['A00', 'A01'],
        scores: {
          2024: 24.5,
          2023: 24.2,
          2022: 23.8
        }
      }
    ],

    tuition: '30tr/kỳ',
    description: 'Top đầu kỹ thuật Việt Nam'
  }
];

export const CHAT_HISTORY = [
  {
    id: '3',
    text: 'Chào bạn! Tôi có thể giúp gì cho bạn trong việc chọn trường đại học?',
    sender: 'ai',
    timestamp: '10:00 AM',
  },
];

export const MOCK_USER = {
  name: 'Nguyễn Văn A',
  score: 28.0,
  targetMajors: ['Khoa học Máy tính', 'Kỹ thuật Phần mềm'],
  isAuthenticated: false,
  turnsLeft: 3,
};

// ─────────────────────────────────────────────────────
// News / Tin tức
// ─────────────────────────────────────────────────────
export interface NewsItem {
  id: string;
  category: string;
  categoryColor: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  imageUrl: string;
}

export const NEWS_DATA: NewsItem[] = [
  {
    id: '1',
    category: 'Học bổng',
    categoryColor: '#059669',
    title: 'TOP 10 học bổng toàn phần cho sinh viên Việt Nam 2026',
    summary: 'Danh sách học bổng quốc tế và trong nước từ Vingroup, Odon Vallet, ADB và nhiều tổ chức uy tín.',
    date: '10 Th04, 2026',
    readTime: '6 phút',
    imageUrl: 'https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?w=400&q=80',
  },
  {
    id: '2',
    category: 'AI & Giáo dục',
    categoryColor: '#7C3AED',
    title: 'AI thay đổi cách tư vấn tuyển sinh như thế nào?',
    summary: 'Hàng loạt trường top đang ứng dụng AI để cá nhân hóa hành trình tư vấn cho thí sinh.',
    date: '08 Th04, 2026',
    readTime: '3 phút',
    imageUrl: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&q=80',
  },
  {
    id: '3',
    category: 'Xét tuyển',
    categoryColor: '#D97706',
    title: 'Lịch thi ĐGNL và ĐGTD 2026 – Tất cả những gì bạn cần biết',
    summary: 'ĐHQG Hà Nội vừa cập nhật lịch thi chính thức cùng địa điểm thi trên toàn quốc.',
    date: '05 Th04, 2026',
    readTime: '4 phút',
    imageUrl: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=400&q=80',
  },
  {
    id: '4',
    category: 'Trường top',
    categoryColor: '#0284C7',
    title: 'BXH ĐH Việt Nam 2026: Bách Khoa HN vào Top 3 ĐNA',
    summary: 'Đại học Bách Khoa Hà Nội lần đầu lọt vào top 3 ĐH kỹ thuật tốt nhất Đông Nam Á theo QS Asia 2026.',
    date: '02 Th04, 2026',
    readTime: '3 phút',
    imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&q=80',
  },
];
