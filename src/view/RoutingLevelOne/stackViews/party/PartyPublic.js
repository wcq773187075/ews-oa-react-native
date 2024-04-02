import React, { useState, useEffect } from 'react'
import { View,StyleSheet, Text, StatusBar, TouchableOpacity} from 'react-native';
import Api from '../../../../request/api/Api';
import { getDictName,getDictValueList } from '../../../../request/api/dict';
import SearchInput from '../../../component/SearchInput';
import { useFocusEffect } from '@react-navigation/native';
import Storage from '../../../../Storage';
import MyListView from '../../../component/MyListView';

const PartyPublic =(props)=>{
  let userId='';
  const type = props.route.params.type;
  const [dictList, setDictList] = useState([]);
  const [inputValue,setInputValue]=useState('')
  const [page, setPage]=useState(1)
  const [param,setParam]=useState({
    page:page,
    size:10,
    example:{creator: null},
    query:[
      {
        fieldName:'type',
        operator:'EQ',
        value: type
      }
    ],
  })
  const getUserInfo = async ()=>{
    let userInfo = await Storage.get('userInfo')
    userId = userInfo.username;
  }
  const getDict = async () => {
    const dicts = await getDictValueList(['partyPublicType'])
    setDictList(dicts);
  }
  const Item = ({ title }) => {
    return (
      <View style={styles.item}>
        <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.title}</Text>
        <View style={styles.view}>
          <Text style={styles.word}>公示类型：{getDictName(dictList['partyPublicType'], title.type)}</Text>
          <View style={styles.content}>
              <Text style={styles.word}>公示时间：{title.created}</Text>
          </View>
        </View>
      </View>
    );
  }
  async function fetchData(){
    // await getUserInfo();
    setParam({...param,example:{...param.example,creator:null}})
  }  
  useFocusEffect(
    React.useCallback(() => {
      getDict();
     
      fetchData();
      // setExample((old)=>{old.creator=userId;return old})
       
      return () => {};
    }, [])
  )
  useEffect(()=>{fetchData()},[]);
  // 传入路由名称，跳转
  const navigationGo = (path, item) => {
    if (path) {
      props.navigation.navigate(path, {item});
    }
  };
  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={()=>{navigationGo('PartyPublicDetail', item.id)}}><Item title={item} /></TouchableOpacity>
  );
  const toSearch = (title)=>{
    let query=[]
    if(title!=''){
      query.push({
        fieldName:'title',
        value:title,
        operator:'LIKE'
      })
      query.push({
        fieldName:'type',
        value:type,
        operator:'EQ'
      })
      setParam({...param,query:query})
    } else{
      setParam({...param,query:[]})
    }
  };
  return (
    <View>
      <View>
        <SearchInput
          onChangeText={(val) => {
              setInputValue(val);
              toSearch(val)
            }
          }
          onSubmitEditing={() => {
              toSearch(inputValue);
          }}
          ></SearchInput>
      </View>
      
      <MyListView
      requsetUrl={Api.party.publicList}
      renderItem={renderItem}
      style={{marginBottom:90}}
      separatorStyle={styles.separator}
      param={param}
      setParam={setParam}
      ></MyListView>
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
    color:'#101010',
    flex:1
  },
  view:{
    marginTop: 15,
  },
  word:{
    color:'#7B7B7B',
    fontSize:14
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
  icon:{
    padding:10,
    marginLeft:100
  },
  input:{
    height: 45, 
    borderColor: '#F0F0F0', 
    borderWidth: 2,
    padding: 5,
    margin: 16,
    fontSize:16,
    flex:1
  },
  separator:{
    borderBottomWidth:1,
    borderBottomColor:'#EAEAEA',
    marginLeft:20,
    marginRight:20
  },
  search:{
    backgroundColor: 'white',
    marginBottom: 10,
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
  }
});
export default PartyPublic;
