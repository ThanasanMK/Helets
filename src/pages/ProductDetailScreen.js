import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';

export default function ProductDetailScreen({ route }) {
  const { product } = route.params;

  // State สำหรับไซส์และจำนวน
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const sizes = ['M', 'L', 'XL', 'XXL'];

  const handleBuy = () => {
    if (!selectedSize) {
      Alert.alert('เลือกไซส์', 'กรุณาเลือกไซส์ก่อนซื้อสินค้า');
      return;
    }
    Alert.alert('สั่งซื้อสำเร็จ', `คุณได้สั่งซื้อ ${product.name} ขนาด ${selectedSize} จำนวน ${quantity} ชิ้น`);
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      Alert.alert('เลือกไซส์', 'กรุณาเลือกไซส์ก่อนเพิ่มลงตระกร้า');
      return;
    }
    Alert.alert('เพิ่มลงตระกร้า', `${product.name} ขนาด ${selectedSize} จำนวน ${quantity} ถูกเพิ่มลงตระกร้าแล้ว`);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image source={{ uri: product.image_url }} style={styles.image} />
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>${product.price}</Text>
        <Text style={styles.desc}>{product.description}</Text>

        {/* เลือกไซส์ */}
        <Text style={styles.label}>ไซส์</Text>
        <View style={styles.sizeContainer}>
          {sizes.map(size => (
            <TouchableOpacity
              key={size}
              style={[
                styles.sizeButton,
                selectedSize === size && styles.sizeButtonSelected
              ]}
              onPress={() => setSelectedSize(size)}
            >
              <Text style={[
                styles.sizeText,
                selectedSize === size && styles.sizeTextSelected
              ]}>{size}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* เลือกจำนวน */}
        <Text style={styles.label}>จำนวน</Text>
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity(prev => Math.max(1, prev - 1))}
          >
            <Text style={styles.quantityText}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantityValue}>{quantity}</Text>

          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity(prev => prev + 1)}
          >
            <Text style={styles.quantityText}>+</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* ปุ่มซื้อและเพิ่มลงตระกร้า */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.cartButton} onPress={handleAddToCart}>
          <Text style={styles.buttonText}>เพิ่มลงตระกร้า</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buyButton} onPress={handleBuy}>
          <Text style={styles.buttonText}>ซื้อเลย</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  scrollContent: { padding: 15, paddingBottom: 150 },
  image: { width: '100%', height: 300, borderRadius: 12, marginBottom: 20 },
  name: { fontSize: 26, fontWeight: '800', color: '#f5f5f5', marginBottom: 10 },
  price: { fontSize: 22, fontWeight: '700', color: '#ff3d00', marginBottom: 15 },
  desc: { fontSize: 16, color: '#ccc', lineHeight: 22, marginBottom: 20 },
  label: { fontSize: 18, fontWeight: '600', color: '#f5f5f5', marginBottom: 10 },
  sizeContainer: { flexDirection: 'row', marginBottom: 20 },
  sizeButton: {
    borderWidth: 1,
    borderColor: '#555',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginRight: 10
  },
  sizeButtonSelected: { borderColor: '#ff3d00', backgroundColor: '#ff3d00' },
  sizeText: { color: '#fff', fontWeight: '600' },
  sizeTextSelected: { color: '#fff' },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
  quantityButton: {
    borderWidth: 1,
    borderColor: '#555',
    padding: 10,
    borderRadius: 8
  },
  quantityText: { color: '#fff', fontSize: 18, fontWeight: '600' },
  quantityValue: { color: '#fff', fontSize: 18, fontWeight: '600', marginHorizontal: 20 },
  buttonContainer: {
    flexDirection: 'row',
    padding: 15,
    justifyContent: 'space-between',
    backgroundColor: '#1c1c1c',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  cartButton: { flex: 1, backgroundColor: '#555', paddingVertical: 15, borderRadius: 12, marginRight: 10, alignItems: 'center' },
  buyButton: { flex: 1, backgroundColor: '#ff3d00', paddingVertical: 15, borderRadius: 12, marginLeft: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
