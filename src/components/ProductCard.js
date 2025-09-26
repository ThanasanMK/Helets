import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function ProductCard({ product }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image_url }} style={styles.image} />
      <Text style={styles.name}>{product.name}</Text>
      <Text>${product.price}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginVertical: 8, padding: 10, backgroundColor: '#f2f2f2', borderRadius: 8 },
  image: { width: '100%', height: 150, borderRadius: 8 },
  name: { fontWeight: 'bold', fontSize: 16, marginTop: 5 },
});
