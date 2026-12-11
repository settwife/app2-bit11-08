import { FlatList, StyleSheet, Text, View } from "react-native";

import products from '@/data/products.json';

import ProductCard from '@/component/productCard';

export default function Index() {
  return (
    
    <View style={styles.container}>
      <Text style={styles.title}>🛒 รายการสินค้า</Text>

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
    paddingTop:70,
    backgroundColor:"#fbdddd"
  },

     title:{
      color: "#da2061" , // สีอักษร
      fontSize: 32 , //ขนาดอักษร
      fontWeight: 700 , // ความหนาอักษร 100-900
      fontStyle: "italic" , //เสียง
      textAlign: "left",
      alignSelf: "flex-start",
      padding: 15
    },
});
