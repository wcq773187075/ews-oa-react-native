import React, { useState,useEffect } from 'react'
import { View, Text, StyleSheet, Dimensions, ScrollView} from 'react-native';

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
          
      </View>
  )
}

const HouseInfo = ({route})=>{
    const hourInfo = route.params.item;
    return (
        <InfoItem name={hourInfo}></InfoItem>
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
export default HouseInfo;
