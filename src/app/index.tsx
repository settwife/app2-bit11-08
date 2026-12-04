import { FlatList, StyleSheet, Text, View } from "react-native";

import products from '@/data/products.json';

import ProductCard from '@/component/productCard';

export default function Index() {
  return (
    
    <View style={styles.container}>
      <Text style={styles.title}>Edit src/app/index.tsx to edit this screen.</Text>

    <FlatList
    //หาข้อมูลจากไหน
    data={products}
    //คีย์หลักคืออะไร
    keyExtractor={(item) => item.id}
    //ใช้ ui หน้าตาแบบไหนแสดงผล
    renderItem={({item}) => (
      <ProductCard 
      id={item.id} 
      name={item.name} 
      price={item.price}
      image={item.image} 
      />
    )}
    
    style={{width:"90%"}}

    />
  </View>


  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    margin: 10,
    padding: 15
  },

     title:{
      color: "black" , // สีอักษร
      fontSize: 32 , //ขนาดอักษร
      fontWeight: 700 , // ความหนาอักษร 100-900
      fontStyle: "italic" , //เสียง
      textAlign: "center",
   
    },
});
