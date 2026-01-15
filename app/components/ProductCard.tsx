import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

const ProductCard = ({ product }: { product: { id: string; name: string; price: number; image: number; } }) => {
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  const handlePress = () => {
    setIsAddedToCart(!isAddedToCart);
  };

  return (
    <Pressable onPress={handlePress} style={styles.card}>
      <View style={styles.container}>
        <Image source={product.image} style={styles.image} />
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>Php{product.price.toFixed(2)}</Text>
        <Text style={styles.cart}>{isAddedToCart ? '🛒 Added to Cart' : '🛒 Add to Cart'}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  container: {
    padding: 16,
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginBottom: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  price: {
    fontSize: 16,
    color: '#888',
    marginBottom: 8,
  },
  cart: {
    fontSize: 14,
  },
});

export default ProductCard;