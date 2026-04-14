import React from 'react';
import { SafeAreaView, View, Text, FlatList, StyleSheet } from 'react-native';
import ProductCard from '../components/ProductCard';
import OsitoPanda from '../../assets/OsitoPanda.png';
import AguaPistache from '../../assets/AguaPistache.png';
import AguaChocolateAbuelita from '../../assets/AguaChocolateAbuelita.png';
import AjoloteAMedias from '../../assets/AjoloteSinTerminar.png';

const offers = [
  {
    id: '1',
    name: 'Osito de Peluche',
    price: 39,
    image: OsitoPanda,
    descripcion: 'Oferta especial: osito de peluche suave con descuento. Incluye envío gratis en compras seleccionadas.',
  },
  {
    id: '2',
    name: 'Agua de Pistache',
    price: 27,
    image: AguaPistache,
    descripcion: 'Oferta diaria: agua de pistache con precio rebajado. Ideal para un postre fresco y diferente.',
  },
  {
    id: '3',
    name: 'Agua de Chocolate Abuelita',
    price: 28,
    image: AguaChocolateAbuelita,
    descripcion: 'Promoción limitada: agua de chocolate Abuelita con descuento especial y sabor casero.',
  },
  {
    id: '4',
    name: 'Ajolote a medias',
    price: 960,
    image: AjoloteAMedias,
    descripcion: 'Oferta exclusiva: ajolote a medias en promoción. Una pieza única con gran estilo decorativo.',
  },
];

export default function OffersScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Ofertas especiales</Text>
      <Text style={styles.subtitle}>Descubre los productos con descuento del día.</Text>
      <FlatList
        data={offers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <ProductCard
              name={item.name}
              price={item.price}
              image={item.image}
              navigation={navigation}
              descripcion={item.descripcion}
            />
          </View>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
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
    fontSize: 28,
    fontWeight: '700',
    color: '#4e71ff',
    textAlign: 'center',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
    marginTop: 8,
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  listContent: {
    paddingBottom: 20,
  },
  cardWrapper: {
    marginHorizontal: 12,
  },
});
