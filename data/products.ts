
import { Product } from '../types';

export const productsData: Product[] = [
  {
    "id": "1",
    "name": "Air Jordan 1 Retro High 'Lost and Found'",
    "brand": "Jordan",
    "price": 450,
    "originalPrice": 180,
    "image": "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=1000",
    "gallery": [
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=1000"
    ],
    "description": "The Air Jordan 1 'Lost & Found' brings back the iconic Chicago colorway with a vintage aesthetic, mimicking the look of an original 1985 pair found in a dusty stockroom.",
    "releaseDate": "2022-11-19",
    "category": "High-top",
    "sizes": ["8", "9", "10", "11", "12"],
    "stock": 5,
    "trending": true,
    "history": [
      {"date": "2023-01", "price": 400},
      {"date": "2023-04", "price": 420},
      {"date": "2023-08", "price": 440},
      {"date": "2024-01", "price": 450}
    ]
  },
  {
    "id": "2",
    "name": "Yeezy Boost 350 V2 'Carbon Beluga'",
    "brand": "Adidas",
    "price": 280,
    "originalPrice": 230,
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=1000",
    "gallery": [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?auto=format&fit=crop&q=80&w=1000"
    ],
    "description": "Continuing the legacy of the 350 V2, the 'Carbon Beluga' updates the classic pattern with deeper earth tones while keeping the signature orange stripe.",
    "releaseDate": "2023-05-31",
    "category": "Lifestyle",
    "sizes": ["7", "8.5", "9", "10.5"],
    "stock": 12,
    "trending": false,
    "history": [
      {"date": "2023-06", "price": 310},
      {"date": "2023-09", "price": 290},
      {"date": "2024-01", "price": 280}
    ]
  },
  {
    "id": "3",
    "name": "Nike x Off-White Dunk Low 'Lot 01'",
    "brand": "Nike",
    "price": 1200,
    "originalPrice": 180,
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=1000",
    "gallery": [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1605405748313-a416a1b84491?auto=format&fit=crop&q=80&w=1000"
    ],
    "description": "Part of the legendary 'The 50' collection, Lot 01 features a premium leather upper with Virgil Abloh's signature deconstructed details.",
    "releaseDate": "2021-08-09",
    "category": "Low-top",
    "sizes": ["9", "10", "11"],
    "stock": 2,
    "trending": true,
    "history": [
      {"date": "2022-01", "price": 850},
      {"date": "2022-06", "price": 950},
      {"date": "2023-01", "price": 1100},
      {"date": "2024-01", "price": 1200}
    ]
  },
  {
    "id": "4",
    "name": "New Balance 990v6 'Baklava'",
    "brand": "New Balance",
    "price": 350,
    "originalPrice": 220,
    "image": "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=1000",
    "gallery": [
      "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=1000"
    ],
    "description": "Action Bronson's first collaboration with New Balance brings a wild, multi-layered color palette to the high-performance 990v6 silhouette.",
    "releaseDate": "2023-03-17",
    "category": "Running",
    "sizes": ["8", "9", "10", "11", "12"],
    "stock": 7,
    "trending": true,
    "history": [
      {"date": "2023-04", "price": 450},
      {"date": "2023-08", "price": 380},
      {"date": "2024-01", "price": 350}
    ]
  }
];
