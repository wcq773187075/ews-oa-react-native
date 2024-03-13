import React, { useContext, useEffect, useState } from 'react'
import { View, FlatList, StyleSheet, Text,  Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Api from '../../../request/api/Api';
import BottomLine from '../../component/BottomLine';
import { dictWithLabel, getDictName, getDictValueList } from '../../../request/api/dict';
import { apiPost } from '../../../request/http';
import Toast from 'react-native-toast-hybrid';
import { getColor } from '../../../request/api/colorSet';
import OaPicker from '../../component/OaPicker';
import NoData from '../../component/NoData';
import MyListView from '../../component/MyListView';
import { SchoolStatusMyApprovalSearchContext } from './SchoolStatusMyApproval';

const SchoolStatusApproval = ({ route, navigation }) => {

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
          <Text style={styles.word}>申请类型：{getDictName(dictList['applyType'], title.processVars.applyType)}</Text>
          <View style={styles.content}>
            <Text style={styles.word}>申请时间：{title.created}</Text>
            <Text style={{ fontSize: 14, color: color.stateColor }}>{getDictName(dictList['flowStatus'], title.processVars.flowStatus)}</Text>
          </View>
        </View>

      </View>
    );
  }

  const [dictList, setDictList] = useState([]);
  const [url, setUrl] = useState('')
  const [param, setParam] = useState({
    page: 1,
    size: 10,
    query: [{
      fieldName: 'itemTitle',
      value: null,
      operator: 'LIKE'
    }],
    example: {
      instanceStatus: '',//审批状态
      urgencyDegree: '',//紧急程度
      category: 'xjsq'
    },
    sorters: [{
      property: 'created',
      direction: 'DESC'
    }]
  })

  const { inputStr } = useContext(SchoolStatusMyApprovalSearchContext);
  useEffect(() => {
    getDict();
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
    console.log(11111, route.params);
    // if (route.params) {
      // const inputStr  = route.params.inputStr;
      console.log('子页面收到的：', inputStr)
      toSearch(inputStr)
    // }
  }, [inputStr])
  const getDict = async () => {

    const dicts = await getDictValueList(["applyType", "urgencyDegree", "flowStatus"])
    setDictList(dicts);
  }

  // useEffect(() => {
  //   tabType = route.params.title;
  //   getDict();
  //   listRequest();
  // }, [])
  // useFocusEffect(
  //   React.useCallback(() => {
  //     tabType = route.params.title;
  //     let url = '';
  //     if (tabType == '待处理') {
  //       url = Api.todo.list;
  //     } else if (tabType == '已处理') {
  //       url = Api.todo.listComplete;
  //     } else if (tabType == '抄送我') {
  //       url = Api.todo.listCopy;
  //     }
  //     setUrl(url);
  //     getDict();
  //     setParam({
  //       page: 1,
  //       size: 10,
  //       query: [{
  //         fieldName: 'itemTitle',
  //         value: null,
  //         operator: 'LIKE'
  //       }],
  //       example: {
  //         instanceStatus: '',//审批状态
  //         urgencyDegree: '',//紧急程度
  //         category: 'wxwc'
  //       },
  //       sorters: [{
  //         property: 'created',
  //         direction: 'DESC'
  //       }]
  //     })
  //     // 返回一个清理函数，这里不需要所以返回空函数
  //     return () => { };
  //   }, [])
  // )

  const toSearch = (title) => {
    let query = [];
    if (title) {
      query.push({
        fieldName: 'itemTitle',
        value: title,
        operator: 'LIKE'
      })
    }
    setParam({ ...param, query: query })

  }

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => {
      tabType = route.params.title;
      if(tabType==='待处理'){
        navigation.navigate('ApplyInfo', {
          id: item.id,
          taskId: item.taskId,
          category: 'xjsq',
          title: '学籍申请',
          backPath: 'SchoolStatusMyApproval',
          showBtns:['refuse','agree']
        })
      }else{
        navigation.navigate('ApplyInfo', {
          id: item.id,
          taskId: item.taskId,
          category: 'xjsq',
          title: '学籍申请',
          backPath: 'SchoolStatusMyApproval',
        })
      }
    }} >
      <Item title={item} />
    </TouchableOpacity>
  );

  return (
    <View>
      <View style={[styles.pickers]}>
        <OaPicker placeholder='审批状态' items={dictWithLabel(dictList['flowStatus'])} onChangeText={text => {

          setParam({ ...param, example: { ...param.example, instanceStatus: text } })
          // param.example = example;
          // toSearch(inputValue)
        }}></OaPicker>
        <OaPicker placeholder='紧急程度' items={dictWithLabel(dictList['urgencyDegree'])} onChangeText={text => {
          setParam({ ...param, example: { ...param.example, urgencyDegree: text } })
        }}></OaPicker>
        <OaPicker placeholder='事项类型' items={dictWithLabel(dictList['noonBreakType'])} onChangeText={text => {
          setParam({ ...param, example: { ...param.example, category: text } })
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

export default SchoolStatusApproval;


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
