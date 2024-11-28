// 代办事项-列表
import React, {useContext, useEffect, useRef, useState} from 'react';
import {
  View,
  StyleSheet,
  Text,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import {
  dictWithLabel,
  getDictName,
  getDictValueList,
} from '../../request/api/dict';
import Api from '../../request/api/Api';
import PickerItem from '../component/PickerItem';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import MyListView from '../component/MyListView';
import {ToDoListSearchContext} from '../RoutingLevelOne/stackViews/ToDoList';
import {SafeAreaView} from 'react-native-safe-area-context';
import {tr} from 'date-fns/locale';
import {apiPost, apiGet} from '../../request/http';

const MyToDoList = ({route, navigation}) => {
  const Item = ({title}) => {
    let degreeTip = '';
    let degreeColor = '';
    let degreeBgColor = '';
    let flowStatus = '';
    let flowStatusColor = '';

    degreeTip = getDictName(dictList['urgencyDegree'], title.urgencyDegree);
    if (title.urgencyDegree === '0') {
      degreeColor = ' rgba(255,32,32,1)';
      degreeBgColor = 'rgba(255,234,234,1)';
    } else if (title.degree === '1') {
      degreeColor = 'rgba(255,126,0,1)';
      degreeBgColor = 'rgba(255,244,224,1)';
    } else {
      degreeColor = '#48ADFD';
      degreeBgColor = '#E0E8FC';
    }

    flowStatus = getDictName(dictList['flowStatus'], title.instanceStatus);
    if (title.instanceStatus === '0') {
      // 已退回
      flowStatusColor = '#007FFF';
    } else if (title.instanceStatus === '1') {
      // 审批中
      flowStatusColor = '#FF7E00';
    } else if (title.instanceStatus === '2') {
      // 已完成
      flowStatusColor = '#08B023';
    } else if (title.instanceStatus === '3') {
      // 已取消
      flowStatusColor = '#666666';
    } else if (title.instanceStatus === '4') {
      // 已拒绝
      flowStatusColor = '#FF2525';
    } else {
      flowStatusColor = '#FF7E00';
    }

    return (
      <View style={styles.item}>
        <View style={styles.titleBox}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
            {title.itemTitle}
          </Text>
          {/* {degreeTip&&<View style={[{ backgroundColor: degreeBgColor, justifyContent: 'center', paddingHorizontal: 5, borderRadius: 15 }]}>
            <Text style={[{ color: degreeColor, fontSize: 12, textAlign: 'center' }]} >{degreeTip}</Text>
          </View>} */}
        </View>
        <View style={styles.view}>
          <Text numberOfLines={1} style={{color: '#888'}} ellipsizeMode="tail">
            事项类型：{getDictName(dictList['flowType'], title.category)}
          </Text>

          <View style={styles.content}>
            <Text style={{color: '#888'}}>申请时间：{title.created}</Text>
            <Text style={{color: flowStatusColor, fontSize: 14}}>
              {flowStatus}
            </Text>
          </View>
        </View>
      </View>
    );
  };
  const [dictList, setDictList] = useState([]);
  const [param, setParam] = useState({
    page: 1,
    size: 10,
    query: [],
    sorters: [
      {
        property: 'created',
        direction: 'DESC',
      },
    ],
    example: {
      itemTitle: '', //标题
      instanceStatus: '', //审批状态
      category: '', //事项类型
      urgencyDegree: '', //紧急程度
    },
  });

  const {inputStr} = useContext(ToDoListSearchContext);

  useEffect(() => {
    let params = {...param, example: {...param.example, itemTitle: inputStr}};
    setParam(params);
    paramsRef.current = params;
    console.log('input', inputStr);
  }, [inputStr]);

  const getDict = async () => {
    const dicts = await getDictValueList([
      'flowType',
      'urgencyDegree',
      'flowStatus',
    ]);

    const filterType = await apiGet('flow/group/findAllCategory');
    if (filterType.data.success) {
      dicts.flowType = filterType.data.data.map(item => {
        return {
          name: item.title,
          value: item.groupCode,
          id: item.id,
        };
      });
    }

    setDictList(dicts);
  };

  useEffect(() => {
    getDict();
  }, []);

  const paramsRef = useRef({
    page: 1,
    size: 10,
    query: [],
    sorters: [
      {
        property: 'created',
        direction: 'DESC',
      },
    ],
    example: {
      itemTitle: '', //标题
      instanceStatus: '', //审批状态
      category: '', //事项类型
      urgencyDegree: '', //紧急程度
    },
  });
  useFocusEffect(
    React.useCallback(() => {
      reloadData();
      // setReload(false);
      // 返回一个清理函数，这里不需要所以返回空函数
      return () => {};
    }, []),
  );
  const reloadData = () => {
    console.log(paramsRef.current);
    setParam({
      ...paramsRef.current,
      example: {...paramsRef.current.example, id: null},
    });
    console.log('useFocusEffect');
  };

  const renderItem = ({item}) => (
    <TouchableOpacity
      onPress={() => {
        console.log(JSON.stringify(item));
        if (item.processVars.processType == 'finance') {
          navigation.navigate('ApplyInfoFinance', {
            id: item.id,
            taskId: item.taskId,
            category: 'hdqj',
            title: '请假申请',
            backPath: 'ToDoList',
            pageType: 'detail',
            showBtns: ['refuse', 'agree','pay'],
          });
        } else {
          navigation.navigate('ApplyInfo', {
            id: item.id,
            taskId: item.taskId,
            multiType: item.multiType,
            category: 'hdqj',
            title: '请假申请',
            backPath: 'ToDoList',
            pageType: 'detail',
            showBtns: ['refuse', 'agree'],
          });
        }
        // console.log("id:"+item.id+",taskId:"+item.taskId)
      }}>
      <Item title={item} />
    </TouchableOpacity>
  );
  return (
    <SafeAreaView edges={'bottom'}>
      {/* setParam((old) => { old.example = example; return old }) */}
      <View style={[styles.pickers]}>
        {/* setExample({ ...example, instanceStatus: text }); */}
        {/* setExample((old)=>{ old.instanceStatus=text;return old}); */}
        <PickerItem
          list={dictWithLabel(dictList['flowStatus'])}
          label="审批状态"
          content={param.example.instanceStatus}
          fontSize={14}
          placeholder="审批状态"
          onChangeText={text => {
            let params = {
              ...param,
              example: {...param.example, instanceStatus: text},
            };
            setParam(params);
            paramsRef.current = params;
            // toSearch()
          }}></PickerItem>
        <PickerItem
          list={dictWithLabel(dictList['flowType'])}
          label="事项类型"
          content={param.example.category}
          fontSize={14}
          placeholder="事项类型"
          onChangeText={text => {
            let params = {
              ...param,
              example: {...param.example, category: text},
            };
            setParam(params);
            paramsRef.current = params;

            // setExample({ ...example, category: text }); toSearch()
          }}></PickerItem>
        {/* <PickerItem list={dictWithLabel(dictList['urgencyDegree'])} label='紧急程度'   content={param.example.urgencyDegree} fontSize={14}  placeholder='紧急程度' onChangeText={text => {

           let params= {...param,example:{...param.example,urgencyDegree: text}}
           setParam(params)
           paramsRef.current=params;
        }}></PickerItem> */}
      </View>

      <MyListView
        requsetUrl={Api.todo.list}
        renderItem={renderItem}
        style={styles.flatListBox}
        separatorStyle={styles.separator}
        param={param}
        setParam={setParam}></MyListView>
    </SafeAreaView>
  );
  // -----------
};

export default MyToDoList;

const styles = StyleSheet.create({
  flatListBox: {
    marginBottom: 60,
  },
  item: {
    backgroundColor: 'white',
    padding: 20,
    // height: 120,
  },
  titleBox: {
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: '#101010',
  },
  degree: {
    height: 19,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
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
    justifyContent: 'space-between',
  },
  state: {
    textAlign: 'right',
    color: 'red',
  },
  urgency: {},
  priority: {},

  separator: {
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
  },
  pick: {
    width: Dimensions.get('window').width / 4,
    fontSize: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickers: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'white',
    marginBottom: 5,
    marginTop: 5,
  },
  word: {
    fontSize: 14,
    color: '#7B7B7B',
  },
});
