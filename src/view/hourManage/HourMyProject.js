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

function BottomButton(props) {
  return (
    <SafeAreaView edges={['bottom']} style={styleSubmitButton.container}>
      <View style={styleSubmitButton.containerEdit}>
      <Text>共4个项目</Text>
      <TouchableOpacity
        style={styleSubmitButton.buttonEdit}
        onPress={() => {
          props.toSubmit();
        }}>
        <Text style={styleSubmitButton.buttonText}>编辑</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styleSubmitButton.buttonEdit}
        onPress={() => {
          props.toSubmit();
        }}>
        <Text style={styleSubmitButton.buttonText}>添加</Text>
      </TouchableOpacity>
      </View>
      
    </SafeAreaView>
  );
}

function BottomButtonShow(props) {
  return (
    <SafeAreaView edges={['bottom']} style={styleSubmitButton.container}>
      <TouchableOpacity
        style={styleSubmitButton.button}
        onPress={() => {
          props.toSubmit();
        }}>
        <Text style={styleSubmitButton.buttonText}>完成</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

export default function HourMyProject({navigation, route}) {
  const [name, setName] = useState('');

  // 输入框查询
  const getListByName = async name => {
    // let res = await oaDeptTreeComboByTitle(name)
    // if (res.data.success) {
    //   setCallData(res.data.data)
    // } else {
    //   Alert.alert('提示', res.data.msg)
    // }
  };

  useEffect(() => {
    getListByName(name);
  }, [name]);

  const [callData, setCallData] = useState([{id: 1},{id: 2},{id: 3}]);

  // 返回到哪个页面
  const [pageTo, setPageTo] = useState('');
  // 页面有两个状态，展示和编辑 show  edit
  const [pageState, setPageState] = useState('edit');
 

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
    navigation.replace('HourMyProjectAdd', {});
  }

  return (
    <SafeAreaView edges={['bottom']} style={{flex: 1}}>
      <SearchInput
      placeholder={'搜索项目名称或编号'}
        onSubmitEditing={() => {
          getListByName();
        }}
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
                      {pageState=='edit'?(<View style={{width:18,height:18,borderRadius:9,backgroundColor:'#FF5C5C',marginRight:8}}><Text style={{textAlign:'center',color:'white',lineHeight:16}}>-</Text></View>):null}
                      
                    </View>
                    <TouchableOpacity onPress={()=>{handleTouchItem()}} style={{flex:1}}>
                    <Text style={{fontSize: 15, color: '#101010',lineHeight:30}} numberOfLines={1} ellipsizeMode="tail">
                      东营市胜利第一初级中学智慧校园总和服务平台
                      东营市胜利第一初级中学智慧校园总和服务平台
                    </Text>
                    <Text style={{fontSize: 14, color: '#7B7B7B',lineHeight:28}}>
                      ews-sd001
                    </Text>
                    </TouchableOpacity>
                  
                  </View>
                 
                </View>
              );
            })
          : ''}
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
