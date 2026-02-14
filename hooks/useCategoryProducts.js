import { useCallback } from 'react';
import { useCategoryStore } from '../store/categoryStore';

const useCategoryProducts = () => {
  const {
    products,
    isProductsLoading,
    error,
    fetchCategoryProducts,
  } = useCategoryStore();

  // Public-facing method for components
  const fetchProducts = useCallback(
    (categoryId, page = 1, sort = 'price_asc') => {
      fetchCategoryProducts(categoryId, page, sort);
    },
    [fetchCategoryProducts]
  );

  return {
    products: products.data,
    pagination: products.pagination,
    isLoading: isProductsLoading,
    error,
    fetchProducts,
  };
};

export default useCategoryProducts;
