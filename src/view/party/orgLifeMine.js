import React, { Component } from 'react'
import { SafeAreaView, View, FlatList, StyleSheet, Text, StatusBar, Button,Alert, TextInput, ScrollView, Dimensions } from 'react-native';


const DATA = [
  {
    id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-0110:00',
    state: '进行中'
  },
  {
    id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-0110:00',
    state: '进行中'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d72',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-0110:00',
    state: '已完成'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d73',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-0110:00',
    state: '已完成'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d74',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-0110:00',
    state: '已完成'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d75',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-0110:00',
    state: '进行中'
  }
];


const Item = ({ title }) => {
  return (
    <View style={styles.item}>
      <Text style={styles.title}>{title.title}</Text>
      <View style={styles.view}>
        <Text >{title.port}</Text>
        <View style={styles.content}>
            <Text>{title.time}</Text>

            <Text >{title.state}</Text>
        </View>
      </View>

    </View>
  );
}

const OrgLifeMine =()=>{
  const renderItem = ({ item }) => (
    <Item title={item} />
  );
  const clickM = () =>{
    Alert.alert('Simple Button pressed');
  };
  const toSearch = (keyword)=>{
    Alert.alert(keyword);
  };
  return (
    <ScrollView>
      <View style={{backgroundColor:'white', marginBottom:10}}>
        <TextInput placeholder='搜索'
          style={styles.input}
          autoFocus={true}
          clearButtonMode='while-editing'
          returnKeyType='search'
          onSubmitEditing={() => {
            toSearch("abcd");
          }}
        />
      </View>
      <View>
        <FlatList
          data={DATA}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          ItemSeparatorComponent={() => {
            return <View style={styles.separator}></View>
          }}
        />
      </View>
    </ScrollView>
  )
}






const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
  },
  item: {
    backgroundColor: 'white',
    padding: 20,
    height: 120
  },
  title: {
    fontSize: 19,
    fontWeight: 'bold',
    color:'black'
  },
  view:{
    marginTop: 15,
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
  input:{
    height: 45, 
    borderColor: '#dddd', 
    borderWidth: 2,
    padding: 5,
    margin: 16
  },
  separator:{
    borderBottomWidth:1,
    borderBottomColor:'#ddd'
  }
});
export default OrgLifeMine;