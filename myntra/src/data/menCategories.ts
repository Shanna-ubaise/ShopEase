// src/data/menCategories.ts
export const menCategories = [
  {
    name: 'Westernwear',
    slug: 'westernwear',
    image: '/images/western.jpg',
    subCategories: [
      { name: 'Shirts', slug: 'shirts', image: '/images/shirts.jpg' },
      { name: 'Jeans', slug: 'jeans', image: '/images/jeans.jfif' },
      { name: 'T-Shirts', slug: 't-shirts', image: '/images/tshirt.jfif' }
    ]
  },
  {
    name: 'Ethnic Wear',
    slug: 'ethnic-wear',
    image: '/images/ethnic.jpeg',
    subCategories: [
      { name: 'Kurta', slug: 'kurta', image: '/images/kurtha.jfif' },
      { name: 'Saree', slug: 'saree', image: '/images/saree.jfif' },
      { name: 'Lehenga', slug: 'lehenga', image: '/images/lehanga.jfif' }
    ]
  },
  {
    name: "WFH Casual Wear",
    slug: 'wfh-casual-wear',
    image: '/images/casual.jpeg',
    subCategories: []
  },
  {
    name: 'Sportswear',
    slug: 'sportswear',
    image: '/images/sports.jpg',
    subCategories: []
  },
  {
    name: "Men's Activewear",
    slug: 'mens-activewear',
    image: '/images/mens_active.jpeg',
    subCategories: []
  }
];
