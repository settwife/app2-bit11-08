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
            <Image source={{uri: image}}
            style={cardStyles.imgg}/>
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
        backgroundColor: "pink",
        flexDirection:"row",
        margin:5,
        padding: 15,
        borderRadius : 20,
        alignItems: "center"
    },
    te:{
    fontSize: 20 ,
    fontWeight: 700 ,
    marginLeft: 10,
    flex:1
    },
     ta:{
    backgroundColor: "white",
    fontSize: 20 ,
    fontWeight: 700 ,
    height: 50,
    padding: 10,
    paddingBottom: 1 ,
    borderRadius:50,
    color: "#da2061" 
    },

    imgg:{
    width:70,
    height:70,
    borderRadius:10

    }

})