export interface Testimonio {
  id: number
  name: string
  location: string
  rating: number
  text: string
  avatar: string
}

export const testimonios: Testimonio[] = [
  {
    id: 1,
    name: 'Valentina G.',
    location: 'Buenos Aires',
    rating: 5,
    text: 'El Labial Velvet Nude se convirtió en mi must-have. Dura todo el día sin retoques y el color es perfecto para el día a día.',
    avatar: 'https://i.pravatar.cc/80?img=47',
  },
  {
    id: 2,
    name: 'Sofía M.',
    location: 'Rosario',
    rating: 5,
    text: 'La base Serum es lo más natural que usé en mi vida. Parece que tenés la piel perfecta sin maquillaje. Me encanta.',
    avatar: 'https://i.pravatar.cc/80?img=32',
  },
  {
    id: 3,
    name: 'Camila R.',
    location: 'Córdoba',
    rating: 5,
    text: 'El sérum Vitamina C lo uso hace tres meses y mi piel nunca se vio tan bien. Vale cada peso, es un antes y un después.',
    avatar: 'https://i.pravatar.cc/80?img=56',
  },
  {
    id: 4,
    name: 'Julieta P.',
    location: 'Mendoza',
    rating: 5,
    text: 'La paleta Nude Rose es tan versátil. Los pigmentos son increíbles y la mezcla de colores es facilísima. La amo.',
    avatar: 'https://i.pravatar.cc/80?img=44',
  },
]
