import React, {useState} from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar,Alert, TextInput,Dimensions,ActivityIndicator,TouchableOpacity } from 'react-native';
import {apiGet, apiPost} from '../../../../request/http';
import BottomLine from '../../../component/BottomLine';
import { dictWithLabel, getDictName,getDictValueList, transLabel } from '../../../../request/api/dict';
import Api from '../../../../request/api/Api';
import PickerItem from '../../../component/PickerItem';
import { useFocusEffect } from '@react-navigation/native';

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
          <Text style={styles.word}>学习类型：{getDictName(dictList['partyStudyType'], title.processVars.type)}</Text>
          <View style={styles.content}>
              <Text style={styles.word}>上报时间：{title.created}</Text>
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
  // const [studyType, setStudyType] = useState('')
  let studyType = '';
  const [example,setExample]=useState({
    instanceStatus: '',//审批状态
    urgencyDegree: '',//紧急程度      
    category:'xxsb'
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
    console.log('ooooooooooooooooooooooooo'+JSON.stringify(param))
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
    const dicts = await getDictValueList(['partyStudyType','flowStatus','urgencyDegree'])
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
  const navigationGo = (id, taskId) => {
    navigation.navigate('ApplyInfo', {
      id: id,
      taskId: taskId==null?'':taskId,
      category: 'xxsb',
      title: '党务学习',
      backPath: 'StudyReport',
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
  }
  const toSearch = (title)=>{
    console.log('000000000000'+studyType)
    setParam((old)=>{
      if(studyType) {
        old.query.push({
          fieldName:'type',
          value:studyType,
          operator:'LIKE'
        })
      }else{old.query = []}
      return old;
    })
    if(title){
      console.log(11111111111111)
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
      console.log(2222222222)
      setParam((old)=>{
        // old.query = []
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
            console.log('ppppppppppppp'+text)
            setExample((old)=>{old.urgencyDegree=text;return old;});
            setParam((old)=>{old.example=example;
              return old;
            });
            toSearch()
          }}></PickerItem>
          <PickerItem list={dictWithLabel(dictList['partyStudyType'])} label='事项类型' placeholder='事项类型' onChangeText={text => {
            studyType = text;
            console.log('333333333333333333'+studyType)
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