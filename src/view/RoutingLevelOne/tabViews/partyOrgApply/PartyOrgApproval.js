import React, { useContext, useEffect, useState } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import Api from '../../../../request/api/Api';
import BottomLine from '../../../component/BottomLine';
import { dictWithLabel, getDictName, getDictValueList } from '../../../../request/api/dict';
import { apiPost } from '../../../../request/http';
import { useFocusEffect } from '@react-navigation/native';
import Toast from 'react-native-toast-hybrid';
import { getColor } from '../../../../request/api/colorSet';
import OaPicker from '../../../component/OaPicker';
import MyListView from '../../../component/MyListView';
import { PartyOrgMyApprovalSearchContext } from './PartyOrgMyApproval';

const PartyOrgApproval = ({ route, navigation }) => {

  const Item = ({ title }) => {
    const color = getColor(title,dictList)
    return (
      <View style={styles.item}>
        <View style={styles.titleBox}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.itemTitle}</Text>
          <View style={[{ backgroundColor: color.degreeBgColor, justifyContent: 'center', paddingHorizontal: 5, borderRadius: 15 }]}>
            <Text style={[{ color: color.degreeColor, fontSize: 12, textAlign: 'center' }]} >{color.degreeTip}</Text>
          </View>
        </View>
        <View style={styles.view}>
          <Text style={styles.word}>活动类型：{getDictName(dictList['partyLeaveType'], title.processVars.type)}</Text>
          <View style={styles.content}>
              <Text style={styles.word}>申请时间：{title.created}</Text>
              <Text style={{fontSize:14, color:color.stateColor}}>{getDictName(dictList['flowStatus'],title.processVars.flowStatus)}</Text>
          </View>
        </View>
  
      </View>
    );
  }

  const [dictList, setDictList] = useState([]);
  const [inputValue, setInputValue] = useState('')
  const [url,setUrl] = useState('')
  let page=1;
  let eventType = '';
  let tabType = ''
  const [param,setParam] = useState({
    page:page,
    size:10,
    query:[{
      fieldName:'type',
      value:null,
      operator:'LIKE'
    },{
      fieldName:'itemTitle',
      value:null,
      operator:'LIKE'
    }],
    example:{
      instanceStatus: '',//审批状态
      urgencyDegree: '',//紧急程度      
      category:'hdqj'
    }
  })

  const { inputStr } = useContext(PartyOrgMyApprovalSearchContext);
  useEffect(()=>{
    tabType = route.params.title;
    let url = '';
    if (tabType == '待处理') {
      url = Api.todo.list;
    } else if (tabType == '已处理') {
      url = Api.todo.listComplete;
    } else if (tabType == '抄送我') {
      url = Api.todo.listCopy;
    }
    setUrl(url);
    console.log(11111,route.params);
    if(route.params){
        // const inputStr  = route.params.inputStr;
        console.log('子页面收到的：', inputStr)
        toSearch(inputStr)
    }    
  },[inputStr])

  const getDict = async () => {
    const dicts = await getDictValueList(["partyLeaveType", "urgencyDegree", "flowStatus"])
    setDictList(dicts);
  }

  useFocusEffect(
    React.useCallback(() => {
      tabType = route.params.title;
      let url = '';
      if (tabType == '待处理') {
        url = Api.todo.list;
      } else if (tabType == '已处理') {
        url = Api.todo.listComplete;
      } else if (tabType == '抄送我') {
        url = Api.todo.listCopy;
      }
      setUrl(url);
      getDict();
      setParam({
        page:page,
        size:10,
        query:[{
          fieldName:'type',
          value:null,
          operator:'LIKE'
        },{
          fieldName:'itemTitle',
          value:null,
          operator:'LIKE'
        }],
        example:{
          instanceStatus: '',//审批状态
          urgencyDegree: '',//紧急程度      
          category:'hdqj'
        }
      })
      return () => {};
    }, [])
  )


  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => {
      tabType = route.params.title;
      if(tabType==='待处理'){
        navigation.navigate('ApplyInfo', {
          id: item.id,
          taskId: item.taskId,
          category: 'hdqj',
          title: '党务活动请假',
          backPath: 'PartyOrgMyApproval',
          showBtns:['refuse','agree']
        })
      } else{
        navigation.navigate('ApplyInfo', {
          id: item.id,
          taskId: item.taskId,
          category: 'hdqj',
          title: '党务活动请假',
          backPath: 'PartyOrgMyApproval',
        })
      }
      
    }} >
      <Item title={item} />
    </TouchableOpacity>
  );
  const toSearch = () => {
    let query=[]
    if(eventType) {
      query.push({
        fieldName: 'type',
        value: eventType,
        operator: 'LIKE'
      })
    }
    
    if(inputStr){
      query.push({
        fieldName: 'itemTitle',
        value: inputStr,
        operator: 'LIKE'
      })
    } 
    setParam({...param,query:query})
}
  return (
    <View>
        <View style={[styles.pickers]}>
          <OaPicker placeholder='审批状态' items={dictWithLabel(dictList['flowStatus'])} onChangeText={text=>{
            setParam({ ...param, example: { ...param.example, instanceStatus: text } })
          }}></OaPicker>
          <OaPicker placeholder='紧急程度' items={dictWithLabel(dictList['urgencyDegree'])} onChangeText={text=>{
            setParam({ ...param, example: { ...param.example, urgencyDegree: text } })
          }}></OaPicker>
          <OaPicker placeholder='事项类型' items={dictWithLabel(dictList['partyLeaveType'])} onChangeText={text=>{
            eventType = text;
            let query = []
            query.push({
              fieldName:'type',
              value:text,
              operator:'EQ'
            })
            setParam({...param,query:query})
          }}></OaPicker>
      </View>

      {url != '' && <MyListView
        style={styles.flatListBox}
        renderItem={renderItem}
        separatorStyle={styles.separator}
        param={param}
        setParam={setParam}
        requsetUrl={url}

      ></MyListView>}

    </View>
  )
}


export default PartyOrgApproval;


const styles = StyleSheet.create({
  flatListBox: {
    height: Dimensions.get('window').height - 270
  },
  item: {
    backgroundColor: 'white',
    padding: 20,
    height: 120
  },
  titleBox: {
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: '#101010'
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
  urgency: {

  },
  priority: {

  },


  separator: {
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA'
  },
  pick: {
    width: Dimensions.get('window').width / 4,
    fontSize: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  pickers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    marginBottom: 5
  },
  word: {
    fontSize: 14,
    color: '#7B7B7B'
  }
});
