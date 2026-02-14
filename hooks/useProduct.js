import { useEffect } from 'react';
import { useProductStore } from '../store/Product';

const useProducts = () => {
  const { fetchProducts, products, error,loading} = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    error,
    loading
  };
};

export default useProducts;
