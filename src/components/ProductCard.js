import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import React from 'react';

export default function ProductCard({ name, price, image, navigation, descripcion }) {
  return (
    <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { name, price, image, descripcion })}>
    <View style={styles.card}>
      
      <Image 
        source={ image } 
        style={styles.image} 
      />

      <View style={styles.infoContainer}>
        <Text style={styles.productName}>{name}</Text>
        <Text style={styles.productPrice}>${price}</Text>
      </View>

    </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#bafcff',
    borderRadius: 8,
    overflow: 'hidden',
    margin: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  infoContainer: {
    padding: 14,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  productPrice: {
    fontSize: 16,
    color: '#888',
    marginTop: 4,
  },
});