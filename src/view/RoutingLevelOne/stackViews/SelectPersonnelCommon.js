// 选择人员通用
import { ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, Dimensions } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Icon } from 'react-native-paper';
import {oaUserTreeCombo} from '../../../request/api/selectPersonnelCommon'
import {  CommonActions  } from '@react-navigation/native';
import { Image } from 'react-native-animatable';
import SearchInput from '../../component/SearchInput';


function BottomButton(props) {

  return (
    <SafeAreaView edges={['bottom']} style={styleSubmitButton.container}>
      <TouchableOpacity style={styleSubmitButton.button} onPress={() => { props.toSubmit() }}>
        <Text style={styleSubmitButton.buttonText}>确定</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

export const getSurname = (str) => {
  let surname = str.substring(0, 1)
  return surname
}
export default function AddressBook({navigation,route}) {

  const [inputStr, setInputStr] = useState('')
  const toSearchByInput = (inputStr)=>{
    console.log(JSON.stringify(callData));
  }
  const toNavSearch = (inputStr) => {
    setInputStr(inputStr)
    toSearchByInput(inputStr)
  }
 

  const [callData, setCallData] = useState([
    // { title: '党政办公室', leaf: true, personCount: 3, id: '1' },
    // { title: '张可欣', leaf: false, personCount: 1, id: '41',selected:false, },

    // { name: '人事办公室', tree: true, num: 5, id: '2' },
    // { name: '德育处', tree: true, num: 6, id: '3',selected:false, },
    // { name: '张可欣', tree: false, num: 1, id: '41',selected:false, },
    // { name: '王二狗', tree: false, num: 12, id: '42',selected:false, },
    // { name: '张大帅', tree: false, num: 13, id: '43',selected:false, },
  ])
  const [crumbs, setCrumbs] = useState([
  ])
  //点击树节点后，面包屑更改 
  const toSetCrumb = (item) => {
    const index = crumbs.findIndex(obj => obj.id === item.id);
    if (index === -1) {
      let newCrumbs = [...crumbs, item]
      setCrumbs(newCrumbs)
      // 请求接口，获取最新的通讯录数据
      handleCurrentLevelOptions(item.children)
    } 
  }
  // 点击面包屑导航后，获取数据
  const changeDataByCrumb = (item) => {
    // 如果点击的还是当前节点，则不变化
    if(item.id == crumbs[crumbs.length-1].id){
      return
    }else{
      const index = crumbs.findIndex(obj => obj.id === item.id);
      if(index!==-1){
        let newCrumbs = crumbs.slice(0,index+1)
        setCrumbs(newCrumbs)
        // 请求接口，获取最新的通讯录数据
        handleCurrentLevelOptions(item.children)
      }
    }
    
  }


  // 改变选择状态
  const changeSelectStatus = (user)=>{
    // 改变状态
    setCallData(prevData =>
      prevData.map(item => {
        // 改变当前选中的状态
        if (item.id === user.id) {
          return {
            ...item,
            selected: !user.selected,
          };
        }else{
          // 其余的状态都置为未选中，因为单选
          return {
            ...item,
            selected: false,
          };
        }
      })
    );
  }

  // 提交
  const toSubmit = ()=>{
    // 校验是否存在选中
    let selectedUser = callData.find(item=>{
      return item.selected == true
    })
    // if(!selectedUser){
    //   Alert.alert('提示','请选择人员');
      
    //   return false
    // }
    let toRouteUser =[]
    if(selectedUser){
      selectedUser.id = selectedUser.id.split("_")[0]
      toRouteUser = [selectedUser]
    }
    
    navigation.navigate(pageFrom, { 
      to:pageFrom,
      from:'SelectPersonnelCommon',//从哪里来
      data:{
        userList:toRouteUser
      },
      fieldName:selectType,
     });

  }
  const handleTreePersonCount = (node)=>{
    let count = 0;

  if (node.leaf == true) {
    count++;
  }

  if (node.children && node.children.length > 0) {
    for (const child of node.children) {
      count += handleTreePersonCount(child);
    }
  }

  return count;

  }

  // 处理当前这一级的数据
  const handleCurrentLevelOptions = (data)=>{
    const options =JSON.parse(JSON.stringify(data))
    // 分为部门和人员，部门需要计算其下一级的人员个数
    options.forEach(item=>{
      // 如果是部门，则需要计算人员个数
      if(item.leaf == false){
        let personCount = handleTreePersonCount(item)

        // item.children.forEach(itemC=>{
        //   if(itemC.leaf == true){
        //     personCount++
        //   }
        // })

        item.personCount = personCount
      }

      // 使用Array.sort和自定义比较函数来排序
      options.sort((obj1, obj2) => {
        const leaf1 = obj1.leaf;
        const leaf2 = obj2.leaf;

        // 将true排在前面，false排在后面
        return leaf2 - leaf1;
      });

      // 所有的状态置为未选中
      item.selected = false
    })

    console.log('用于渲染的数据',options);

    // 最后赋值
    setCallData([...options])

  }

  // 获取用户树
  const [userTreeCombo, setUserTreeCombo] = useState([])
  const getOaUserTreeCombo = async()=>{
    const res = await oaUserTreeCombo();
    if (res.data.success) {
      console.log('请求回来的部门数据',JSON.stringify(res.data.data));
      // 直接拿跟部门下边的结构展示
      setCrumbs([...res.data.data])
      setUserTreeCombo([...res.data.data[0].children])
      handleCurrentLevelOptions([...res.data.data[0].children])
    } else {
      Alert.alert('提示', res.data.msg, [
        {
          text: '确定',
          onPress: () => {},
          style: 'default',
        },
      ]);
    }
  }

  // 从哪个页面来的
  const [pageFrom, setPageFrom] = useState('');
  // 是动态表单的表单组件选择，还是选择审批人选择
  const [selectType, setSelectType] = useState('');

  // 初始化页面
  const init = async () => {
    // 从哪个页面来的
    if(route.params.from){
      setPageFrom(route.params.from)
      // 获取用户树
      getOaUserTreeCombo()

    }
    // 做动态表单选择的逻辑
    if(route.params.fieldName){
      setSelectType(route.params.fieldName)
    }else{
      setSelectType('')
    }

    
  };

  // 进入页面时，初始化页面
  useEffect(() => {
    init();
  }, []);


 // 设置滚动窗口，是否可滚动
 const [scrollEnabled, setScrollEnabled] = useState(false);
 const [crumbsWidth, setCrumbsWidth] = useState(0)
 useEffect(() => {
   if (crumbsWidth > Dimensions.get('screen').width - 20) {
     setScrollEnabled(true)
     scrollToBottom()
   } else {
     setScrollEnabled(false)
     scrollToTop()
   }
 }, [crumbsWidth])

 const crumbsLayout = (e) => {
   const layoutWidth = e.nativeEvent.layout.width;
   console.log('-----------', e.nativeEvent.layout)
   setCrumbsWidth(layoutWidth)
 }

 // 面包屑设置滚动到最底部
 const scrollViewRef = useRef(null);
 const scrollToBottom = () => {
   if (scrollViewRef.current) {
     scrollViewRef.current.scrollToEnd({ animated: true });
   }
 }
 // 面包屑滚动到顶部
 const scrollToTop = () => {
   if (scrollViewRef.current) {
     scrollViewRef.current.scrollTo({ y: 0, animated: true });
   }
 }



  return (
    <SafeAreaView edges={['bottom']} style={{flex:1}}>

        <SearchInput  onFocus={()=>{navigation.navigate('SelectPersonnelCommonSearch',{
            to:pageFrom,//返回到那里
            from:'SelectPersonnelCommon',//从哪里来
            fieldName:selectType
          })}}>

        </SearchInput>

        <ScrollView scrollEnabled={scrollEnabled} style={styles.crumbBox} horizontal={true} ref={scrollViewRef} >
        <View style={styles.crumbInnerBox} onLayout={crumbsLayout}>
          {
            crumbs ? crumbs.map((item, index) => {
              return <TouchableOpacity key={item.id} onPress={() => { changeDataByCrumb(item) }} style={styles.curmbItem}>
                <Text style={styles.crumb}>{item.title}</Text>
                {index !== crumbs.length - 1 && <Text style={styles.crumbIcon}>{'>'}</Text>}
              </TouchableOpacity>
            }) : ''
          }
        </View>
        </ScrollView>
      <ScrollView style={[styles.contentBox]}>
        {
          callData ? callData.map((item, index) => {
            // 如果不是页子节点人员
            if (!item.leaf) {
              return <View style={styles.itemBox} key={item.id}>
                <TouchableOpacity style={styles.cellItem} onPress={() => { toSetCrumb(item) }}>
                  <View style={styles.leftEmpty}></View>
                  <Text style={styles.folder} >{'\ue856'}</Text>
                  <Text style={styles.nameBox}>{item.title}（{item.personCount}）</Text>
                </TouchableOpacity>
              </View>
            } else {
              return <View style={styles.itemBox} key={item.id}>                
                <TouchableOpacity style={styles.cellItem} onPress={()=>{changeSelectStatus(item)}}>
                  {item.selected?(<View style={styles.radioOnActive}><Text style={{fontFamily: "iconfont", fontSize: 20, paddingRight: 2, paddingLeft: 2,color:'white'}} >{'\ue6cc'}</Text></View>):(<View style={styles.radioNoActive}></View>)}
                  <View style={{width: 30, height: 30, borderRadius: 4}}>
                  {item.avatar?<Image source={{ uri: item.avatar }} style={{ width: 30, height: 30, borderRadius: 4 }} />:<View style={styles.surname}><Text style={{color:'white'}} >{getSurname(item.title)}</Text></View>}
                  </View>
                  <Text style={styles.nameBox}>{item.title}</Text>
                  {item.staffStatus == 'quit'?(
                    <Text style={{color:'red'}}>{'(已离职)'}</Text>
                    ):null}
                </TouchableOpacity>
              </View>
            }

          }) : ''
        }
      </ScrollView>
      <View style={{height:60}}></View>
      <BottomButton toSubmit={()=>{toSubmit()}}/>
    </SafeAreaView>

  )
}

const styleSubmitButton = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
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
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign:'center'
  },
})

const styles = StyleSheet.create({

  contentBox: {
    paddingVertical: 10,
    backgroundColor: '#fff',
    padding: 8,
  },
  itemBox: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingHorizontal: 8
  },
  // 修改
  searchBox: {
    minHeight: 56,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginVertical: 10
  },
  input: {
    height: 36,
    borderColor: '#F0F0F0',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 10
  },
  crumbBox: {
    fontSize: 14,
    // marginTop: 10,
    marginBottom: 5,
    marginLeft: 10,
    marginRight: 10,
    height: 30,
    maxHeight: 30,
    // backgroundColor:'red'
  },
  crumbInnerBox: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexWrap: 'wrap',
    // backgroundColor:'blue'
  },
  curmbItem: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    verticalAlign: "middle",
  },
  crumb: {
    color: '#007FFF',
    fontSize: 16,
    // height:30,
    // lineHeight:30,
    // backgroundColor:'pink'
  },
  crumbIcon: {
    marginHorizontal: 5,
    // backgroundColor:'green'
  },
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
  leftEmpty:{
    width:24,
    height:24,
    marginRight:10,
  },
  cellItem: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 63
  },
  surname: {
    width: 30,
    height: 30,
    lineHeight: 30,
    backgroundColor: '#007BF6',
    color: "#fff",
    borderRadius: 4,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  nameBox: {
    marginLeft: 10,
    fontSize: 16,
    color: '#000'
  },
  folder: {
    fontFamily: "iconfont",
    color: "#007EFF",
    fontSize: 20,
    backgroundColor: '#E3F1FF',
    height: 30,
    width: 30,
    lineHeight: 30,
    borderRadius: 4,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  }
})