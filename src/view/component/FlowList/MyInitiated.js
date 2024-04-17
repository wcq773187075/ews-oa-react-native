import React, { useState, useEffect, useRef } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import { dictWithLabel, getDictName, getDictValueList } from '../../../request/api/dict';
import Api from '../../../request/api/Api';
import { useFocusEffect } from '@react-navigation/native';
import SearchInput from '../../component/SearchInput';
import { getColor } from '../../../request/api/colorSet';
import OaPicker from '../../component/OaPicker';
import MyListView from '../../component/MyListView';

const MyInitiated = ({ navigation ,route}) => {
  
  const [typeCode,setTypeCode]=useState(route.params.typeCode)
  const [typeName,setTypeName]=useState(route.params.typeName)
  const [dictName,setDictName]=useState(route.params.dictName)
  const [seachFiled,setSearchFiled]=useState(route.params.seachFiled)
   
  const Item = ({ title }) => {
    const color = getColor(title, dictList)
    return (
      <View style={styles.item}>
        <View style={styles.titleBox}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.itemTitle}</Text>
          <View style={[{ backgroundColor: color.degreeBgColor, justifyContent: 'center', paddingHorizontal: 5, borderRadius: 15 }]}>
            <Text style={[{ color: color.degreeColor, fontSize: 12, textAlign: 'center' }]} >{color.degreeTip}</Text>
          </View>
        </View>
        <View style={styles.view}>
          <Text style={styles.word}>申请类型：{getDictName(dictList[dictName], title.processVars.applyType)?getDictName(dictList[dictName], title.processVars.applyType):typeName}</Text>
          <View style={styles.content}>
            <Text style={styles.word}>申请时间：{title.created}</Text>
            <Text style={{ fontSize: 14, color: color.stateColor }}>{getDictName(dictList['flowStatus'], title.processVars.flowStatus)}</Text>
          </View>
        </View>

      </View>
    );
  }
  const [dictList, setDictList] = useState([]);
  const obj={
    page: 1,
    size: 10,
    query: [{
      fieldName: seachFiled,
      value: null,
      operator: 'LIKE'
    }],
    example: {
         instanceStatus: '',//审批状态
         urgencyDegree: '',//紧急程度      
         category: typeCode
       },
    sorters: [{
      property: 'created',
      direction: 'DESC'
    }]
  }
  const paramRef = useRef(obj);
  const [param,setParam]=useState(obj)
  const getDict = async () => {
    const dicts = await getDictValueList(['flowStatus', 'urgencyDegree', dictName])
    setDictList(dicts);
  }

  // useEffect(()=>{
  //   var query= [{
  //     fieldName: route.params.seachFiled,
  //     value: null,
  //     operator: 'LIKE'
  //   }]
  //   let params = {...param,query:query};
  //   setParam(params)
  //   paramRef.current=params;

  // },[route.params.seachFiled]);

  useFocusEffect(
    React.useCallback(() => {
      getDict();
      setParam({...paramRef.current,example:{...paramRef.current.example,id:null},})
      // 返回一个清理函数，这里不需要所以返回空函数
      return () => { };
    }, [])
  )
  // 传入路由名称，跳转
  const navigationGo = (id, taskId) => {
    navigation.navigate('ApplyInfo', {
      id: id,
      taskId: taskId == null ? '' : taskId,
      category: typeCode,
      title: typeName,
      backPath: 'MyInitiated',
      showBtns: ['refuse', 'agree', 'revoke', 'urging','initiateAgain']
    })
  };
  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => { navigationGo(item.id, item.taskId) }}><Item title={item} /></TouchableOpacity>
  );
  const toSearch = (title) => {
    let query=[];
    if (title) {
      query.push({
        fieldName:seachFiled,
        value:title,
        operator:'LIKE'
      })
    }

    let params = {...param,query:query};
    setParam(params)
    paramRef.current=params;
  };
  return (
    <View style={{flex:1}}>
      <SearchInput
        onChangeText={(val) => {
          toSearch(val)
        }
        }></SearchInput>

      <View style={[styles.pickers]}>
        <OaPicker placeholder='审批状态' items={dictWithLabel(dictList['flowStatus'])} onChangeText={text => {

          setParam({...param,example:{...param.example,instanceStatus:text}})
          // param.example = example;
          // toSearch(inputValue)
        }}></OaPicker>
        <OaPicker placeholder='紧急程度' items={dictWithLabel(dictList['urgencyDegree'])} onChangeText={text => {
          setParam({...param,example:{...param.example,urgencyDegree:text}})
        }}></OaPicker>
         {/* disabled={dictList[dictName]?dictList[dictName].length==0:true} */}
        <OaPicker placeholder='事项类型' items={dictWithLabel(dictList[dictName])} disabled={true} onChangeText={text => {
          if(text){
            setParam({...param,example:{...param.example,category:text}})
          }else{
            setParam({...param,example:{...param.example,category:typeCode}})
          }
        
        }}></OaPicker>
      </View>
     {typeCode&&<MyListView
       renderItem={renderItem}
       style={{ marginBottom: 80,flex:1 }}
       separatorStyle={styles.separator}
       setParam={setParam}
       param={param}
       requsetUrl={Api.flow.myProcess}
       >
     </MyListView>}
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
    color: '#101010',
    flex: 1
  },
  view: {
    marginTop: 15,
  },
  content: {
    marginTop: 8,
    fontSize: 15,
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  state: {
    textAlign: 'right',
    color: 'red'
  },
  input: {
    height: 45,
    borderColor: '#F0F0F0',
    borderWidth: 2,
    padding: 5,
    margin: 16,
  },
  separator: {
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
    marginLeft: 20,
    marginRight: 20
  },
  pick: {
    width: Dimensions.get('window').width / 4,
    fontSize: 1
  },
  pickers: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: 'white',
    marginBottom: 5
  },
  word: {
    fontSize: 14,
    color: '#7B7B7B'
  },
  degree: {
    width: 38,
    height: 19,
    fontSize: 12,
    borderRadius: 12,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center'
  },
  titleBox: {
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
});

export default MyInitiated;
