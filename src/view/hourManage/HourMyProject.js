// 通讯录
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {oaDeptTreeComboByTitle} from '../../request/api/selectPersonnelCommon';
import SearchInput from '../component/SearchInput';
import {getMyContract,deleteMyContract} from '../../request/api/workHour';
import Toast, {useToast} from 'react-native-toast-hybrid';
import Storage from '../../Storage';





export default function HourMyProject({navigation, route}) {

  const toast = useToast();

  const [name, setName] = useState('');

  // 输入框查询
  const getListByName = async name => {
    const userInfoDetail = await Storage.get('userInfo');
    const userId = userInfoDetail.id;
    let params = {
      page:1,
      size:999,
      query: [
        {
          type:'aggregation',
          relation:'OR',
          filterList:[
            {
              fieldName: 'contractName',
              value: name,
              operator: 'LIKE',
            },
            {
              fieldName: 'contractCode',
              value: name,
              operator: 'LIKE',
            },
          ]
        },
        
         {
          fieldName: 'userId',
          value: userId,
          operator: 'EQ',
        },
       ],
    }
    let res = await getMyContract(params)
    if (res.data.success) {
      console.log(JSON.stringify(res.data.data.result));
      setCallData(res.data.data.result)
    } else {
      Alert.alert('提示', res.data.msg)
    }
  };

  useEffect(() => {
    getListByName(name);
  }, [name]);

  const [callData, setCallData] = useState([]);

  // 返回到哪个页面
  const [pageTo, setPageTo] = useState('');
  // 页面有两个状态，展示和编辑 show  edit
  const [pageState, setPageState] = useState('show');
 

  // 初始化页面
  const init = async () => {
    if (route.params.to) {
      setPageTo(route.params.to);
    }
  };

  // 进入页面时，初始化页面
  useEffect(() => {
    // init();
  }, []);

  // 提交
  const toSubmit = () => {
    navigation.navigate(pageTo, {
      from: 'SelectDepartmentCommonSearch', //从哪里来
      data: {
        deptList: [selectedDept],
      },
    });
  };

  const handleTouchItem =()=>{
    navigation.navigate('HourMyProjectAdd', {});
  }

  // 点击编辑
  const handleEdit = ()=>{
    setPageState('edit')
  }

  // 点击删除
  const [deleteDatas,setDeleteDatas]=useState([])

  const handleSetDeletes = (item)=>{
    setCallData(pre=>{
      return pre.filter(itemC=>{
        return itemC.id != item.id
      })
    })
    setDeleteDatas(pre=>{
      return [...pre,{...item}]
    })
  }
  
  const handleSubmit = async()=>{
    console.log(deleteDatas);
    if(!deleteDatas.length){
      setPageState('show')
      return 
    }
    let params = deleteDatas.map(item=>{
      return item.id
    })

    toast.loading('提交中');
      const res = await deleteMyContract(params);
      toast.hide();
      if (res.data.success) {
        Toast.info('操作成功');
        setPageState('show')
        getListByName(name)
      } else {
        Toast.error(res.data.msg);
      }
  }

  function BottomButtonShow(props) {
    return (
      <SafeAreaView edges={['bottom']} style={styleSubmitButton.container}>
        <TouchableOpacity
          style={styleSubmitButton.button}
          onPress={() => {
            handleSubmit()
          }}>
          <Text style={styleSubmitButton.buttonText}>完成</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }
  
  function BottomButton(props) {
    return (
      <SafeAreaView edges={['bottom']} style={styleSubmitButton.container}>
        <View style={styleSubmitButton.containerEdit}>
        <Text>共{callData.length}个项目</Text>
        <TouchableOpacity
          style={styleSubmitButton.buttonEdit}
          onPress={() => {
            handleEdit()
          }}>
          <Text style={styleSubmitButton.buttonText}>编辑</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styleSubmitButton.buttonEdit}
          onPress={() => {
            handleTouchItem()
          }}>
          <Text style={styleSubmitButton.buttonText}>添加</Text>
        </TouchableOpacity>
        </View>
        
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView edges={['bottom']} style={{flex: 1}}>
      <SearchInput
      placeholder={'搜索项目名称或编号'}
        // onSubmitEditing={() => {
        //   getListByName();
        // }}
        onChangeText={name => {
          setName(name);
        }}></SearchInput>

      <ScrollView style={[styles.contentBox]}>
        {callData
          ? callData.map((item, index) => {
              return (
                <View style={styles.itemBox} key={item.id}>
                  <View style={{display:'flex',flexDirection:'row'}}>
                    <View style={{paddingTop:6}}>
                      {/* 如果是编辑，则展示删除图标 */}
                      {pageState=='edit'?(<TouchableOpacity onPress={()=>{
                        handleSetDeletes(item)
                      }}  style={{width:18,height:18,borderRadius:9,backgroundColor:'#FF5C5C',marginRight:8}}><Text style={{textAlign:'center',color:'white',lineHeight:16}}>-</Text></TouchableOpacity>):null}
                      
                    </View>
                    <TouchableOpacity onPress={()=>{}} style={{flex:1}}>
                    <Text style={{fontSize: 15, color: '#101010',lineHeight:30}} numberOfLines={1} ellipsizeMode="tail">
                      {item.contractName}
                    </Text>
                    <Text style={{fontSize: 14, color: '#7B7B7B',lineHeight:28}}>
                    {item.contractCode  ? (item.contractCode == 'null'?'---':item.contractCode) : '---'}
                    </Text>
                    </TouchableOpacity>
                  
                  </View>
                 
                </View>
              );
            })
          : ''}
          <View style={{height:100}}></View>
      </ScrollView>
      {pageState=='edit'?<BottomButtonShow/>:<BottomButton
        toSubmit={() => {
          toSubmit();
        }}
      />}
      
    </SafeAreaView>
  );
}

const styleSubmitButton = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'pink',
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
    textAlign: 'center',
  },

  // 编辑样式
  containerEdit:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between'
  },
  buttonEdit: {
    backgroundColor: '#007eff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    width:100,
  },

});

const styles = StyleSheet.create({
  contentBox: {
    paddingVertical: 10,
    backgroundColor: '#fff',
    padding: 8,
  },

  // 修改
  searchBox: {
    minHeight: 56,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginVertical: 10,
  },
  input: {
    height: 36,
    borderColor: '#F0F0F0',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 10,
  },
  crumbBox: {
    fontSize: 14,
    marginTop: 10,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  curmbItem: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  crumb: {
    color: '#007FFF',
  },
  crumbIcon: {
    marginHorizontal: 5,
  },
  cellItem: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 63,
  },
  surname: {
    width: 30,
    height: 30,
    lineHeight: 30,
    backgroundColor: '#007BF6',
    color: '#fff',
    borderRadius: 4,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  nameBox: {
    marginLeft: 10,
    fontSize: 16,
    color: '#000',
  },
  folder: {
    fontFamily: 'iconfont',
    color: '#007EFF',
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
  },
  itemBox: {
    marginHorizontal: 10,
    height: 80,
    borderBottomWidth:1,
    borderColor:'#EAEAEA',
    paddingVertical:10,
    paddingHorizontal:2
  },
  checkBox: {
    height: 63,
    // backgroundColor:'yellow',
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 20,
  },
  radioNoActive: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderColor: '#BBBBBB',
    borderRadius: 12,
    marginRight: 10,
  },
  radioOnActive: {
    width: 24,
    height: 24,
    borderColor: '#BBBBBB',
    borderRadius: 12,
    marginRight: 10,
    backgroundColor: '#287eee',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  leftEmpty: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
});
