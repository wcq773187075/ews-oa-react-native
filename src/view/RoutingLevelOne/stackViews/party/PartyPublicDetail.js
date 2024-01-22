import React, { Component } from 'react'
import { View, Text, StyleSheet, Dimensions} from 'react-native';

const DATA = {
    title:"2023年第一批党员信息公示",
    time:"2023-12-31 09:23",
    department:"政教处",
    name:"张可欣",
    content:"各党支部:经学校党委2022年9月19日集体研究同意接收王林超同志为中共预备党员，预备期自2022年6月29日起，至2023年6月28日止。同意接收李雨鼓同志为中共预备党员，预备期自2022年6月29日起，至2023年6月28日止同意接收付林娜同志为中共预备党员，预备期自2022年6月29日起，至2023年6月28日止同意接收孙涛同志为中共预备党员，预备期自2022年6月29日起，至2023年6月28日止。同意接收马宝伦同志为中共预备党员，预备期自2022年6月30日起，至2023年6月29日止。中共东营市胜利第一中学委员会2022年9月19日"
}

const InfoItem =(info)=>{

  return (
      <View>
          <View style={styles.container}>
              <Text style={styles.title}>{info.name.title}</Text>
              <View style={styles.direction}>
                  <Text style={styles.directionfont}>{info.name.time}</Text>
                  <Text style={styles.directionfont}>{info.name.department}</Text>
                  <Text style={styles.directionfont}>{info.name.name}</Text>
              </View>
          </View>
          
          <View style={{backgroundColor:'white', minHeight:Dimensions.get('window').height*0.7}}>
              <Text style={styles.content}>{info.name.content}</Text>
          </View>
      </View>
  )
}

const PartyPublicInfo = ()=>{
    return (
        <InfoItem name={DATA}></InfoItem>
    )
}

const styles = StyleSheet.create({
    title:{
      marginLeft:22,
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
        marginLeft:22,
        marginTop:8,
        marginBottom:10,
        flexDirection:'row',
    },
    directionfont:{
        fontSize:12,
        marginRight:10,
        color:'#B0B0B0'
    },
    content:{
        margin:22,
        fontSize:14,
        color:'#101010',
        letterSpacing:1,
        
    }
})




export default PartyPublicInfo;