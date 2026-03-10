export interface Producto {
  id: number
  name: string
  category: string
  price: number
  description: string
  image: string
  badge: string | null
}

export const productos: Producto[] = [
  {
    id: 1,
    name: 'Labial Velvet Nude',
    category: 'Labiales',
    price: 8900,
    description: 'Acabado aterciopelado de larga duración',
    image: 'https://images.unsplash.com/photo-1586495777744-4e6232bf4e38?w=600&q=80',
    badge: 'Más vendido',
  },
  {
    id: 2,
    name: 'Base Serum Skin Tint',
    category: 'Bases',
    price: 14500,
    description: 'Cobertura ligera efecto segunda piel',
    image: 'https://images.unsplash.com/photo-1631214500004-de3f16f61085?w=600&q=80',
    badge: 'Nuevo',
  },
  {
    id: 3,
    name: 'Blush Rosado Coral',
    category: 'Coloretes',
    price: 7200,
    description: 'Pigmento buildable para mejillas naturales',
    image: 'https://images.unsplash.com/photo-1567721913486-6585f069b332?w=600&q=80',
    badge: null,
  },
  {
    id: 4,
    name: 'Corrector Iluminador',
    category: 'Correctores',
    price: 9800,
    description: 'Cubre, ilumina y desdibuja ojeras',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80',
    badge: null,
  },
  {
    id: 5,
    name: 'Sérum Glow Vitamina C',
    category: 'Skincare',
    price: 18900,
    description: 'Iluminador, antioxidante e hidratante',
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80',
    badge: 'Favorito',
  },
  {
    id: 6,
    name: 'Paleta Ojos Nude Rose',
    category: 'Ojos',
    price: 12400,
    description: '12 sombras en tonos tierra y rosa',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&q=80',
    badge: null,
  },
]
