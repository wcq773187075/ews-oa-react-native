// 通讯录
import { ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { apiPost, apiGet } from '../../../request/http'
import Api from '../../../request/api/Api'
import Surname from '../../component/Surname'
import SearchInput from '../../component/SearchInput'

export const getSurname = (str) => {
  let surname = str.substring(0, 1)
  return surname
}
export default function SelectPersonnelCommonSearch({ navigation,route }) {
  const [name, setName] = useState('')


  // 输入框查询
  const getListByName = () => {
    apiGet(Api.addressTel.search + '?name=' + name).then(res => {
      if (res.data.success) {
        console.log('查询条件：',name)
        console.log('通讯录查询结果：', JSON.stringify(res.data.data))
        setCallData(res.data.data)
      } else {
        Alert.alert('提示',res.data.msg)
      }
    })
  }

  const toNavSearch = (name) => {
    setName(name)
  }
  useEffect(() => {
    getListByName()
  }, [name])

  const [callData, setCallData] = useState([])

  // 跳转回到流程页面，返回数据和选择人一样
  const toContactInfo = (item) => {
    item.title = item.name
    item.id = item.id.split("_")[0]
    navigation.navigate(pageTo, {...route.params,
      from:'SelectPersonnelCommonSearch',
      data:{
        userList:[
          item
        ]
      },
      fieldName:selectType,

     })
  }


    // 返回到哪个页面
    const [pageTo, setPageTo] = useState('');
  // 是动态表单的表单组件选择，还是选择审批人选择
  const [selectType, setSelectType] = useState('');
    // 初始化页面
    const init = async () => {
      if(route.params.to){
        setPageTo(route.params.to)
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

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <SearchInput autoFocus={true}  onSubmitEditing={() => {
            getListByName()
          }}
          onChangeText={(name) => { setName(name) }}>

      </SearchInput>
      <ScrollView style={[styles.contentBox]}>
        {
          callData ? callData.map((item, index) => {
            return <View style={styles.itemBox} key={item.id}>
              <TouchableOpacity style={styles.cellItem} onPress={() => { toContactInfo(item) }}>
              <Surname name={item.name} type='last' width={30} height={30} avatarUrl={item.avatar}></Surname>
                {/* <View style={styles.surname}><Text style={{ color: 'white' }}>{getSurname(item.name)}</Text></View> */}
                <Text style={styles.nameBox}>{item.name}</Text>
                {item.staffStatus == 'quit'?(
                <Text style={{color:'red'}}>{'(已离职)'}</Text>
                ):null}
              </TouchableOpacity>
            </View>
          }) : ''
        }
      </ScrollView>
    </SafeAreaView>

  )
}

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
  }
})
