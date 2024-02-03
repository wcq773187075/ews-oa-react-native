// 我的
import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native'
import React, { useEffect, useState } from 'react'
import SpliteLine from '../../component/SpliteLine'
import DetailItem from '../../component/DetailItem'
import Storage from '../../../Storage';
import Api from '../../../request/api/Api';
import { apiPost } from '../../../request/http';
import { getDictName, getDictValueList } from '../../../request/api/dict';

export const getSurname = (str) => {
  let surname = str.substring(0, 1)
  return surname
}


export default function My({ navigation }) {
  const [userName, setUserName] = useState('')
  const [id,setId] =useState('')

  // 获取用户信息
  const getUserInfo = async () => {
    // 职位、人员类型、 政治面貌
    const dictValueList = await getDictValueList(['position', 'staffType', 'politicalStatus'])  
    let userInfoDetail = await Storage.get('userInfo')
    setUserName(userInfoDetail.name)

    let paramsData = {
      page: 1,
      size: 1,
      query: [{ fieldName: 'user.name', operator: 'EQ', value: userInfoDetail.name }]
    }

    let res = await apiPost(Api.my.myList, paramsData)

    if (res.data.success) {
      let resData = res.data.data
      if (resData.result.length > 0) { 
        //用户id  
        setId(resData.result[0].id)
        let userInfo = resData.result[0]
        let position = getDictName(dictValueList['position'], userInfo.position)
        let staffType = getDictName(dictValueList['staffType'], userInfo.staffType)
        let politicalStatus = getDictName(dictValueList['politicalStatus'], userInfo.politicalStatus)
        let phone = userInfo['user'].phone
       
        setDetailListData([
          { title: '手机号', detail: phone},
          { title: '角色', detail: userInfo.roleName },
          { title: '部门', detail: userInfo.departmentName },
          { title: '职位', detail: position },
          { title: '人员类型', detail: staffType },
          { title: '政治面貌', detail: politicalStatus },
        ])
      }
    }
  }



  //数据展示列表 
  const [detailListData, setDetailListData] = useState([])

  useEffect(() => {
    // 获取详情
    getUserInfo()    
  }, [])


  // 跳转编辑页面
  const toEditContact = (id) => {
    navigation.navigate('MyEdit', { id: id })
  }
  const outLogin = async () => {
    Storage.clear()
    navigation.navigate('Login')
  }
  return (
    <ScrollView style={styles.contentBody}>
      <View style={styles.descTopBox}>
        <View style={styles.nameBox}>
          <View style={styles.leftNameBox}>
            <View  style={styles.surname}><Text style={{color:'white'}}>{getSurname(userName)}</Text></View>
            <Text style={styles.name}>{userName}</Text>
          </View>
          <TouchableOpacity onPress={() => { toEditContact(id) }}>
            <Text style={styles.editButton}>编辑资料</Text>
          </TouchableOpacity>
        </View>
        <SpliteLine color='#eee'></SpliteLine>
        <View style={styles.flagBox}>
          <View style={styles.flagItem}>
            <Text style={styles.flagIcon} >{'\ue855'}</Text>
            <Text style={styles.flagTitle}>2021级1班班主任</Text>
          </View>
        </View>
      </View>
      <View style={styles.detailBox}>
        {
          detailListData && detailListData.map((item, index) => {
            return <View style={styles.detailItemBox} key={index}>
              <DetailItem title={item.title} detail={item.detail} style={{ fontSize: 16 }}></DetailItem>
            </View>
          })
        }
      </View>
      <TouchableOpacity onPress={outLogin} style={styles.outLoginBox}>
        <View style={styles.outLoginText}><Text style={{color:'white'}} >退出登录</Text></View>
      </TouchableOpacity>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  contentBody: {

  },
  descTopBox: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
  },
  nameBox: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10
  },
  leftNameBox: {
    height: 70,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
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
  name: {
    fontSize: 16,
    color: '#000',
    marginLeft: 10
  },
  editButton: {
    width: 80,
    height: 30,
    lineHeight: 30,
    verticalAlign: 'middle',
    borderWidth: 1,
    borderColor: '#007FFF',
    color: '#007FFF',
    textAlign: 'center',
    borderRadius: 4
  },
  flagBox: {
    paddingHorizontal: 15,
    paddingVertical: 7,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexWrap: 'wrap'
  },
  flagItem: {
    paddingTop: 7,
    paddingBottom: 7,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  flagIcon: {
    fontFamily: "iconfont",
    color: "#007EFF",
    fontSize: 20,
  },
  flagTitle: {
    fontSize: 16,
    marginLeft: 5,
    color: '#000'
  },
  detailBox: {
    marginVertical: 15
  },
  detailItemBox: {
    backgroundColor: '#fff',
    minHeight: 53,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  outLoginBox: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  outLoginText: {
    height: 32,
    lineHeight: 32,
    width: '80%',
    color: '#fff',
    backgroundColor: '#007FFF',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    borderRadius: 3,
  }


})
