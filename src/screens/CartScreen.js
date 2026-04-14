import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from "react-native";

export default function CartScreen({ cart, setCart }) {
  const groupedItems = Object.values(
    cart.reduce((acc, item) => {
      const key = `${item.name}-${item.price}`;
      if (!acc[key]) {
        acc[key] = { ...item, count: 0, key };
      }
      acc[key].count += 1;
      return acc;
    }, {})
  );

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const removeItem = (itemKey) => {
    setCart(cart.filter((item) => `${item.name}-${item.price}` !== itemKey));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi carrito</Text>

      <FlatList
        data={groupedItems}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>${item.price}</Text>
              <Text style={styles.count}>Cantidad: {item.count}</Text>
            </View>
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => removeItem(item.key)}
            >
              <Text style={styles.removeText}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Tu carrito está vacío</Text>
        }
        contentContainerStyle={styles.listContainer}
      />

      <Text style={styles.total}>Total: ${total}</Text>

      <TouchableOpacity style={styles.button} onPress={() => setCart([])}>
        <Text style={styles.buttonText}>Vaciar carrito</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e1fdff",
    padding: 16,
  },
  removeText: {
    color: "#e74c3c",
    fontSize: 14,
  },

  button: {
    backgroundColor: "#c0eef2",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: "#111",
    fontSize: 16,
    fontWeight: "600",
  },
  total: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "right",
    color: "#4e71ff",
    marginBottom: 20,
  },

  listContainer: {
    paddingBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#4e71ff",
    marginBottom: 18,
  },
  emptyText: {
    textAlign: "center",
    fontSize: 18,
    color: "#999",
    marginTop: 50,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 12,
    overflow: "hidden",
    elevation: 3,
  },
  image: {
    width: 90,
    height: 90,
  },
  info: {
    padding: 12,
    justifyContent: "center",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111",
  },
  price: {
    fontSize: 15,
    color: "#2ecc71",
    marginTop: 6,
  },
});