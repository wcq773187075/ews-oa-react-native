import React, { Component } from 'react'
import { SafeAreaView, View, FlatList, StyleSheet, Text, StatusBar, Button,Alert, TextInput, ScrollView, Dimensions, Pressable } from 'react-native';

const DATA = [
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: '2023年第一批党员信息公示',
      type: '党员发展',
      time: '2023-12-0110:00',
      
    },
    {
      id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
      title: '2023年第一批党员信息公示',
      type: '党员发展',
      time: '2023-12-0110:00',
      
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d72',
      title: '2023年第一批党员信息公示',
      type: '党员发展',
      time: '2023-12-0110:00',
      
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d73',
      title: '2023年第一批党员信息公示',
      type: '党员发展',
      time: '2023-12-0110:00',
      
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d74',
      title: '2023年第一批党员信息公示',
      type: '党员发展',
      time: '2023-12-0110:00',
      
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d75',
      title: '2023年第一批党员信息公示',
      type: '党员发展',
      time: '2023-12-0110:00',
      
    }
  ];
  

const Item = ({ title }) => {
    return (
      <View style={styles.item}>
        <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.title}</Text>
        <View style={styles.view}>
          <Text style={styles.word}>公示类型：{title.type}</Text>
          <View style={styles.content}>
              <Text style={styles.word}>公示时间：{title.time}</Text>
          </View>
        </View>
  
      </View>
    );
  }
  
  const PartyPublic =()=>{
    const renderItem = ({ item }) => (
      <Item title={item} />
    );
    const toSearch = (keyword)=>{
      Alert.alert(keyword);
    };
    return (
        <FlatList style={{backgroundColor:'white'}}
          data={DATA}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          ItemSeparatorComponent={()=>{
            return <View style={styles.separator}></View>
          }}
        />
    
    )
  }
  
  
  
  
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      marginTop: StatusBar.currentHeight || 0,
    },
    item: {
      backgroundColor: 'white',
      padding: 10,
      marginVertical: 8,
      marginHorizontal: 16,
      height: 100
    },
    title: {
      fontSize: 16,
      color:'#101010'
    },
    view:{
      marginTop: 12,
    },
    content: {
      marginTop: 8,
      fontSize: 15,
      width: '100%',
      display: 'flex',
      flexDirection:'row',
      justifyContent:'space-between'
    },
    state:{
      textAlign: 'right',
      color: 'red'
    },
    separator:{
      borderBottomWidth:1,
      borderBottomColor:'#EAEAEA',
      marginLeft:20,
      marginRight:20
    },
    word:{
      fontSize:14,
      color:'#7B7B7B'
    }
  });
  
  export default PartyPublic;