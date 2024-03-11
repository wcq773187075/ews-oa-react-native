import { Dimensions, Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Card } from 'react-native-paper'
import { da, tr } from 'date-fns/locale'
import { SafeAreaView } from 'react-native-safe-area-context'
import { apiPost } from '../../request/http'
import Api from '../../request/api/Api'
import NoData from '../component/NoData'
const GraduateList = ({navigation}) => {

    // const data =[{name:'优秀毕业生',grade:'2021级'},{name:'优秀毕业生',grade:'2021级'},{name:'优秀毕业生',grade:'2021级'},{name:'优秀毕业生',grade:'2021级'},{name:'优秀毕业生',grade:'2021级'}]

    const [data,setData] =useState([]);

    useEffect(()=>{
        fetchData(true)
    },[]);

    const fetchData=(isFirst)=>{
   
        // if(isFirst&&param.page!=1){
        //   return;
        // }
        apiPost(Api.moralEdu.graduateList, {page:1,size:100}).then((res)=>{
          if(res.data.success){
            // if(!isFirst) {
            //   const finalData = listData.concat(res.data.data.result)
            //   setListData((old)=>{
            //     return finalData;
            //   });
            // } else{
              setData((old)=>{
                return res.data.data.result;
               });
            // }
            
            // setParam((old)=>{
            //   old.query=[];
            //   return old;
            // })
          } else{
            Alert.alert('提示',"信息获取异常")
          }
        })  
      }

    return (
        <SafeAreaView edges={['bottom']}>
        <ScrollView>
            <View style={styles.container}>
                {
                    data&&data.length>0?data.map((item,index)=>{

                      return  <View key={index}>
                        <Card onPress={()=>navigation.navigate('GraduateDetail',{id:item.id})} style={{ margin:10,backgroundColor:'white',width:Dimensions.get('screen').width/2.3 ,borderRadius:8 }}>
                        <View style={{  justifyContent: 'center',alignItems:'center' }}>
                            <Image source={{uri:item.cover}} style={styles.imgage} />
                        </View>
                        <Card.Content>
                            <View>
                            <Text ellipsizeMode="tail" numberOfLines={1}  style={styles.font}>{item.title}</Text>
                            <Text style={styles.grade}>{item.grade}级</Text>
                            </View>
                           
                        </Card.Content>
                    </Card></View>
                    }):<NoData></NoData>
                    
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
        justifyContent:'space-around',
        alignItems:'center',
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
