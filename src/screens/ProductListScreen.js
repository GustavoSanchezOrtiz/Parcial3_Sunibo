import React from 'react';
import { View, FlatList, StyleSheet, SafeAreaView, Text } from 'react-native';
import ProductCard from '../components/ProductCard'; 
import OsitoPanda from '../../assets/OsitoPanda.png'
import AguaPistache from '../../assets/AguaPistache.png'
import AguaChocolateAbuelita from '../../assets/AguaChocolateAbuelita.png'
import AjoloteAMedias from '../../assets/AjoloteSinTerminar.png'


export default function ProductListScreen({ navigation }) {
  const products = [
    {
      id: "1",
      name: "Osito de Peluche",
      price: 49,
      image: OsitoPanda,
      navigation : navigation,
      descripcion: "Un adorable osito de peluche que es perfecto para abrazar y decorar tu habitación. Con su suave pelaje y su diseño encantador, este osito se convertirá en tu compañero favorito."
    },
    {
      id: "2",
      name: "Agua de Pistache",
      price: 35,
      image: AguaPistache,
      navigation : navigation,
      descripcion: "Una refrescante agua de pistache que combina el sabor dulce y cremoso del pistache con un toque de frescura. Perfecta para disfrutar en cualquier momento del día."
    },
    {
      id: "3",
      name: "Agua de Chocolate Abuelita",
      price: 35,
      image: AguaChocolateAbuelita,
      navigation : navigation,
      descripcion: "Una deliciosa agua de chocolate inspirada en la receta tradicional de la Abuelita. Con su sabor rico y reconfortante, esta bebida es perfecta para los amantes del chocolate."
    },
    {
      id: "4",
      name: "Ajolote a medias",
      price: 1200,
      image: AjoloteAMedias,
      navigation : navigation,
      descripcion: "Un ajolote a medias, sin cuerpo completo aun y con la cabeza sin terminar. Es una pieza única y curiosa que seguramente llamará la atención de los amantes de los ajolotes y las criaturas marinas."
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Mi Tienda</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard 
            name={item.name} 
            price={item.price} 
            image={item.image}
            navigation={navigation}
            descripcion={item.descripcion}
          />
        )}
        contentContainerStyle={styles.listPadding}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e1fdff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  listPadding: {
    paddingBottom: 20,
  },
});