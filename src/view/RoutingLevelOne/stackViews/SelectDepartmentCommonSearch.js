// 通讯录
import { ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { apiPost, apiGet } from '../../../request/http'
import Api from '../../../request/api/Api'
import { oaDeptTreeComboByTitle } from '../../../request/api/selectPersonnelCommon'

function BottomButton(props) {

  return (
    <SafeAreaView edges={['bottom']} style={styleSubmitButton.container}>
      <TouchableOpacity style={styleSubmitButton.button} onPress={() => { props.toSubmit() }}>
        <Text style={styleSubmitButton.buttonText}>确定</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

export default function SelectPersonnelCommonSearch({ navigation, route }) {
  const [name, setName] = useState('')


  // 输入框查询
  const getListByName = async (name) => {
    let res = await oaDeptTreeComboByTitle(name)
    if (res.data.success) {
      console.log('查询条件：', name)
      console.log('通讯录查询结果：', JSON.stringify(res.data.data))
      setCallData(res.data.data)
    } else {
      Alert.alert('提示', res.data.msg)
    }
  }

  useEffect(() => {
    getListByName(name)
  }, [name])

  const [callData, setCallData] = useState([])

  // 返回到哪个页面
  const [pageTo, setPageTo] = useState('');

  // 初始化页面
  const init = async () => {
    if (route.params.to) {
      setPageTo(route.params.to)
    }
  };

  // 进入页面时，初始化页面
  useEffect(() => {
    init();
  }, []);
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

    navigation.navigate(pageTo, {     
      from: 'SelectDepartmentCommonSearch',//从哪里来
      data: {
        deptList: [
          selectedDept
        ]
      }
    });

  }
  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <View style={styles.searchBox}>
        <TextInput placeholder='搜索'
          style={styles.input}
          autoFocus={true}
          clearButtonMode='while-editing'
          returnKeyType='search'
          placeholderTextColor="#999999"
          underlineColorAndroid='transparent'// 下划线透明
          onSubmitEditing={() => {
            getListByName()
          }}
          onChangeText={(name) => { setName(name) }}
        />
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
              <View style={styles.cellItem}>
                <Text style={styles.folder} >{'\ue856'}</Text>
                <Text style={styles.nameBox}>{item.title}</Text>
              </View>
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
    padding: 8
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
  },
  itemBox: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingHorizontal: 8,
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  checkBox: {
    height: 63,
    // backgroundColor:'yellow',
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 20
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
})
