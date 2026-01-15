import { ScrollView, Text, View } from "react-native";
import ProductCard from "./components/ProductCard";

const products = [
  {
    id: '1',
    name: 'Milk',
    price: 29.99,
    image: require('../assets/images/milk.png'),
  },
  {
    id: '2',
    name: 'Rice',
    price: 49.99,
    image: require('../assets/images/rice.jpg'),
  },
  {
    id: '3',
    name: 'Shampoo',
    price: 19.99,
    image: require('../assets/images/shampoo.png'),
  },
];

export default function Index() {
  return (
    <ScrollView style={{ flex: 1 }}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingTop: 50,
        }}
      >
        <Text style={{ fontSize: 24, marginBottom: 20 }}>Product Cards</Text>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </View>
    </ScrollView>
  );
}
