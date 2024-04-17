import React, { useContext, useEffect, useState } from 'react'
import { View, FlatList, StyleSheet, Text, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import Api from '../../../request/api/Api';
import { dictWithLabel, getDictName, getDictValueList } from '../../../request/api/dict';
import { getColor } from '../../../request/api/colorSet';
import OaPicker from '../OaPicker';
import MyListView from '../MyListView';
import { MyApprovalSearchContext } from './MyApproval';

/**
 * 审批列表 
 * 
 * @param route 路由
 *  @param navigation 导航
 *  @param typeName 申请名称
 *  @param dictName 字典项
 *  @param route 路由
 * 
 */
const Approval = ({ route, navigation}) => {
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
  const [url, setUrl] = useState('')
  const [param, setParam] = useState({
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
  })

  const { inputStr } = useContext(MyApprovalSearchContext);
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
      toSearch(inputStr)
  }, [inputStr])
  const getDict = async () => {

    const dicts = await getDictValueList(["urgencyDegree", "flowStatus", dictName])
    setDictList(dicts);
  }
  const toSearch = (title) => {
    let query = [];
    if (title) {
      query.push({
        fieldName: seachFiled,
        value: title,
        operator: 'LIKE'
      })
    }
    setParam({ ...param, query: query })

  }


  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => {
      tabType = route.params.title;
      if (tabType == '待处理') {
        navigation.navigate('ApplyInfo', {
          id: item.id,
          taskId: item.taskId,
          category: typeCode,
          title: typeName,
          backPath: 'NoonBreakMyApproval',
          showBtns: ['refuse', 'agree']
        })
      } else {
        navigation.navigate('ApplyInfo', {
          id: item.id,
          taskId: item.taskId,
          category: typeCode,
          title: typeName,
          backPath: 'NoonBreakMyApproval',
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
{/*         
        disabled={dictList[dictName]?dictList[dictName].length==0:true} */}
       <OaPicker placeholder='事项类型' items={dictWithLabel(dictList[dictName])} disabled={true} onChangeText={text => {
          setParam({ ...param, example: { ...param.example, applyType: text } })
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
export default Approval;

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
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: 'white',
    marginBottom: 5,
    marginTop: 10
  },
  word: {
    fontSize: 14,
    color: '#7B7B7B'
  }
});
