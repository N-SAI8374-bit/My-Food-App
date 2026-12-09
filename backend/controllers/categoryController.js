import { categories, foodItems } from '../data/foodData.js';

/**
 * Return all food categories with live item counts.
 */
export function getCategories(req, res) {
  try {
    const categoriesWithRealCount = categories.map((cat) => {
      if (cat.id === 'all') {
        return { ...cat, count: foodItems.length };
      }
      const count = foodItems.filter((item) => item.category === cat.id).length;
      return { ...cat, count };
    });

    return res.json({
      success: true,
      data: categoriesWithRealCount,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch categories',
    });
  }
}
