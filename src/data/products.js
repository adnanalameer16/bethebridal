const CATEGORIES = [
  { id: 'necklaces', name: 'Necklaces', folder: 'necklaces' },
  { id: 'earrings', name: 'Earrings', folder: 'earrings' },
  { id: 'rings', name: 'Rings', folder: 'rings' },
  { id: 'watches', name: 'Watches', folder: 'watches' },
  { id: 'bangles', name: 'Bangles', folder: 'bangles' }
];

const ITEMS_PER_CATEGORY = 10;

const CATEGORY_PRICES = {
  'Earrings': 200,
  'Necklaces': 500,
  'Bangles': 600,
  'Watches': 650,
  'Rings': 300
};

function generateProduct(category, folder, index) {
  const imageName = folder === 'watches' ? 'watch' : folder.slice(0, -1);
  return {
    id: `${folder}-${index}`,
    category: category,
    title: `Gold ${category} Design ${index}`,
    price: CATEGORY_PRICES[category] || 500,
    image: `/images/${folder}/${imageName}${index}.jpeg`,
    description: `Exquisite handcrafted gold ${category.toLowerCase()} featuring premium materials and timeless design.`,
    inStock: true
  };
}

function generateAllProducts() {
  const products = [];
  
  CATEGORIES.forEach(({ name, folder }) => {
    for (let i = 1; i <= ITEMS_PER_CATEGORY; i++) {
      products.push(generateProduct(name, folder, i));
    }
  });
  
  return products;
}

export const products = generateAllProducts();
export const categories = CATEGORIES.map(cat => cat.name);

export const getProductsByCategory = (category) => {
  if (category === 'All') return products;
  return products.filter(product => product.category === category);
};
