import React from 'react';
import { TouchableOpacity } from 'react-native';
import ProductCard from './ProductCard';

export default function ProductList({ product, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <ProductCard product={product} />
    </TouchableOpacity>
  );
}
