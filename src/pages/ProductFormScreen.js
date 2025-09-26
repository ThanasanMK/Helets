import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import ProductForm from '../components/ProductForm';

export default function ProductFormScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <ProductForm onSuccess={() => navigation.goBack()} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#121212', 
    padding: 15,
  },
  container: {
    backgroundColor: '#1e1e1e', 
    borderRadius: 12,
    padding: 20,
    shadowColor: '#ff3d00', 
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.7,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#ff3d00', 
  },
});
