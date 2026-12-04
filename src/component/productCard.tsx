import {View, Text, Image, StyleSheet} from 'react-native'

type ProductCardProps = {
    id: string,
    name: string,
    price: number,
    image: string
}

export default function ProductCard({id , name, price, image}:ProductCardProps) {
    return(
        <View style={cardStyles.box}>
            <Image source={{uri: image}} width={70} height={70}  />
            {/* <Text style={{fontSize: 20 , fontWeight: 700 , padding:30 }}>{name}</Text> */}
            <Text style={cardStyles.te}>{name}</Text>
            <Text style={cardStyles.ta}>{price} บาท</Text>
        </View>
    )
} 

const cardStyles = StyleSheet.create({
    box:{
   
        width: "99%",
        height: 100,
        backgroundColor: "#f7b7cd",
        flexDirection:"row",
        margin:5,
        padding: 15,
        borderRadius : 10
    },
    te:{
    fontSize: 20 ,
    fontWeight: 700 ,
    alignItems: "center",
    justifyContent: "center"
    },
     ta:{
    backgroundColor: "white",
    padding:10,
    height:"50%",
    fontSize: 20 ,
    fontWeight: 700 ,
    alignItems:"flex-end",
      borderRadius : 15
    
    }

})