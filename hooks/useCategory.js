import { useEffect } from 'react';
import { useCategoryStore } from '../store/categoryStore'; 

const useCategories = () => {
  const { fetchCategories, categories, isCategoriesLoading, error } = useCategoryStore();

  useEffect(() => {
    fetchCategories();
  }, []); // ✅ include fetchCategories in dependency array

 
  return {
    categories,
    isLoading: isCategoriesLoading,
    error,
  };
};

export default useCategories;
