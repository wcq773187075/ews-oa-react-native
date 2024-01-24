// 考勤管理-我发起的
// 代办事项-列表
import React, {useDeferredValue, useEffect, useState} from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  StatusBar,
  Alert,
  TextInput,
  Dimensions,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import BottomLine from '../../../component/BottomLine';
import {getManagementList} from '../../../../request/api/attendanceManagement';
import {getDictValueList, getDictLabel} from '../../../../request/api/dict';


const submitTime = [
  {label: '全部', value: '全部'},
  {label: '近七日', value: '近七日'},
  {label: '近30天', value: '近30天'},
];

// 选择器包装
const PickerItem = ({title, key, dataSource, setSearchFilter}) => {
  const placeholder = {
    label: title,
    value: null,
    color: '#9EA0A4',
  };

  return (
    <View style={styles.pick}>
      <RNPickerSelect
        placeholder={placeholder}
        onValueChange={value => setSearchFilter(value)}
        useNativeAndroidPickerStyle={false}
        items={dataSource}
      />
    </View>
  );
};
// 页面主体
const AttendanceManagementInitiated = ({route, navigation}) => {
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMoreData, setHasMoreData] = useState(true);
  const [pagenation, setPagenation] = useState({
    current: 1,
    pageSize: 1,
    total: 100,
  });
  const [listData, setListData] = useState([]);
  // 字典
  const [DictOptions, setDictOptions] = useState({
    urgencyDegreeDict: [], //紧急程度
    instanceStatusDict: [], //审批状态
    jxglCollectionDict: [], //事项类型
  });
  // 搜索条件
  const [searchFilter, setSearchFilter] = useState({
    instanceStatus: undefined, //审批状态
    urgencyDegree: undefined, //紧急程度
    category: undefined, //事项类型
    created: undefined, //提交时间
  });

  const renderItem = ({item}) => {
    const urgencyDegreeColorOptions = {
      0: {
        degreeTip: '紧急',
        degreeColor: 'rgba(255,32,32,1)',
        degreeBgColor: 'rgba(255,234,234,1)',
      },
      1: {
        degreeTip: '优先',
        degreeColor: 'rgba(255,126,0,1)',
        degreeBgColor: 'rgba(255,244,224,1)',
      },
      2: {
        degreeTip: '正常',
        degreeColor: '#48ADFD',
        degreeBgColor: '#E0E8FC',
      },
    };
    let urgencyDegreeColor = urgencyDegreeColorOptions[item.urgencyDegree] || {
      degreeTip: '异常',
      degreeColor: '#48ADFD',
      degreeBgColor: '#E0E8FC',
    };

    return (
      <TouchableOpacity
        onPress={() => {
          navigation.navigate('NoonBreakDetail', {id: item.id});
        }}>
        <View style={stylesRenderItem.item}>
          {/* 头部 */}
          <View style={stylesRenderItem.titleBox}>
            <Text
              style={stylesRenderItem.title}
              numberOfLines={1}
              ellipsizeMode="tail">
              {item.itemTitle}
            </Text>
            <Text
              style={[
                {
                  color: urgencyDegreeColor.degreeColor,
                  backgroundColor: urgencyDegreeColor.degreeBgColor,
                },
                stylesRenderItem.degree,
              ]}>
              {' '}
              {urgencyDegreeColor.degreeTip}{' '}
            </Text>
          </View>
          {/* 底部 */}
          <View style={stylesRenderItem.view}>
            <Text numberOfLines={1} ellipsizeMode="tail">
              申请类型：
              {item.category}
            </Text>
            <View style={stylesRenderItem.content}>
              <Text numberOfLines={1} ellipsizeMode="tail">
                申请时间：{item.created}
              </Text>
              <Text style={{color: '#FF7E00', fontSize: 14}}>
                {item.instanceStatus}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const toSearch = keyword => {
    Alert.alert(keyword);
  };
  const renderLoadMoreView = () => {
    return (
      <View>
        {/* 加载更多 */}
        <View
          style={[
            {alignItems: 'center'},
            {display: hasMoreData && loadingMore ? 'flex' : 'none'},
          ]}>
          <ActivityIndicator
            style={styles.indicator}
            size={'small'}
            color={'#999'}
            animating={true}
          />
          <Text>加载更多...</Text>
        </View>
        {/* 没有更多了 */}
        <BottomLine hasMoreData={hasMoreData} />
      </View>
    );
  };

  /**
   * 初始化页面，根据路由参数请求处理数据
   */
  const initDict = async () => {
    const dictValueList = await getDictValueList([
      'urgencyDegree',
      'flowStatus',
      'jxglCollection',
    ]);
    Object.keys(dictValueList).forEach(item => {
      dictValueList[item].forEach(dictItem => [
        (dictItem.label = dictItem.name),
      ]);
    });
    setDictOptions({
      ...DictOptions,
      instanceStatusDict: dictValueList['flowStatus'],
      urgencyDegreeDict: dictValueList['urgencyDegree'],
      jxglCollectionDict: dictValueList['jxglCollection'],
    });
  };

   /**
   * 监听筛选条件变化，做请求
   */
   useEffect(() => {
    // 在变化时执行的操作
    console.log('属性变化了：', searchFilter);
    getList()
    // 这里可以执行其他操作
  }, [searchFilter]);
  /**
   * 生成请求参数
   */
  const generateRequestParams = () => {
    let query = []
    // 审批状态
    if(searchFilter.instanceStatus){
      query.push({
        fieldName: 'instanceStatus',
        operator: 'EQ',
        value: searchFilter.instanceStatus,
      })
    }
    // 紧急程度
    if(searchFilter.urgencyDegree){
      query.push({
        fieldName: 'urgencyDegree',
        operator: 'EQ',
        value: searchFilter.urgencyDegree,
      })
    }
    // 事项类型
    if(searchFilter.urgencyDegree){
      console.log('有了数值');
      query.push({
        fieldName: 'category',
        operator: 'EQ',
        value: searchFilter.urgencyDegree,
      })
    }else{
      console.log('没有数值');

      let urgencyDegreeValue = DictOptions.jxglCollectionDict.map(item=>{
        return item.value
      }).join(',')
      query.push({
        fieldName: 'category',
        operator: 'IN',
        value: urgencyDegreeValue,
      })
    }


    let params = {
      page: pagenation.current,
      size: pagenation.pageSize,
      query,
    };
    console.log(params);

    return params;
  };


  
  /**
   * 获取列表数据
   */
  const getList = async () => {
    let params = generateRequestParams();
    const res = await getManagementList(params);
    if (res.data.success) {
      setListData([...listData, ...res.data.data.result]);
      setPagenation({...pagenation, total: res.data.data.total});
    } else {
      Alert.alert('提示', res.data.msg);
    }
  };

  /**
   * 初始化页面
   */
  const init = async () => {
    await initDict();
    getList();
  };

  /**
   * 选择人员返回页面时，获取人员数据
   */
  useEffect(() => {
    // 页面初始化
    init();
  }, []);

  return (
    <View>
      {/* 搜索 */}
      <View style={styles.search}>
        <TextInput
          placeholder="搜索"
          style={styles.input}
          clearButtonMode="while-editing"
          returnKeyType="search"
          underlineColorAndroid="transparent" // 下划线透明
          onSubmitEditing={() => {
            toSearch('abcd');
          }}></TextInput>
      </View>
      {/* 顶部过滤 */}
      <View style={styles.pickers}>
        <PickerItem
          setSearchFilter={value => {
            setSearchFilter({...searchFilter, instanceStatus: value});
          }}
          dataSource={DictOptions.instanceStatusDict}
          title="审批状态"></PickerItem>
        <PickerItem
          setSearchFilter={value => {
            setSearchFilter({...searchFilter, urgencyDegree: value});
          }}
          dataSource={DictOptions.urgencyDegreeDict}
          title="紧急程度"></PickerItem>
        <PickerItem
          setSearchFilter={value => {
            setSearchFilter({...searchFilter, category: value});
          }}
          dataSource={DictOptions.jxglCollectionDict}
          title="事项类型"></PickerItem>
        <PickerItem
          setSearchFilter={value => {
            setSearchFilter({...searchFilter, created: value});
          }}
          dataSource={submitTime}
          title="提交时间"></PickerItem>
      </View>
      {/* 列表 */}
      <FlatList
        style={styles.flatListBox}
        data={listData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => {
          return <View style={styles.separator}></View>;
        }}
        //上拉加载
        ListFooterComponent={() => renderLoadMoreView()}
        onEndReached={() => loadMoreData()}
      />
    </View>
  );
};

export default AttendanceManagementInitiated;

const styles = StyleSheet.create({
  search: {
    backgroundColor: 'white',
    marginBottom: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    height: 45,
    borderColor: '#F0F0F0',
    borderWidth: 2,
    padding: 5,
    margin: 16,
    fontSize: 16,
    flex: 1,
  },
  flatListBox: {
    height: Dimensions.get('window').height - 270,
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
  },
  pickers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    marginBottom: 1,
    padding: 5,
  },
  word: {
    fontSize: 14,
    color: '#7B7B7B',
  },
});

const stylesRenderItem = StyleSheet.create({
  item: {
    backgroundColor: 'white',
    padding: 20,
    height: 120,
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
    width: 38,
    height: 19,
    fontSize: 12,
    borderRadius: 12,
    display: 'flex',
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
});
