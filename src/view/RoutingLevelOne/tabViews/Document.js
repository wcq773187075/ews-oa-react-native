// 文档
import { ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Image } from 'react-native-animatable'

export const getSurname = (str) => {
  let surname = str.substring(0, 1)
  return surname
}
export default function Document({ navigation }) {
  const [inputStr, setInputStr] = useState('')
  const toNavSearch = (inputStr) => {
    setInputStr(inputStr)
  }

  const [callData, setCallData] = useState([
    { name: '规章制度', tree: true, num: 3, id: '1', type: 'folder' },
    { name: '政策法规', tree: true, num: 5, id: '2', type: 'folder' },
    { name: '知识库', tree: true, num: 6, id: '3', type: 'folder' },
    { name: '学校规章制度1', tree: false, num: 1, id: '4', type: 'pdf' },
    { name: '学校规章制度2', tree: false, num: 1, id: '5', type: 'doc' },
    { name: '学校规章制度3', tree: false, num: 1, id: '6', type: 'excl' },
    { name: '学校规章制度4', tree: false, num: 1, id: '7', type: 'jpg' },
    { name: '学校规章制度5', tree: false, num: 1, id: '8', type: 'png' },
    { name: '学校规章制度6', tree: false, num: 1, id: '9', type: 'ppt' },
  ])
  const [crumbs, setCrumbs] = useState([
    { name: '总览', tree: true, num: 3, id: '0' }
  ])
  //点击树节点后，面包屑更改 
  const toSetCrumb = (item) => {
    const index = crumbs.findIndex(obj => obj.id === item.id);
    if (index === -1) {
      let newCrumbs = [...crumbs, item]
      setCrumbs(newCrumbs)
      // 请求接口，获取最新的通讯录数据
    }
  }
  // 点击面包屑导航后，获取数据
  const changeDataByCrumb = (item) => {
    const index = crumbs.findIndex(obj => obj.id === item.id);
    if (index !== -1) {
      let newCrumbs = crumbs.slice(0, index + 1)
      setCrumbs(newCrumbs)
      // 请求接口，获取最新的通讯录数据
    }
  }
  // 跳转联系人详情页面
  const toContactInfo = (item) => {
    navigation.navigate('ContactInfo', { id: item.id })
  }

  // 判断文件显示格式
  const FileListByType = ({item}) => {
    if (item.type === 'pdf') {
      return <View style={styles.fileBox}>
        <Image style={styles.folder} source={require('../../../assets/img/pdf.png')}></Image>
        <Text style={styles.nameBox}>{item.name}</Text>
      </View>
    } else if (item.type === 'doc') {
      return <View style={styles.fileBox}>
        <Image style={styles.folder} source={require('../../../assets/img/doc.png')}></Image>
        <Text style={styles.nameBox}>{item.name}</Text>
      </View>
    } else if (item.type === 'jpg') {
      return <View style={styles.fileBox}>
        <Image style={styles.folder} source={require('../../../assets/img/jpg.png')}></Image>
        <Text style={styles.nameBox}>{item.name}</Text>
      </View>
    } else if (item.type === 'png') {
      return <View style={styles.fileBox}>
        <Image style={styles.folder} source={require('../../../assets/img/png.png')}></Image>
        <Text style={styles.nameBox}>{item.name}</Text>
      </View>
    } else if (item.type === 'ppt') {
      return <View style={styles.fileBox}>
        <Image style={styles.folder} source={require('../../../assets/img/ppt.png')}></Image>
        <Text style={styles.nameBox}>{item.name}</Text>
      </View>
    } else if (item.type === 'excl') {
      return <View style={styles.fileBox}>
        <Image style={styles.folder} source={require('../../../assets/img/excl.png')}></Image>
        <Text style={styles.nameBox}>{item.name}</Text>
      </View>
    }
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
          onChangeText={(inputStr) => { toNavSearch(inputStr) }}
        />
        <View style={styles.crumbBox}>
          {
            crumbs ? crumbs.map((item, index) => {
              return <TouchableOpacity key={item.id} onPress={() => { changeDataByCrumb(item) }} style={styles.curmbItem}>
                <Text style={styles.crumb}>{item.name}</Text>
                <Text style={styles.crumbIcon}>{'>'}</Text>
              </TouchableOpacity>
            }) : ''
          }
          <Text>学校文件</Text>
        </View>

      </View>
      <ScrollView style={[styles.contentBox]}>
        {
          callData ? callData.map((item, index) => {
            if (item.tree) {
              return <View style={styles.itemBox} key={item.id}>
                <TouchableOpacity style={styles.cellItem} onPress={() => { toSetCrumb(item) }}>
                  <Image style={styles.folder} source={require('../../../assets/img/folder.png')}></Image>
                  <Text style={styles.nameBox}>{item.name}（{item.num}）</Text>
                </TouchableOpacity>
              </View>
            } else {
              return <View style={styles.itemBox} key={item.id}>
                <TouchableOpacity style={styles.cellItem} onPress={() => { }}>
                  <FileListByType item={item}></FileListByType>
                </TouchableOpacity>
              </View>
            }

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