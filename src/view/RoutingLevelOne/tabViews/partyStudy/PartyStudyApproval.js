import React, { useContext, useEffect, useState } from 'react'
import { View, FlatList, StyleSheet, Text, Dimensions, TouchableOpacity } from 'react-native';
import Api from '../../../../request/api/Api';
import { dictWithLabel, getDictName, getDictValueList } from '../../../../request/api/dict';
import { useFocusEffect } from '@react-navigation/native';
import { getColor } from '../../../../request/api/colorSet';
import OaPicker from '../../../component/OaPicker';
import MyListView from '../../../component/MyListView';
import { PartyStudyMyApprovalSearchContext } from './PartyStudyMyApproval';

const PartyStudyApproval = ({ route, navigation }) => {

  const Item = ({ title }) => {
    const color = getColor(title,dictList);
    return (
      <View style={styles.item}>
        <View style={styles.titleBox}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.itemTitle}</Text>
          <View style={[{ backgroundColor: color.degreeBgColor, justifyContent: 'center', paddingHorizontal: 5, borderRadius: 15 }]}>
            <Text style={[{ color: color.degreeColor, fontSize: 12, textAlign: 'center' }]} >{color.degreeTip}</Text>
          </View>
        </View>
        <View style={styles.view}>
          <Text style={styles.word}>学习类型：{getDictName(dictList['partyStudyType'], title.processVars.type)}</Text>
          <View style={styles.content}>
              <Text style={styles.word}>上报时间：{title.created}</Text>
              <Text style={{fontSize:14, color:color.stateColor}}>{getDictName(dictList['flowStatus'],title.processVars.flowStatus)}</Text>
          </View>
        </View>
  
      </View>
    );
  }

  const [dictList, setDictList] = useState([]);
  const [inputValue, setInputValue] = useState('')
  const [url,setUrl] = useState('')
  let studyType = '';
  let tabType = ''
  const [param,setParam] =useState({
    page: 1,
    size: 10,
    query: [{
      fieldName:'type',
      value:null,
      operator:'LIKE'
    },{
      fieldName:'itemTitle',
      value:null,
      operator:'LIKE'
    }],
    example: {
      instanceStatus: '',//审批状态
      category: 'xxsb',//事项类型
      urgencyDegree: '',//紧急程度      
    }
  })

  const { inputStr } = useContext(PartyStudyMyApprovalSearchContext);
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
    if(route.params){
        // const inputStr  = route.params.inputStr;
        console.log('子页面收到的：', inputStr)
        toSearch(inputStr)
    }    
  },[inputStr])

  const getDict = async () => {
    
    const dicts = await getDictValueList(["partyStudyType", "urgencyDegree", "flowStatus"])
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
        page: 1,
        size: 10,
        query: [{
          fieldName:'type',
          value:null,
          operator:'LIKE'
        },{
          fieldName:'itemTitle',
          value:null,
          operator:'LIKE'
        }],
        example: {
          instanceStatus: '',//审批状态
          category: 'xxsb',//事项类型
          urgencyDegree: '',//紧急程度      
        }
      })
      // 返回一个清理函数，这里不需要所以返回空函数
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
          category: 'xxsb',
          title: '学习上报',
          backPath: 'PartyStudyMyApproval',
          showBtns:['refuse','agree']
        })
      }else{
        navigation.navigate('ApplyInfo', {
          id: item.id,
          taskId: item.taskId,
          category: 'xxsb',
          title: '学习上报',
          backPath: 'PartyStudyMyApproval',
        })
      }
    }} >
      <Item title={item} />
    </TouchableOpacity>
  );
  const toSearch = (title) => {
    let query=[];
    if(studyType) {
      query.push({
        fieldName: 'type',
        value: studyType,
        operator: 'LIKE'
      })
    }
    if (inputStr) {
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
          <OaPicker placeholder='事项类型' items={dictWithLabel(dictList['partyStudyType'])} onChangeText={text=>{
            studyType = text;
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


export default PartyStudyApproval;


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
