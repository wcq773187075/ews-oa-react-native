// 文档
import { ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, Platform, BackHandler, Dimensions } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { apiPost, apiGet } from '../../../request/http'
import Api from '../../../request/api/Api'
import { Image } from 'react-native-animatable'
import RNFetchBlob from 'rn-fetch-blob'
import FileViewer from "react-native-file-viewer";
import NoData from '../../component/NoData'
import SearchInput from '../../component/SearchInput'
import { useFocusEffect } from '@react-navigation/native'
export const downloadFile = async (url, destPath, type) => {
  try {

    console.log(url, destPath)
    //  const fs = RNFetchBlob.fs;  

    // 创建目标目录（如果不存在）  
    RNFetchBlob.config(
      {
        // 'Authorization': 'Bearer YOUR_TOKEN', // 如果需要的话，添加请求头  
        fileCache: true, // 启用文件缓存  
        path: destPath, // 指定下载文件的路径 
        // appendExt : type,

      }).fetch('GET', url)
      .then((resp) => {

        if (Platform.OS == 'ios') {
          destPath = 'file://' + destPath;
        }
        if (Platform.OS == 'android') {
          // destPath='content://'+destPath;
        }


        console.log(destPath)
        // let minitype = getMimeTypeFromExtension(type);
        FileViewer.open(destPath).then(() => {
          // success
          // console.log("ccc")
        })
          .catch((error) => {
            console.log("error", error)
            // error
          });;
        console.log('文件下载成功:', resp);
      })
      .catch((err) => {
        console.error('文件下载失败:', err);
      });
  } catch (error) {
    console.error('下载文件时发生错误:', error);
  }
};
// 判断文件显示格式
export const FileListByType = ({ item }) => {
  if (item.type === 'pdf') {
    return <View style={styles.fileBox}>
      <Image style={styles.folder} source={require('../../../assets/img/pdf.png')}></Image>
      <Text style={styles.nameBox}>{item.title}</Text>
    </View>
  } else if (item.type === 'doc' || item.type === 'docx') {
    return <View style={styles.fileBox}>
      <Image style={styles.folder} source={require('../../../assets/img/doc.png')}></Image>
      <Text style={styles.nameBox}>{item.title}</Text>
    </View>
  } else if (item.type === 'jpg' || item.type === 'jpeg') {
    return <View style={styles.fileBox}>
      <Image style={styles.folder} source={require('../../../assets/img/jpg.png')}></Image>
      <Text style={styles.nameBox}>{item.title}</Text>
    </View>
  } else if (item.type === 'png') {
    return <View style={styles.fileBox}>
      <Image style={styles.folder} source={require('../../../assets/img/png.png')}></Image>
      <Text style={styles.nameBox}>{item.title}</Text>
    </View>
  } else if (item.type === 'ppt' || item.type === 'pptx') {
    return <View style={styles.fileBox}>
      <Image style={styles.folder} source={require('../../../assets/img/ppt.png')}></Image>
      <Text style={styles.nameBox}>{item.title}</Text>
    </View>
  } else if (item.type === 'xls' || item.type === 'xlsx') {
    return <View style={styles.fileBox}>
      <Image style={styles.folder} source={require('../../../assets/img/excl.png')}></Image>
      <Text style={styles.nameBox}>{item.title}</Text>
    </View>
  } else {
    return <View style={styles.fileBox}>
      <Image style={styles.folder} source={require('../../../assets/img/doc.png')}></Image>
      <Text style={styles.nameBox}>{item.title}</Text>
    </View>
  }
}

export const getSurname = (str) => {
  let surname = str.substring(0, 1)
  return surname
}
export default function Document({ navigation }) {
  const [parentId, setParentId] = useState('')
  const [name, setName] = useState('')
  const getAlllist = () => {
    apiGet(Api.document + '?pid=' + parentId).then(res => {
      if (res.data.success) {
        console.log('公司文件', JSON.stringify(res.data.data))
        setCallData(res.data.data)
      } else {
        Alert.alert('提示', res.data.msg)
      }
    })
  }
  useEffect(() => {
    getAlllist()
  }, [parentId])

  const [callData, setCallData] = useState([])
  const [crumbs, setCrumbs] = useState([
    { title: '文档', dept: true, num: 0, id: '', }
  ])
  let handleBackPress = () => { 
    // return false; // 或者不返回任何值，相当于返回 false 
    console.log('当前的crumbs：——————————', crumbs)
    if (crumbs.length>1){
      changeDataByCrumb(crumbs[crumbs.length-2])
      // 阻止默认行为
      return true
    } else{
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
          { title: '文档', dept: true, num: 0, id: '', }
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
      console.log(newCrumbs)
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
    <View style={{ flex: 1 }}>
      <SearchInput
        onFocus={() => { navigation.navigate('DocumentSearch') }}
      />
      <ScrollView style={styles.crumbBox}  scrollEnabled={scrollEnabled}  horizontal={true} ref={scrollViewRef}>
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
          (callData && callData.length > 0) ? callData.map((item, index) => {
            if (!item.isLeaf) {
              return <View style={styles.itemBox} key={item.id}>
                <TouchableOpacity style={styles.cellItem} onPress={() => { toSetCrumb(item) }}>
                  <Image style={styles.folder} source={require('../../../assets/img/folder.png')}></Image>
                  {/* ({item.fileNum}） */}
                  <Text style={styles.nameBox}>{item.title}</Text>
                </TouchableOpacity>
              </View>
            } else {
              return <View style={styles.itemBox} key={item.id}>
                <TouchableOpacity style={styles.cellItem} onPress={() => {
                  const localFile = `${Platform.OS == 'ios' ? RNFetchBlob.fs.dirs.CacheDir : RNFetchBlob.fs.dirs.DownloadDir}/${decodeURIComponent(item.title)}`;
                  downloadFile(item.filePath, localFile, '');

                }}>
                  <FileListByType item={item}></FileListByType>
                </TouchableOpacity>
              </View>
            }

          }) : <NoData></NoData>
        }
      </ScrollView>
    </View>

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
    fontSize:16,
  },
  crumbIcon: {
    marginHorizontal: 5
  },
  cellItem: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    minHeight: 55,
    paddingRight: 20,
    paddingVertical: 5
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
    height: 30,
    width: 30,
  },
  fileBox: {
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  }
})