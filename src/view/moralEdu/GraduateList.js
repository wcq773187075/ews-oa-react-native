import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Card } from 'react-native-paper'
import { Image } from 'react-native-animatable'
import { da } from 'date-fns/locale'
import { SafeAreaView } from 'react-native-safe-area-context'
const GraduateList = ({navigation}) => {

    const data =[{name:'优秀毕业生',grade:'2021级'},{name:'优秀毕业生',grade:'2021级'},{name:'优秀毕业生',grade:'2021级'},{name:'优秀毕业生',grade:'2021级'},{name:'优秀毕业生',grade:'2021级'}]

    return (
        <SafeAreaView edges={['bottom']}>
        <ScrollView>
            <View style={styles.container}>
                {
                    data.map((item,index)=>{
                      return  <View key={index}>
                        <Card onPress={()=>navigation.navigate('GraduateDetail')} style={{ margin:10,backgroundColor:'white',width:Dimensions.get('screen').width/2.3 ,borderRadius:8 }}>
                        <View style={{  justifyContent: 'center',alignItems:'center' }}>
                            <Image source={require('../../assets/img/example.jpg')} style={styles.imgage} />
                        </View>
                        <Card.Content>
                            <View>
                            <Text style={styles.font}>{item.name}</Text>
                            <Text style={styles.grade}>{item.grade}</Text>
                            </View>
                           
                        </Card.Content>
                    </Card></View>
                    })
                    
                }
           
            </View>
        </ScrollView>
        </SafeAreaView>
    )
}

export default GraduateList

const styles = StyleSheet.create({
    container:{
        flexDirection:"row",
        flexWrap:'wrap',
        justifyContent:'space-between',
        alignItems:'flex-start',
        // padding:5
    },
    imgage:{
         width: Dimensions.get('screen').width/2.3,
         height:180 ,
        borderTopRightRadius:8,
        borderTopLeftRadius:8},
    font:{
        color:"#000",
        fontSize:15,
        marginTop:5
    },
    grade:{
       color:'#c70909',
       fontWeight:'bold',
       fontSize:16,
       marginTop:5
    }
})