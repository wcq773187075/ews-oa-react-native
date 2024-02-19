import React, {useState, useEffect} from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar,Alert, TextInput,Dimensions,ActivityIndicator,TouchableOpacity, Platform } from 'react-native';
import { dictWithLabel, getDictName,getDictValueList } from '../../../request/api/dict';
import BottomLine from '../../component/BottomLine';
import { apiPost } from '../../../request/http';
import Api from '../../../request/api/Api';
import { useFocusEffect } from '@react-navigation/native';
import PickerItem from '../../component/PickerItem';


  const submitTime = [
    { label: '全部', value: 'all' },
    { label: '近七日', value: 'seven' },
    { label: '近30天', value: '近30天' },
  ];
const MyInitiated =({navigation})=>{
  const Item = ({ title }) => {
    let degreeTip = ''
    let degreeColor = ''
    let degreeBgColor = ''
    let stateColor = '#FF7E00'
    const degree = getDictName(dictList['urgencyDegree'], title.urgencyDegree)
    if (degree === '紧急') {
      degreeTip = '紧急'
      degreeColor = ' rgba(255,32,32,1)'
      degreeBgColor = 'rgba(255,234,234,1)'
    } else if (degree === '优先') {
      degreeTip = '优先'
      degreeColor = 'rgba(255,126,0,1)'
      degreeBgColor = 'rgba(255,244,224,1)'
    } else {
      degreeTip = '正常'
      degreeColor = '#48ADFD'
      degreeBgColor = '#E0E8FC'
    }
    if(title.status=='已通过'||title.status=='已拒绝') {
      stateColor = '#7B7B7B'
  }
    return (
      <View style={styles.item}>
        <View style={styles.titleBox}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.itemTitle}</Text>
          <Text style={[{ color: degreeColor, backgroundColor: degreeBgColor }, styles.degree]} > {degreeTip}  </Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.word}>申请类型：{getDictName(dictList['applyType'], title.processVars.applyType)}</Text>
          <View style={styles.content}>
              <Text style={styles.word}>创建时间：{title.created}</Text>
              <Text style={{fontSize:14, color:stateColor}}>{getDictName(dictList['flowStatus'],title.processVars.flowStatus)}</Text>
          </View>
        </View>
  
      </View>
    );
  }
  const [dictList, setDictList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMoreData,setHasMoreData] = useState(true)
  const [resultData, setResultData] = useState([])
  const [inputValue,setInputValue]=useState('')
  const [page, setPage]=useState(1)
  let eventType = ''
  const [example,setExample]=useState({
    instanceStatus: '',//审批状态
    urgencyDegree: '',//紧急程度      
    category:'xjsq'
  })
  const [param,setParam]=useState({
    page:page,
    size:5,
    query:[],
    example:example,
    sorters:[{
      property:'urgencyDegree',
      direction: 'DESC'
    }]
  })
  const listRequest=(type)=>{
    apiPost(Api.flow.myProcess, param).then((res)=>{
      if(res.data.success){
        if(type) {
          const finalData = resultData.concat(res.data.data.result)
          if(finalData.length<5) setHasMoreData(false)
          setResultData((old)=>{return finalData;});
        } else{
          if(res.data.data.total>5) {setHasMoreData(true)}else{setHasMoreData(false)}
          setResultData((old)=>{return res.data.data.result;});
        }
      } else{
        Alert.alert("信息获取异常")
      }
    })  
  }
  const getDict = async () => {
    const dicts = await getDictValueList(['partyLeaveType','flowStatus','applyType','urgencyDegree'])
    setDictList(dicts);
  }
  
  useFocusEffect(
    React.useCallback(() => {
      getDict();
      listRequest();
      // 返回一个清理函数，这里不需要所以返回空函数
      return () => {};
    }, [])
  )
  // 传入路由名称，跳转
  const navigationGo = (id,taskId) => {
    navigation.navigate('ApplyInfo', {
      id: id,
      taskId: taskId==null?'':taskId,
      category: 'xjsq',
      title: '学籍申请',
      backPath: 'SchoolStatusApply',
    })
  };
  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={()=>{navigationGo(item.id, item.taskId)}}><Item title={item} /></TouchableOpacity>
  );
  const loadData=()=> {
    setLoading(true);
    setPage((old)=>{return 1;});
    setParam((old)=>{old.page=1;return old;})
    listRequest(false);
    setLoading(false)
    setHasMoreData(true)
  }
  const toSearch = (title)=>{
    console.log('--------------------------'+eventType)
    setParam((old)=>{
      if(eventType) {
        old.query.push({
          fieldName:'applyType',
          value:eventType,
          operator:'EQ'
        })
      }else{old.query = []}
      return old;
    })
    if(title!=''){
      setParam((old)=>{
        old.query.push({
          fieldName:'itemTitle',
          value:title,
          operator:'LIKE'
        })
        old.page=1;
        return old;
      })
    } else{
      setParam((old)=>{
        old.page=1;
        return old;
      })
    }
    listRequest(false);
  };

  
const renderLoadMoreView = () => {
    return (
      <View>
        {/* 加载更多 */}
        <View style={[{ alignItems: 'center' }, { display: hasMoreData&&loadingMore ? 'flex' : 'none' }]} >
          <ActivityIndicator
            style={styles.indicator}
            size={"small"}
            color={"#999"}
            animating={true}
          />
          <Text>加载更多...</Text>
        </View>
        {/* 没有更多了 */}
        <BottomLine hasMoreData={hasMoreData} />
      </View>
    )

  };

  const loadMoreData = () => {
    if(hasMoreData){
      setLoadingMore(true)
      param.page=page+1;
      listRequest(true);
      setLoadingMore(false)
      setHasMoreData(false)
    }
  }
  return (
      <View>
        <View style={{backgroundColor:'white', marginBottom:10}}>
          <TextInput placeholder='搜索'
              style={styles.input}
              clearButtonMode='while-editing'
              returnKeyType='search'
              underlineColorAndroid='transparent'// 下划线透明
              onChangeText={(val) => {
                setInputValue(val);
                toSearch(val)
              }
              }
              onSubmitEditing={() => {
                toSearch(inputValue);
              }}
          />
        </View>
        <View style={[styles.pickers,Platform.OS=='ios'&&{paddingVertical:15}]}>
          <PickerItem list={dictWithLabel(dictList['flowStatus'])} label='审批状态' placeholder='审批状态' onChangeText={text => {
              setExample((old)=>{old.instanceStatus=text;return old;});
              setParam((old)=>{old.example=example;
                return old;
              }); 
              toSearch()
            }}></PickerItem>
          <PickerItem list={dictWithLabel(dictList['urgencyDegree'])} label='紧急程度' placeholder='紧急程度' onChangeText={text => {
            setExample((old)=>{old.urgencyDegree=text;return old;});
            setParam((old)=>{old.example=example;
              return old;
            });
            toSearch()
          }}></PickerItem>
          <PickerItem list={dictWithLabel(dictList['applyType'])} label='事项类型' placeholder='事项类型' onChangeText={text => {
            eventType = text;
            toSearch()
          }}></PickerItem>
        </View>
        
          <FlatList style={{marginBottom:150}}
              data={resultData}
              renderItem={renderItem}
              keyExtractor={item => item.id}
              ItemSeparatorComponent={() => {
                return <View style={{backgroundColor:'white'}}><View style={styles.separator}></View></View>
              }}
              //下拉刷新
              refreshing={loading}
              onRefresh={() => {
                  loadData();
              }}
              //上拉加载
              ListFooterComponent={() => renderLoadMoreView()}
              onEndReached={() => loadMoreData()}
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