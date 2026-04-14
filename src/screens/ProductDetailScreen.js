import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";

export default function ProductDetailScreen({ route, navigation, cart, setCart }) {
  
  const { name, price, image, descripcion } = route.params || {};

  const agregarAlCarrito = () => {
    const nuevoProducto = { name, price, image };
    setCart([...cart, nuevoProducto]);
    Alert.alert("Éxito", "Producto agregado al carrito");
  };

  return (
    <ScrollView style={styles.container}>
      <Image
        source={image}
        style={styles.image}
      />

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.price}>${price}</Text>

        <Text style={styles.description}>
          {descripcion}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={agregarAlCarrito}
        >
          <Text style={styles.buttonText}>Agregar al carrito</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => navigation.navigate("Carrito")}
        >
          <Text style={styles.cartButtonText}>Ir al carrito</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e1fdff"
  },
  image: {
    width: "100%",
    height: 300,
    resizeMode: "cover"
  },
  infoContainer: {
    padding: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 10,
  },
  price: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#007AFF",
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#333",
  },
  button: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  cartButton: {
    backgroundColor: "#4e71ff",
    padding: 12,
    borderRadius: 10,
    marginTop: 12,
    alignItems: "center",
  },
  cartButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});