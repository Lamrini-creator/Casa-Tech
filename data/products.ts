import { Product, Category } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: 'Ultrabook Pro X1',
    price: 14999,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=400&auto=format&fit=crop',
    category: Category.Laptops,
    description: 'Puissance et finesse réunies dans un châssis en aluminium brossé. Idéal pour les professionnels nomades.'
  },
  {
    id: 2,
    name: 'GamerBook Fury 9',
    price: 25999,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=400&auto=format&fit=crop',
    category: Category.Laptops,
    description: 'Dominez le champ de bataille avec ce monstre de puissance doté des derniers composants graphiques.'
  },
  {
    id: 3,
    name: 'Clavier Mécanique RGB',
    price: 899,
    image: 'https://images.unsplash.com/photo-1601445638532-3c6f6c3aa1d6?q=80&w=400&auto=format&fit=crop',
    category: Category.Accessories,
    description: 'Frappe précise et rétroéclairage personnalisable pour une expérience de jeu immersive.'
  },
  {
    id: 4,
    name: 'Souris Gamer Optique 16K DPI',
    price: 649,
    image: 'https://images.unsplash.com/photo-1629429408209-1f912961dbd8?q=80&w=400&auto=format&fit=crop',
    category: Category.Accessories,
    description: 'Précision chirurgicale et design ergonomique pour des performances de haut niveau.'
  },
  {
    id: 5,
    name: 'Processeur Core i9-13900K',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1627823525523-54b36a1c1d3a?q=80&w=400&auto=format&fit=crop',
    category: Category.Components,
    description: 'Le cœur de votre future machine de rêve. Des performances brutes pour le gaming et la création.'
  },
  {
    id: 6,
    name: 'Carte Graphique RTX 4080',
    price: 14000,
    image: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?q=80&w=400&auto=format&fit=crop',
    category: Category.Components,
    description: 'Plongez dans des mondes ultra-réalistes avec la puissance du Ray Tracing et du DLSS 3.'
  },
  {
    id: 7,
    name: 'Casque Pro-Audio Wireless',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?q=80&w=400&auto=format&fit=crop',
    category: Category.Accessories,
    description: 'Son surround 7.1, sans fil, pour une immersion totale dans vos jeux et films.'
  },
  {
    id: 8,
    name: 'Ecran 27" 4K IPS 144Hz',
    price: 7999,
    image: 'https://images.unsplash.com/photo-1593344484962-796b16d4a4ea?q=80&w=400&auto=format&fit=crop',
    category: Category.Accessories,
    description: 'Des couleurs éclatantes et une fluidité parfaite pour les créateurs et les joueurs exigeants.'
  },
  {
    id: 9,
    name: 'Workstation Z-Book',
    price: 32000,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400&auto=format&fit=crop',
    category: Category.Laptops,
    description: 'La station de travail mobile ultime pour la modélisation 3D, le montage vidéo et le calcul intensif.'
  },
  {
    id: 10,
    name: 'SSD NVMe 2To Gen4',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1631091532588-43143c79ac33?q=80&w=400&auto=format&fit=crop',
    category: Category.Components,
    description: 'Vitesses de lecture/écriture fulgurantes pour des chargements quasi-instantanés.'
  },
  {
    id: 11,
    name: 'Webcam 4K Pro',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1609184521489-43c7b20a3221?q=80&w=400&auto=format&fit=crop',
    category: Category.Accessories,
    description: 'Qualité d\'image professionnelle pour vos streams et visioconférences.'
  },
  {
    id: 12,
    name: 'Kit RAM 32Go DDR5 6000MHz',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1543599538-a6c4f6cc5c05?q=80&w=400&auto=format&fit=crop',
    category: Category.Components,
    description: 'Mémoire ultra-rapide pour un multitâche fluide et des performances optimisées.'
  }
];