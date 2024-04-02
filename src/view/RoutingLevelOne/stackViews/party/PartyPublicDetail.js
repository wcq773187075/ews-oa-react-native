import React, { useState,useEffect } from 'react'
import { View, Text, StyleSheet, Dimensions, ScrollView} from 'react-native';
import Api from '../../../../request/api/Api';
import { apiGet } from '../../../../request/http';
import MyHtml from '../../../component/MyHtml';
const InfoItem =(info)=>{
    return (
      <View>
          <View style={styles.container}>
              <Text style={styles.title}>{info.name.title}</Text>
              <View style={styles.direction}>
                  <Text style={styles.directionfont}>{info.name.created}</Text>
                  <Text style={styles.directionfont}>{info.name.deptName}</Text>
                  <Text style={styles.directionfont}>{info.name.name}</Text>
              </View>
          </View>
          
          <ScrollView>
          <View style={{backgroundColor:'white', minHeight:Dimensions.get('window').height*0.7, paddingLeft:15}}>
            {/* <HTML contentWidth={Dimensions.get('window').width} source={{html:info.name.content}} /> */}
            <MyHtml data={info.name.content} height={0}></MyHtml>
          </View>
          </ScrollView>
      </View>
  )
}

const PartyPublicInfo = ({route})=>{
    const publicId = route.params.item;
    const [dataInfo, setDataInfo] = useState({})
    useEffect(()=>{
        console.log('1111111111111111111111111'+Api.party.publicDetail)
        apiGet(Api.party.publicDetail + publicId).then((res)=>{
            const obj = res.data.data;
            setDataInfo(obj);
          })  
      }, [])
    
    return (
        <InfoItem name={dataInfo}></InfoItem>
    )
}

const styles = StyleSheet.create({
    title:{
      marginLeft:15,
      marginTop:20,
      fontSize:16,
      color:'#101010'
    },
    container:{
        borderBottomWidth:1,
        borderBottomColor: '#F0F0F0',
        backgroundColor:'white'
    },
    direction:{
        marginLeft:15,
        marginTop:8,
        marginBottom:10,
        flexDirection:'row',
    },
    directionfont:{
        fontSize:12,
        marginRight:10,
        color:'#B0B0B0'
    },
})




export default PartyPublicInfo;
