import React, { useState } from 'react';
import { View, Button, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { supabase } from '../config/Supabase';

export default function ImageUpload({ onUpload }) {
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!result.cancelled) {
      setImage(result.uri);
      const response = await fetch(result.uri);
      const blob = await response.blob();
      const filename = result.uri.split('/').pop();
      const { data, error } = await supabase.storage.from('products').upload(filename, blob);
      if (!error) {
        const url = `${supabase.storageUrl}/products/${filename}`;
        onUpload(url);
      }
    }
  };

  return (
    <View style={{ marginVertical: 10 }}>
      <Button title="Upload Image" onPress={pickImage} />
      {image && <Image source={{ uri: image }} style={{ width: 100, height: 100, marginTop: 10 }} />}
    </View>
  );
}
