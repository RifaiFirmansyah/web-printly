export type OrderStatus = 'pending' | 'processing' | 'printing' | 'completed' | 'delivered' | 'cancelled';

export type AdminFile = {
  id: string
  name: string
  size: string
  pages: number
  type: string
}

export type AdminOrder = {
  id: string
  customer: {
    name: string
    email: string
    avatar: string
  }
  files: AdminFile[]
  options: {
    printType: 'B&W' | 'Color'
    paperSize: string
    copies: number
    doubleSided: boolean
    finishing: string[]
  }
  delivery: {
    method: 'Delivery' | 'Pickup'
    address?: string
    estimatedTime: string
  }
  status: OrderStatus
  total: number
  createdAt: string
}

export const adminOrders: AdminOrder[] = [
  {
    id: 'PR-8492',
    customer: {
      name: 'Alex Morgan',
      email: 'alex.morgan@university.edu',
      avatar:
        'https://api.dicebear.com/7.x/notionists/svg?seed=Alex&backgroundColor=transparent',
    },
    files: [
      {
        id: 'f1',
        name: 'Project_Proposal_Final.pdf',
        size: '2.4 MB',
        pages: 18,
        type: 'PDF',
      },
      {
        id: 'f2',
        name: 'Appendix_Charts.pdf',
        size: '1.1 MB',
        pages: 6,
        type: 'PDF',
      },
    ],
    options: {
      printType: 'Color',
      paperSize: 'A4',
      copies: 2,
      doubleSided: true,
      finishing: ['Spiral Binding'],
    },
    delivery: {
      method: 'Delivery',
      address: 'Engineering Building, Room 402',
      estimatedTime: 'Today, 3:00 PM',
    },
    status: 'printing',
    total: 14.5,
    createdAt: 'Today, 10:30 AM',
  },
  {
    id: 'PR-8491',
    customer: {
      name: 'Priya Sharma',
      email: 'priya.s@gmail.com',
      avatar:
        'https://api.dicebear.com/7.x/notionists/svg?seed=Priya&backgroundColor=transparent',
    },
    files: [
      {
        id: 'f3',
        name: 'Marketing_Assets.zip',
        size: '12.4 MB',
        pages: 32,
        type: 'ZIP',
      },
    ],
    options: {
      printType: 'Color',
      paperSize: 'Letter',
      copies: 1,
      doubleSided: false,
      finishing: ['Lamination'],
    },
    delivery: {
      method: 'Pickup',
      estimatedTime: 'Yesterday, 4:00 PM',
    },
    status: 'completed',
    total: 32.0,
    createdAt: 'Yesterday, 2:15 PM',
  },
  {
    id: 'PR-8490',
    customer: {
      name: 'Marcus Lee',
      email: 'marcus.lee@workmail.com',
      avatar:
        'https://api.dicebear.com/7.x/notionists/svg?seed=Marcus&backgroundColor=transparent',
    },
    files: [
      {
        id: 'f4',
        name: 'Quarterly_Report.pdf',
        size: '4.8 MB',
        pages: 42,
        type: 'PDF',
      },
    ],
    options: {
      printType: 'B&W',
      paperSize: 'A4',
      copies: 5,
      doubleSided: true,
      finishing: ['Stapling'],
    },
    delivery: {
      method: 'Delivery',
      address: '88 Office Park Dr, Suite 12',
      estimatedTime: 'Today, 5:30 PM',
    },
    status: 'processing',
    total: 28.75,
    createdAt: 'Today, 9:12 AM',
  },
  {
    id: 'PR-8489',
    customer: {
      name: 'Sofia Reyes',
      email: 'sofia.r@university.edu',
      avatar:
        'https://api.dicebear.com/7.x/notionists/svg?seed=Sofia&backgroundColor=transparent',
    },
    files: [
      {
        id: 'f5',
        name: 'Thesis_Chapter_3.docx',
        size: '0.9 MB',
        pages: 24,
        type: 'DOCX',
      },
    ],
    options: {
      printType: 'B&W',
      paperSize: 'A4',
      copies: 1,
      doubleSided: true,
      finishing: [],
    },
    delivery: {
      method: 'Pickup',
      estimatedTime: 'Today, 1:00 PM',
    },
    status: 'pending',
    total: 3.2,
    createdAt: 'Today, 11:45 AM',
  },
  {
    id: 'PR-8488',
    customer: {
      name: 'Daniel Kim',
      email: 'daniel.kim@gmail.com',
      avatar:
        'https://api.dicebear.com/7.x/notionists/svg?seed=Daniel&backgroundColor=transparent',
    },
    files: [
      {
        id: 'f6',
        name: 'Event_Flyers.pdf',
        size: '3.2 MB',
        pages: 1,
        type: 'PDF',
      },
    ],
    options: {
      printType: 'Color',
      paperSize: 'Letter',
      copies: 150,
      doubleSided: false,
      finishing: [],
    },
    delivery: {
      method: 'Pickup',
      estimatedTime: '2 days ago',
    },
    status: 'delivered',
    total: 75.0,
    createdAt: '2 days ago',
  },
  {
    id: 'PR-8487',
    customer: {
      name: 'Emma Chen',
      email: 'emma.chen@university.edu',
      avatar:
        'https://api.dicebear.com/7.x/notionists/svg?seed=Emma&backgroundColor=transparent',
    },
    files: [
      {
        id: 'f7',
        name: 'Study_Notes_Bio.pdf',
        size: '1.8 MB',
        pages: 14,
        type: 'PDF',
      },
      {
        id: 'f8',
        name: 'Study_Notes_Chem.pdf',
        size: '2.1 MB',
        pages: 16,
        type: 'PDF',
      },
    ],
    options: {
      printType: 'B&W',
      paperSize: 'A4',
      copies: 1,
      doubleSided: true,
      finishing: ['Stapling'],
    },
    delivery: {
      method: 'Delivery',
      address: 'Dorm B, Apt 203',
      estimatedTime: '3 days ago',
    },
    status: 'delivered',
    total: 4.5,
    createdAt: '3 days ago',
  },
  {
    id: 'PR-8486',
    customer: {
      name: 'James Wilson',
      email: 'j.wilson@workmail.com',
      avatar:
        'https://api.dicebear.com/7.x/notionists/svg?seed=James&backgroundColor=transparent',
    },
    files: [
      {
        id: 'f9',
        name: 'Contract_Draft_v4.pdf',
        size: '0.6 MB',
        pages: 8,
        type: 'PDF',
      },
    ],
    options: {
      printType: 'B&W',
      paperSize: 'Legal',
      copies: 3,
      doubleSided: false,
      finishing: ['Stapling'],
    },
    delivery: {
      method: 'Delivery',
      address: '14 Main St, Floor 3',
      estimatedTime: '4 days ago',
    },
    status: 'cancelled',
    total: 6.0,
    createdAt: '4 days ago',
  },
]

export const statusConfig: Record<
  OrderStatus,
  { label: string; classes: string; dot: string }
> = {
  pending: {
    label: 'Pending',
    classes: 'bg-slate-50 text-slate-600 border-slate-200',
    dot: 'bg-slate-400',
  },
  processing: {
    label: 'Processing',
    classes: 'bg-amber-50 text-amber-700 border-amber-200',
    dot: 'bg-amber-500',
  },
  printing: {
    label: 'Printing',
    classes: 'bg-blue-50 text-blue-700 border-blue-200',
    dot: 'bg-blue-500',
  },
  completed: {
    label: 'Completed',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500',
  },
  delivered: {
    label: 'Delivered',
    classes: 'bg-brand-50 text-brand-700 border-brand-200',
    dot: 'bg-brand-500',
  },
  cancelled: {
    label: 'Cancelled',
    classes: 'bg-rose-50 text-rose-700 border-rose-200',
    dot: 'bg-rose-500',
  },
}