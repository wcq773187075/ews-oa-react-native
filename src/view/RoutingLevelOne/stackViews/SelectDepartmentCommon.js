// 选择人员通用
import { ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Icon } from 'react-native-paper';
import { oaDeptTreeCombo } from '../../../request/api/selectPersonnelCommon'
import { CommonActions } from '@react-navigation/native';
import { Image } from 'react-native-animatable';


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
export default function AddressBook({ navigation, route }) {

  const [inputStr, setInputStr] = useState('')
  const toSearchByInput = (inputStr) => {
    console.log(JSON.stringify(callData));
  }
  const toNavSearch = (inputStr) => {
    setInputStr(inputStr)
    toSearchByInput(inputStr)
  }


  const [callData, setCallData] = useState([ ])
  const [crumbs, setCrumbs] = useState([])
  //点击树节点后，面包屑更改 
  const toSetCrumb = (item) => {
    const index = crumbs.findIndex(obj => obj.id === item.id);
    if (index === -1) {
      let newCrumbs = [...crumbs, item]
      setCrumbs(newCrumbs)      
    }
    // 请求接口，获取最新的通讯录数据
    handleCurrentLevelOptions(item)
  }
  // 点击面包屑导航后，获取数据
  const changeDataByCrumb = (item) => {
    // 如果点击的还是当前节点，则不变化
    if (item.id == crumbs[crumbs.length - 1].id) {
      return
    } else {
      const index = crumbs.findIndex(obj => obj.id === item.id);
      if (index !== -1) {
        let newCrumbs = crumbs.slice(0, index + 1)
        setCrumbs(newCrumbs)
        // 请求接口，获取最新的通讯录数据
        handleCurrentLevelOptions(item)
      }
    }
  }
  // 改变选择状态
  const changeSelectStatus = (user) => {
    // 改变状态
    setCallData(prevData =>
      prevData.map(item => {
        // 改变当前选中的状态
        if (item.id === user.id) {
          return {
            ...item,
            selected: !user.selected,
          };
        } else {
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
  const toSubmit = () => {
    // 校验是否存在选中
    let selectedDept = callData.find(item => {
      return item.selected == true
    })
    if (!selectedDept) {
      Alert.alert('提示', '请选择部门');
      return false
    }

    navigation.navigate(pageFrom, {
      to: pageFrom,
      from: 'SelectDepartmentCommon',//从哪里来
      data: {
        deptList: [
          selectedDept
        ]
      }
    });

  }
  // 处理当前这一级的数据
  const handleCurrentLevelOptions = (data) => {
    console.log('data----',data)
    const options = JSON.parse(JSON.stringify(data))
    // 分为部门和人员，部门需要计算其下一级的人员个数
    // options.forEach(item => {
    //   // 如果是部门，则需要计算人员个数
    //   if (item.leaf == false) {
    //     let personCount = 0
    //     item.children.forEach(itemC => {
    //       if (itemC.leaf == true) {
    //         personCount++
    //       }
    //     })
    //     item.personCount = personCount
    //   }

    //   // 使用Array.sort和自定义比较函数来排序
    //   options.sort((obj1, obj2) => {
    //     const leaf1 = obj1.leaf;
    //     const leaf2 = obj2.leaf;

    //     // 将true排在前面，false排在后面
    //     return leaf2 - leaf1;
    //   });

    //   // 所有的状态置为未选中
    //   item.selected = false
    // })

    // console.log('用于渲染的数据', options);

    console.log('options.id:---',options.id)

    // 最后赋值
    // setCallData([...options])
    getOaDeptTreeCombo(options.id)

  }

  // 获取用户树
  const [userTreeCombo, setUserTreeCombo] = useState([])
  const getOaDeptTreeCombo = async (id) => {
    console.log('id:-----',id)
    const res = await oaDeptTreeCombo(id);
    if (res.data.success) {
      console.log('请求回来的部门数据', JSON.stringify(res.data.data));
      // 直接拿跟部门下边的结构展示
      // setCrumbs([...res.data.data])
      // setUserTreeCombo([...res.data.data[0].children])
      // handleCurrentLevelOptions([...res.data.data[0].children])

      setCallData([...res.data.data])
    } else {
      Alert.alert('提示', res.data.msg, [
        {
          text: '确定',
          onPress: () => { },
          style: 'default',
        },
      ]);
    }
  }

  // 从哪个页面来的
  const [pageFrom, setPageFrom] = useState('');

  // 初始化页面
  const init = async () => {
    // 从哪个页面来的
    if (route.params.from) {
      setPageFrom(route.params.from)
      // 获取用户树
      getOaDeptTreeCombo(null)

    }

  };

  // 进入页面时，初始化页面
  useEffect(() => {
    init();
  }, []);






  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <View style={styles.searchBox}>
        <TextInput placeholder='搜索'
          style={styles.input}
          autoFocus={false}
          clearButtonMode='while-editing'
          returnKeyType='search'
          placeholderTextColor="#999999"
          underlineColorAndroid='transparent'// 下划线透明
          // onSubmitEditing={() => {
          //   toNavSearch();
          // }}
          // onChangeText={(inputStr) => { toNavSearch(inputStr) }}
          onFocus={() => {
            navigation.navigate('SelectDepartmentCommonSearch', {
              to: pageFrom,//返回到那里
              from: 'SelectDepartmentCommon',//从哪里来
            })
          }}
        />
        <View style={styles.crumbBox}>
          {
            crumbs ? crumbs.map((item, index) => {
              return <TouchableOpacity key={item.id} onPress={() => { changeDataByCrumb(item) }} style={styles.curmbItem}>
                <Text style={styles.crumb}>{item.title}</Text>
                <Text style={styles.crumbIcon}>{'>'}</Text>
              </TouchableOpacity>
            }) : ''
          }
          <Text>部门</Text>
        </View>

      </View>
      <ScrollView style={[styles.contentBox]}>
        {
          callData ? callData.map((item, index) => {
           
              return <View style={styles.itemBox} key={item.id}>
                <TouchableOpacity style={styles.checkBox} onPress={() => { changeSelectStatus(item) }}>
                  {item.selected ? 
                  (<View style={styles.radioOnActive}><Text style={{ fontFamily: "iconfont", fontSize: 20, paddingRight: 2, paddingLeft: 2, color: 'white' }} >{'\ue6cc'}</Text></View>) :
                  (<View style={styles.radioNoActive}></View>)}
                </TouchableOpacity>
                <TouchableOpacity style={styles.cellItem} onPress={() => { if(!item.leaf){toSetCrumb(item)} }}>
                  <Text style={styles.folder} >{'\ue856'}</Text>
                  <Text style={styles.nameBox}>{item.title}</Text>
                </TouchableOpacity>
              </View>
            
          }) : ''
        }
      </ScrollView>
      <BottomButton toSubmit={() => { toSubmit() }} />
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
    textAlign: 'center'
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
    paddingHorizontal: 8,
    flexDirection:'row',
    flex:1,
    justifyContent:'flex-start',
    alignItems:'center'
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
    marginTop: 10,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexWrap: 'wrap'
  },
  curmbItem: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  crumb: {
    color: '#007FFF'
  },
  crumbIcon: {
    marginHorizontal: 5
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
  checkBox:{
    height: 63,
    // backgroundColor:'yellow',
    justifyContent:'center',
    alignItems:'center',
    paddingRight:20
  },
  cellItem: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 63,
    // backgroundColor:'red'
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
