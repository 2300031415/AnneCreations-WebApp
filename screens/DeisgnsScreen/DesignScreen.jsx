import React from 'react';
import { useRoute } from '@react-navigation/native';
import PropTypes from 'prop-types';

import CategoryHeader from '../../components/Categoryproducts/CategoryHeader';
import CategoryProductList from '../../components/Categoryproducts/CategoryProductList';
import { useCategoryStore } from '../../store/categoryStore';
const DesignScreen = () => {
  const route = useRoute();
  const {products}=useCategoryStore()
  const { category_id, category_name } = route.params;

  return (
    <>
      <CategoryHeader categoryName={category_name} productscount={products.totalProducts} id={category_id} />
      <CategoryProductList categoryId={category_id} />
    </>
  );
};

DesignScreen.propTypes = {
  route: PropTypes.object,
};

export default DesignScreen;
