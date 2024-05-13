// 文档
import { ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, Platform } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { apiPost, apiGet } from '../../../request/http'
import Api from '../../../request/api/Api'
import { Image } from 'react-native-animatable'
import RNFetchBlob from 'rn-fetch-blob'
import FileViewer from "react-native-file-viewer";
import NoData from '../../component/NoData'
export const downloadFile = async (url, destPath, type) => {
  try {

      console.log(url, destPath)
      //  const fs = RNFetchBlob.fs;  

      // 创建目标目录（如果不存在）  
      // await fs.dirs.create(RNFetchBlob.fs.dirs.DocumentDir);  

      // 使用 RNFetchBlob 的 fetch 方法下载文件  

      //   RNFS.downloadFile(options)
      //     .promise.then(() => FileViewer.open(destPath))
      //     .then(() => {
      //         console.log('sssss')
      //       // success
      //     })
      //     .catch((error) => {
      //       // error
      //     });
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
 export const FileListByType = ({item}) => {
    if (item.type === 'pdf') {
      return <View style={styles.fileBox}>
        <Image style={styles.folder} source={require('../../../assets/img/pdf.png')}></Image>
        <Text style={styles.nameBox}>{item.title}</Text>
      </View>
    } else if (item.type === 'doc'||item.type === 'docx') {
      return <View style={styles.fileBox}>
        <Image style={styles.folder} source={require('../../../assets/img/doc.png')}></Image>
        <Text style={styles.nameBox}>{item.title}</Text>
      </View>
    } else if (item.type === 'jpg'||item.type === 'jpeg') {
      return <View style={styles.fileBox}>
        <Image style={styles.folder} source={require('../../../assets/img/jpg.png')}></Image>
        <Text style={styles.nameBox}>{item.title}</Text>
      </View>
    } else if (item.type === 'png') {
      return <View style={styles.fileBox}>
        <Image style={styles.folder} source={require('../../../assets/img/png.png')}></Image>
        <Text style={styles.nameBox}>{item.title}</Text>
      </View>
    } else if (item.type === 'ppt'||item.type === 'pptx') {
      return <View style={styles.fileBox}>
        <Image style={styles.folder} source={require('../../../assets/img/ppt.png')}></Image>
        <Text style={styles.nameBox}>{item.title}</Text>
      </View>
    } else if (item.type === 'xls'||item.type === 'xlsx') {
      return <View style={styles.fileBox}>
        <Image style={styles.folder} source={require('../../../assets/img/excl.png')}></Image>
        <Text style={styles.nameBox}>{item.title}</Text>
      </View>
    }else{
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
        Alert.alert('提示',res.data.msg)
      }
    })
  }
  useEffect(() => {
    getAlllist()
  }, [parentId])

  const [callData, setCallData] = useState([])
  const [crumbs, setCrumbs] = useState([
    { title: '文件', dept: true, num: 0, id: '', }
  ])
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
          onSubmitEditing={() => {
            toNavSearch();
          }}
          onFocus={() => { navigation.navigate('DocumentSearch') }}
          onChangeText={(inputStr) => { toNavSearch(inputStr) }}
        />
       <View style={styles.crumbBox}>
          {
            crumbs ? crumbs.map((item, index) => {
              return <TouchableOpacity key={item.id} onPress={() => { changeDataByCrumb(item) }} style={styles.curmbItem}>
                <Text style={styles.crumb}>{item.title}</Text>
                {index !== crumbs.length - 1 && <Text style={styles.crumbIcon}>{'>'}</Text>}
              </TouchableOpacity>
            }) : ''
          }
        </View>

      </View>
      <ScrollView style={[styles.contentBox]}>
        {
          (callData&&callData.length>0) ? callData.map((item, index) => {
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
downloadFile(item.filePath,localFile,'');

                 }}>
                  <FileListByType item={item}></FileListByType>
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
    marginBottom:5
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
    minHeight: 55,
    paddingRight:20,
    paddingVertical:5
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
    height: 24,
    width: 24,
  },
  fileBox: {
    display: 'flex',
    flex:1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  }
})