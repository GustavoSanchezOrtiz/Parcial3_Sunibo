import { setStatusBarBackgroundColor } from "expo-status-bar";
import { View, Text, Button, ScrollView, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <ScrollView>
        <Image source={require("../../assets/Logo.png")} style={styles.logo} />
        <Image source={{ uri: "https://img.pikbest.com/png-images/20250902/cute-yellow-teddy-bear-toy-isolated-on-transparent-background_11867305.jpg!w700wp" }} style={styles.logo} />
        <Text style={styles.titulos}>Productos destacados</Text>
        <View style={styles.productsPreview}>
          <View style={styles.productCard}>
            <Text style={styles.subtitulos}>Producto 1</Text>
          </View>
          <View style={styles.productCard}>
            <Text style={styles.subtitulos}>Producto 2</Text>
          </View>
          <View style={styles.productCard}>
            <Text style={styles.subtitulos}>Producto 3</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate("ProductList")} style={styles.button}>
          <Text >Ver todos los productos</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("Carrito")} style={styles.cartButton}>
          <Text style={styles.cartButtonText}> Ir al carrito</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e1fdff"
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 10,
    marginTop: 10,
    alignSelf: "center",
    resizeMode: "contain"
  },
  titulos: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
    color: "#4e71ff"
  },
  subtitulos: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    textAlign: "center",
    color: "#4e71ff"
  },
  productsPreview: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
    marginTop: 10
  },
  productCard:{
    width: 120,
    height: 120,
    backgroundColor: "#b4f6ff",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3
  },
  button: {
    backgroundColor: "#c0eef2",
    padding: 10,  
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 20,
    marginTop: 10,
    alignSelf: "center"
  },
  cartButton: {
    backgroundColor: "#4e71ff",
    padding: 12,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 20,
    alignSelf: "center"
  },
  cartButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold"
  }
});