import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { supabase } from '../config/Supabase';
import ImageUpload from './ImageUpload';

export default function ProductForm({ onSuccess }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleSubmit = async () => {
    if (!name || !price) {
      Alert.alert('Error', 'Name and Price are required');
      return;
    }

    const { data, error } = await supabase.from('products').insert([
      { name, price: parseFloat(price), description, image_url: imageUrl },
    ]);

    if (!error) {
      Alert.alert('Success', 'Product saved successfully!');
      onSuccess();
    } else {
      Alert.alert('Error', 'Failed to save product');
      console.log(error);
    }
  };

  return (
    <View style={styles.formContainer}>
      <Text style={styles.title}>เพิ่มสินค้าใหม่</Text>

      <Text style={styles.label}>ชื่อสินค้า</Text>
      <TextInput
        placeholder="Enter product name"
        placeholderTextColor="#888"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>ราคา</Text>
      <TextInput
        placeholder="Enter price"
        placeholderTextColor="#888"
        style={styles.input}
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />

      <Text style={styles.label}>คำอธิบาย</Text>
      <TextInput
        placeholder="Enter description"
        placeholderTextColor="#888"
        style={[styles.input, { height: 80 }]}
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>เลือกรูป</Text>
      <ImageUpload onUpload={(url) => setImageUrl(url)} />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>บันทึก</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  formContainer: {
    backgroundColor: '#1e1e1e', // การ์ดเข้ม
    borderRadius: 12,
    padding: 20,
    shadowColor: '#ff3d00', // เงาแดงเข้ม
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.7,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#ff3d00', // ขอบแดงแมนๆ
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 15,
    color: '#f5f5f5',
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 5,
    color: '#ccc', // สีเทาอ่อน
  },
  input: {
    borderWidth: 1,
    borderColor: '#333', // ขอบเข้ม
    borderRadius: 8,
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#121212', // พื้นเข้ม
    color: '#f5f5f5', // ตัวอักษรขาว
  },
  button: {
    backgroundColor: '#ff3d00', // ปุ่มแดงเด่น
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#ff3d00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
