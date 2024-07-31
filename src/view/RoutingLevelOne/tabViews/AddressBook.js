// 通讯录
import { ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, BackHandler, Dimensions } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { apiPost, apiGet } from '../../../request/http'
import Api from '../../../request/api/Api'
import { Image } from 'react-native-animatable'
import NoData from '../../component/NoData'
import Toast, { useToast } from 'react-native-toast-hybrid'
import SearchInput from '../../component/SearchInput'
import Surname from '../../component/Surname'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

export const getSurname = (str) => {
  let surname = str.substring(0, 1)
  return surname
}
export default function AddressBook({ navigation, route }) {
  const [parentId, setParentId] = useState('')
  const [name, setName] = useState('')
  const toast = useToast();
  const getAlllist = () => {
    toast.loading("数据加载中");
    apiGet(Api.addressTel.list + '?parentId=' + parentId).then(res => {
      toast.hide();
      if (res.data.success) {
        console.log('通讯录：', JSON.stringify(res.data.data))
        setCallData(res.data.data)
      } else {
        Alert.alert('提示', res.data.msg)
      }
    }).then(e => { toast.hide(); })
  }
  useEffect(() => {
    getAlllist()
  }, [parentId])

  const [callData, setCallData] = useState([])
  const [crumbs, setCrumbs] = useState([
    { name: '通讯录', dept: true, num: 0, id: '', }
  ])


  let handleBackPress = () => {
    console.log(route)
    // return false; // 或者不返回任何值，相当于返回 false
    console.log('当前的crumbs：——————————', crumbs)
    if (crumbs.length > 1) {
      changeDataByCrumb(crumbs[crumbs.length - 2])
      // 阻止默认行为
      return true
    } else {
      //不阻止返回行为
      return false
    }
  };
  let backHandler = null
  useEffect(() => {
    // 添加事件监听器
    backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackPress);
    // 在组件卸载时，确保移除事件监听器
    return () => backHandler.remove();
  }, [crumbs])
  useFocusEffect(
    React.useCallback(() => {
      // 当组件获得焦点时执行的代码
      console.log('组件显示在屏幕上');
      // 返回一个清理函数，当组件失去焦点时会被调用
      return () => {
        backHandler.remove()
        setCrumbs([
          { name: '通讯录', dept: true, num: 0, id: '', }
        ])
        setParentId('')
        console.log('组件不再显示在屏幕上');
      };
    }, [])
  );



  //点击树节点后，面包屑更改
  const toSetCrumb = (item) => {
    const index = crumbs.findIndex(obj => obj.id === item.id);
    if (index === -1) {
      let newCrumbs = [...crumbs, item]
      console.log('最新的：', newCrumbs)
      setCrumbs(newCrumbs)
      // 请求接口，获取最新的通讯录数据
      setParentId(item.id)
    }
  }
  // 点击面包屑导航后，获取数据
  const changeDataByCrumb = (item) => {
    const index = crumbs.findIndex(obj => obj.id === item.id);
    if (index !== -1) {
      let newCrumbs = crumbs.slice(0, index + 1)
      console.log('点击面包屑导航后', newCrumbs)
      setCrumbs(newCrumbs)
      // 请求接口，获取最新的通讯录数据
      setParentId(item.id)
    }
  }
  // 跳转联系人详情页面
  const toContactInfo = (item) => {
    navigation.navigate('ContactInfo', { id: item.id })
  }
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
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <SearchInput onFocus={() => { navigation.navigate('AddressBookSearch') }}></SearchInput>

      <ScrollView scrollEnabled={scrollEnabled} style={styles.crumbBox} horizontal={true} ref={scrollViewRef} >
        <View style={styles.crumbInnerBox} onLayout={crumbsLayout}>
          {
            crumbs ? crumbs.map((item, index) => {
              return <TouchableOpacity key={item.id} onPress={() => { changeDataByCrumb(item) }} style={styles.curmbItem}>
                <Text style={styles.crumb}>{item.name}</Text>
                {index !== crumbs.length - 1 && <Text style={styles.crumbIcon}>{'>'}</Text>}
              </TouchableOpacity>
            }) : ''
          }
        </View>
      </ScrollView>


      <ScrollView style={[styles.contentBox]}>
        {
          callData.length > 0 ? callData.map((item, index) => {
            if (item.dept) {
              return <View style={styles.itemBox} key={item.id}>
                <TouchableOpacity style={styles.cellItem} onPress={() => { toSetCrumb(item) }}>
                  <View style={styles.folderView}><Text style={styles.folder} >{'\ue856'}</Text></View>
                  {/* {item.num}） */}
                  <Text style={styles.nameBox}>{item.name}</Text>
                </TouchableOpacity>
              </View>
            } else {
              return <View style={styles.itemBox} key={item.id}>
                <TouchableOpacity style={styles.cellItem} onPress={() => { toContactInfo(item) }}>
                  <Surname type='first' name={item.name} avatarUrl={item.avatar} width={40} height={40} fontSize={18}></Surname>
                  <Text style={styles.nameBox}>{item.name}</Text>
                  {
                    item.staffStatus == "quit" && <View style={styles.quitTag}><Text style={styles.quitText}>离职</Text></View>
                  }
                </TouchableOpacity>
              </View>
            }

          }) : <NoData></NoData>
        }
      </ScrollView>
    </SafeAreaView>

  )
}

const styles = StyleSheet.create({
  contentBox: {
    paddingVertical: 10,
    backgroundColor: '#fff',
    padding: 8,
    marginBottom: 5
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
  folderView: {
    height: 40,
    width: 40,
    lineHeight: 40,
    borderRadius: 6,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    backgroundColor: '#E3F1FF',
  },
  folder: {
    fontFamily: "iconfont",
    color: "#007EFF",
    fontSize: 40,
  },
  quitTag: {
    width: 45,
    height: 20,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFEFD6',
    marginLeft: 7
  },
  quitText: {
    color: '#FF7E01',
    fontSize: 12
  }
})
