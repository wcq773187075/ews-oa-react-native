import * as React from 'react';
import { TextInput, View,StyleSheet } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';  
import PartyPublic from './PartyPublic';

function PartyPublic1() {
  return (
    <View style={{ flex: 1, marginBottom:8}}>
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
      <PartyPublic></PartyPublic>
    </View>
  );
}

const Tab = createMaterialTopTabNavigator();

const PartyNavigator=()=> {
  return (
      <Tab.Navigator
        screenOptions={{
          tabBarLabelStyle: { fontSize: 13, fontFamily:'bold' },
          tabBarActiveTintColor:'#007EFF',
          tabBarInactiveTintColor: '#999'
        }}
      >
        <Tab.Screen name="党员发展" component={PartyPublic1} initialParams={{type:'develop'}}/>
        <Tab.Screen name="党费收缴" component={PartyPublic1} initialParams={{type:'collection'}}/>
        <Tab.Screen name="党费使用" component={PartyPublic1} initialParams={{type:'use'}}/>
        <Tab.Screen name="十佳党员" component={PartyPublic1} initialParams={{type:'top'}}/>
        <Tab.Screen name="民主评议" component={PartyPublic1} initialParams={{type:'democratic'}}/>
        
      </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  input:{
    height: 45, 
    borderColor: '#dddd', 
    borderWidth: 1,
    padding: 10,
    margin:20,
    backgroundColor:'white'
  },
})
export default PartyNavigator;
