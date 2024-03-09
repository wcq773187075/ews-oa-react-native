import React, { useState, useEffect } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { apiPost } from '../../../../request/http';
import BottomLine from '../../../component/BottomLine';
import { dictWithLabel, getDictName, getDictValueList, transLabel } from '../../../../request/api/dict';
import Api from '../../../../request/api/Api';
import SearchInput from '../../../component/SearchInput';
import Toast from 'react-native-toast-hybrid';
import { getColor } from '../../../../request/api/colorSet';
import OaPicker from '../../../component/OaPicker';
import MyListView from '../../../component/MyListView';

const MyInitiated = ({ navigation }) => {
  const Item = ({ title }) => {
    const color = getColor(title, dictList);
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
            <Text style={{ fontSize: 14, color: color.stateColor }}>{getDictName(dictList['flowStatus'], title.processVars.flowStatus)}</Text>
          </View>
        </View>

      </View>
    );
  }
  const [dictList, setDictList] = useState([]);
  const [inputValue, setInputValue] = useState('')
  // const [page, setPage]=useState(1)
  let page = 1;
  let eventType = ''
  const [example, setExample] = useState({
    instanceStatus: '',//审批状态
    urgencyDegree: '',//紧急程度      
    category: 'hdqj'
  })
  const [param,setParam] = useState({
    page: page,
    size: 10,
    query: [{
      fieldName: 'type',
      value: null,
      operator: 'LIKE'
    }, {
      fieldName: 'itemTitle',
      value: null,
      operator: 'LIKE'
    }],
    example: example,
    sorters: [{
      property: 'created',
      direction: 'ASC'
    }]
  })
  const getDict = async () => {
    const dicts = await getDictValueList(['partyLeaveType', 'flowStatus', 'urgencyDegree'])
    setDictList(dicts);
  }

  useFocusEffect(
    React.useCallback(() => {
      getDict();
      setParam({...param})
      // 返回一个清理函数，这里不需要所以返回空函数
      return () => { };
    }, [])
  )
  // 传入路由名称，跳转
  const navigationGo = (id, taskId) => {
    navigation.navigate('ApplyInfo', {
      id: id,
      taskId: taskId == null ? '' : taskId,
      category: 'hdqj',
      title: '党务活动请假申请',
      backPath: 'OrgLeave',
    })
  };
  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => { navigationGo(item.id, item.taskId) }}><Item title={item} /></TouchableOpacity>
  );
  const toSearch = (title) => {
    let query=[];
    if (eventType) {
      query.push({
        fieldName:'type',
        value:eventType,
        operator:'LIKE'
      })
    }

    if (title) {
      query.push({
        fieldName:'itemTitle',
        value:title,
        operator:'LIKE'
      })
    }
    setParam({...param,query:query})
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

        ></SearchInput>
      </View>
      <View style={[styles.pickers, Platform.OS == 'ios' && { paddingVertical: 0 }]}>
        <OaPicker placeholder='审批状态' items={dictWithLabel(dictList['flowStatus'])} onChangeText={text => {
          setParam({...param,example:{...param.example,instanceStatus: text}})
        }}></OaPicker>
        <OaPicker placeholder='紧急程度' items={dictWithLabel(dictList['urgencyDegree'])} onChangeText={text => {
          setParam({...param,example:{...param.example,urgencyDegree: text}})
        }}></OaPicker>
        <OaPicker placeholder='事项类型' items={dictWithLabel(dictList['partyLeaveType'])} onChangeText={text => {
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

      <MyListView
      requsetUrl={Api.flow.myProcess}
      renderItem={renderItem}
      style={{marginBottom:125}}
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
    justifyContent: 'space-between',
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
