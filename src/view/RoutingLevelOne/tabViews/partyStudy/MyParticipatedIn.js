import React, {useState} from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar,Alert, TextInput,Dimensions } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import RNPickerSelect from 'react-native-picker-select';
import BottomLine from '../../../component/BottomLine';

const DATA = [
  {
    id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-01 10:00',
    state: '待审批'
  },
  {
    id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-01 10:00',
    state: '待审批'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d72',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-01 10:00',
    state: '已通过'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d73',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-01 10:00',
    state: '已通过'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d74',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-01 10:00',
    state: '已拒绝'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d75',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-01 10:00',
    state: '已拒绝'
  }
];

const auditStatus = [
    { label: '待审批', value: '待审批' },
    { label: '已通过', value: '已通过' },
    { label: '已拒绝', value: '已拒绝' },
  ];
  const emergency = [
    { label: '紧急', value: '紧急' },
    { label: '一般', value: '一般' },
  ];
  const eventType = [
    { label: '学习强国', value: '学习强国' },
  ];
  const submitTime = [
    { label: '全部', value: '全部' },
    { label: '近七日', value: '近七日' },
    { label: '近30天', value: '近30天' },
  ];
const Item = ({ title }) => {
  return (
    <View style={styles.item}>
      <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.title}</Text>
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
const PickerItem=(list)=>{
  const placeholder = {
    label: list.title,
    value: null,
    color: '#9EA0A4',
  };
  return(
    
    <View style={styles.pick}>
    <RNPickerSelect placeholder={placeholder} 
            onValueChange={(value) => console.log(value)}
            useNativeAndroidPickerStyle={false}
            items={list.name}
          />
          </View> 
  )
}
const MyParticipatedIn =()=>{
  const renderItem = ({ item }) => (
    <Item title={item} />
  );
  const toSearch = (keyword)=>{
    Alert.alert(keyword);
  };
  const [selectedLanguage, setSelectedLanguage] = useState();
  return (
      <View>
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
        <View style={styles.pickers}>
          <PickerItem  name={auditStatus} title='审批状态'></PickerItem>
          <PickerItem name={emergency} title='紧急程度'></PickerItem>
          <PickerItem name={eventType} title='事项类型'></PickerItem>
          <PickerItem name={submitTime} title='提交时间'></PickerItem>
        </View>
        
          <FlatList style={{marginBottom:150}}
              data={DATA}
              renderItem={renderItem}
              keyExtractor={item => item.id}
              ItemSeparatorComponent={() => {
                  return <View style={{backgroundColor:'white'}}><View style={styles.separator}></View></View>
              }}
          />
        
      </View>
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
    fontSize: 16,
    color:'#101010'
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
    borderColor: '#F0F0F0', 
    borderWidth: 2,
    padding: 5,
    margin: 16,
  },
  separator:{
    borderBottomWidth:1,
    borderBottomColor:'#EAEAEA',
    marginLeft:20,
    marginRight:20
  },
  pick:{
    width: Dimensions.get('window').width/4,
    fontSize:1
  },
  pickers:{
    flexDirection:'row', 
    justifyContent:'space-between',
    alignItems:'center', 
    backgroundColor:'white',
    marginBottom:5
  },
  word:{
    fontSize:14,
    color:'#7B7B7B'
  }
});

export default MyParticipatedIn;