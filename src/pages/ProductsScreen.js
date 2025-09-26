import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { supabase } from '../config/Supabase';
import ProductList from '../components/ProductList';

export default function ProductsScreen({ navigation }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const { data, error } = await supabase.from('products').select('*');
    if (!error) setProducts(data);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>สินค้า</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <ProductList 
            product={item} 
            onPress={() => navigation.navigate('ProductDetail', { product: item })}
          />
        )}
      />

      <TouchableOpacity 
        style={styles.addButton} 
        onPress={() => navigation.navigate('ProductForm')}
      >
        <Text style={styles.addButtonText}>+ เพิ่มสินค้า</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#121212', // พื้นหลังดำเข้ม
    paddingHorizontal: 15,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#f5f5f5', // ตัวอักษรขาว
    marginVertical: 20,
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#1f1f1f', // ปุ่มดำเข้ม
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#ff3d00', // ขอบแดงแมนๆ
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ff3d00',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.7,
    shadowRadius: 10,
    elevation: 10,
  },
  addButtonText: {
    color: '#ff3d00', // ตัวอักษรแดงเด่น
    fontSize: 18,
    fontWeight: '700',
  },
});
