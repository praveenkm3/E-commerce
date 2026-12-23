const searchableCategories = [
  {
    path: "/shirts",
    label: "shirts",
    terms: ["shirt", "shirts", "clothes", "clothing", "apparel", "mens shirts", "mens-shirts"],
  },
  {
    path: "/sports",
    label: "sports",
    terms: ["sport", "sports", "fitness", "exercise", "sports accessories", "sports equipment", "sports-accessories"],
  },
  {
    path: "/mobiles",
    label: "mobiles",
    terms: ["mobile", "mobiles", "phone", "phones", "smartphone", "smartphones", "cell phones"],
  },
  {
    path: "/laptops",
    label: "laptops",
    terms: ["laptop", "laptops", "computer", "computers", "notebook", "notebooks"],
  },
  {
    path: "/accessories",
    label: "accessories",
    terms: ["accessory", "accessories", "gadget", "gadgets", "mobile accessories", "mobile-accessories", "tech accessories"],
  },
];

export function getCategoryPath(query) {
  const normalizedQuery = query.trim().toLowerCase().replace(/\s+/g, " ");
  return searchableCategories.find(({ terms }) => terms.includes(normalizedQuery))?.path;
}

export function getCategoryLabel(path) {
  return searchableCategories.find((category) => category.path === path)?.label;
}
