// 代办事项-列表-已处理
import React, { useContext, useEffect, useState,useRef } from 'react'
import { View,SafeAreaView, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import BottomLine from '../component/BottomLine';
import { dictWithLabel, getDictName, getDictValueList } from '../../request/api/dict';
import Api from '../../request/api/Api';
import { apiGet, apiPost } from '../../request/http';
import PickerItem from '../component/PickerItem';
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import MyListView from '../component/formDesigner/components/MyListView';
import { ToDoListSearchContext } from '../component/formDesigner/components/ToDoListComponentPage';
import Toast from 'react-native-toast-hybrid';



const SendMe = ({ route, navigation }) => {

  const Item = ({ title }) => {
    let degreeTip = ''
    let degreeColor = ''
    let degreeBgColor = ''
    let flowStatus = ''
    let flowStatusColor = ''

    degreeTip = getDictName(dictList['urgencyDegree'], title.urgencyDegree)
    if (title.urgencyDegree === '0') {
      degreeColor = ' rgba(255,32,32,1)'
      degreeBgColor = 'rgba(255,234,234,1)'
    } else if (title.degree === '1') {
      degreeColor = 'rgba(255,126,0,1)'
      degreeBgColor = 'rgba(255,244,224,1)'
    } else {
      degreeColor = '#48ADFD'
      degreeBgColor = '#E0E8FC'
    }

    flowStatus = getDictName(dictList['flowStatus'], title.instanceStatus)
    if(title.instanceStatus==='0'){
      // 已退回
      flowStatusColor='#007FFF'
    }else if(title.instanceStatus==='1'){
      // 审批中
      flowStatusColor='#FF7E00'
    }else if(title.instanceStatus==='2'){
      // 已完成
      flowStatusColor='#08B023'
    }else if(title.instanceStatus==='3'){
      // 已取消
      flowStatusColor='#666666'
    }else if(title.instanceStatus==='4'){
      // 已拒绝
      flowStatusColor='#FF2525'
    }else {
      flowStatusColor='#FF7E00'
    }


    return (
      <View style={styles.item} >
        <View style={styles.titleBox}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.itemTitle}</Text>
          {title.selected?(<View style={styles.radioOnActive}><Text style={{fontFamily: "iconfont", fontSize: 20, paddingRight: 2, paddingLeft: 2,color:'white'}} >{'\ue6cc'}</Text></View>):(<View style={styles.radioNoActive}></View>)}
        </View>
        <View style={styles.view}>
          <Text numberOfLines={1} style={{color:"#888"}} ellipsizeMode='tail'>事项类型：{getDictName(dictList['flowType'], title.category)}</Text>

          <View style={styles.content}>
            <Text style={{color:"#888"}} >办理时间：{title.handleTaskTime}</Text>
            <Text style={{ color: flowStatusColor, fontSize: 14 }}>{flowStatus}</Text>
          </View>
        </View>

      </View>
    );
  }

  const [dictList, setDictList] = useState([]);

  const paramObj={
    page: 1,
    size: 10,
    query: [],
    sorters: [
      {
        property: 'handleTaskTime',
        direction: 'DESC'
      }
    ],
    example:{ itemTitle: '',//标题
    instanceStatus: '',//审批状态
    category: '',//事项类型
    urgencyDegree: '',//紧急程度
  }
  }
  const [param, setParam] = useState(paramObj)
  const paramsRef = useRef(paramObj);


  const { inputStr } = useContext(ToDoListSearchContext);
  useEffect(()=>{
    let params = {...param,example:{...param.example,itemTitle: inputStr}};
        setParam(params)
        paramsRef.current=params;
  },[inputStr])

  const getDict = async () => {
    const dicts = await getDictValueList(["flowType", "urgencyDegree", "flowStatus"])
    const filterType = await apiGet('flow/group/findAllCategory')
        if(filterType.data.success){
            dicts.flowType = filterType.data.data.map(item=>{
              return {
                name:item.title,
                value:item.groupCode,
                id:item.id
              }
            })
        }
    setDictList(dicts);
  }

  useEffect(() => {
    getDict();
  }, [])

  const reloadData=()=>{
          setParam({...paramsRef.current,example:{...paramsRef.current.example,id:null},})
    }

  useFocusEffect(
    React.useCallback(() => {
      reloadData()
      
    }, [])
  );

  // 选中
  const handleTouchItem = (item)=>{
    myComponentRef.current.handleSelectItem(item);
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => {
      handleTouchItem(item)
      
    }} >
      <Item title={item} />
    </TouchableOpacity>
  );

  // 调用子组件方法
  const myComponentRef = useRef(null);

  const toSubmit = ()=>{
    myComponentRef.current.toSubmit(route.params.route.params.fieldsName);
  }


  function BottomButton(props) {

    return (
      <SafeAreaView edges={['bottom']} style={styleSubmitButton.container}>
        <TouchableOpacity style={styleSubmitButton.button} onPress={() => { props.toSubmit() }}>
          <Text style={styleSubmitButton.buttonText}>确定</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (

    <View>

      <View style={[styles.pickers]}>
        <PickerItem list={dictWithLabel(dictList['flowStatus'])} label='审批状态'  fontSize={14} placeholder='审批状态' onChangeText={text => {
         let params= {...param,example:{...param.example,instanceStatus: text}}
         setParam(params)
         paramsRef.current=params;
          
        }}></PickerItem>
        <PickerItem list={dictWithLabel(dictList['flowType'])} label='事项类型'  fontSize={14} placeholder='事项类型' onChangeText={text => {
           let params= {...param,example:{...param.example,category: text}}
           setParam(params)
           paramsRef.current=params;
        }}></PickerItem>
        <PickerItem list={dictWithLabel(dictList['urgencyDegree'])} label='紧急程度'  fontSize={14} placeholder='紧急程度' onChangeText={text => {
          let params= {...param,example:{...param.example,urgencyDegree: text}}
          setParam(params)
          paramsRef.current=params;
        }}></PickerItem>
      </View>
      
      <MyListView
      ref={myComponentRef}
      requsetUrl={Api.todo.listComplete}
      renderItem={renderItem}
      style={styles.flatListBox}
      separatorStyle={styles.separator}
      param={param}
      setParam={setParam}
      ></MyListView>
      <BottomButton toSubmit={()=>{toSubmit()}}/>

    </View>
  )
  // -----------

}

export default SendMe;

const styleSubmitButton = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: -40,
    left: 0,
    right: 0,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor:'pink',
    backgroundColor: 'white',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.7,
    shadowRadius: 10,
    elevation: 10,
  },
  button: {
    backgroundColor: '#007eff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign:'center'
  },
})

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
    marginBottom: 5,
    marginTop:5
  },
  word: {
    fontSize: 14,
    color: '#7B7B7B'
  },
  // 选择
  radioNoActive:{
    width:24,
    height:24,
    borderWidth:1,
    borderColor:'#BBBBBB',
    borderRadius:12,
    marginRight:10,
  },
  radioOnActive:{
    width:24,
    height:24,
    borderColor:'#BBBBBB',
    borderRadius:12,
    marginRight:10,
    backgroundColor:'#287eee',
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
  },
});


