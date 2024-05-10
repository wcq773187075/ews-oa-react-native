// 我的
import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Dimensions, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import SpliteLine from '../../component/SpliteLine'
import DetailItem from '../../component/DetailItem'
import Storage from '../../../Storage';
import Api from '../../../request/api/Api';
import { apiGet, apiPost } from '../../../request/http';
import { getDictName, getDictValueList } from '../../../request/api/dict';
import { useFocusEffect } from '@react-navigation/native';
import { Image } from 'react-native-animatable';
import AvatarUpload from '../../component/AvatarUpload';

export const getSurname = (str) => {
  let surname = str.substring(0, 1)
  return surname
}


export default function My({ navigation }) {
  const [userName, setUserName] = useState('')
  const [id, setId] = useState('')

  // 获取用户标签
  const [subject, setSubject] = useState('')
  const [position, setPosition] = useState('')
  const [avatar, setAvatar] = useState('')

  const getTags = (userId) => {   
    apiGet(Api.my.tagList + '?userId=' + userId).then(res => {
      if (res.data.success) {
        // console.log('标签结果', res.data.data)
        setSubject(res.data.data.subject)
        setPosition(res.data.data.position)
      } else {
        Alert.alert('提示', '获取信息失败', [
          {
            text: '确定',
            onPress: () => { },
            style: 'default',
          },
        ]);

      }
    })
  }

  // 获取用户信息
  const [propUserInfo,setPropUserInfo] = useState()
  const getUserInfo = async () => {
    // 职位、人员类型、 政治面貌
    const dictValueList = await getDictValueList(["position", "staffType", "politicalStatus", "sex", "nation", "partyPosition"])
    let userInfoDetail = await Storage.get('userInfo')
    setUserName(userInfoDetail.name)
    
    console.log('用户信息',userInfoDetail.id)
    let userId = userInfoDetail.id
    setId(userId)
    getTags(userId)
    apiGet(Api.my.myInfo+userId).then(res=>{
      if(res.data.success){
        console.log('详情-------',res.data.data)
        let userInfo = res.data.data
        setPropUserInfo(userInfo)
        let position = getDictName(dictValueList['position'], userInfo.position)
        let staffType = getDictName(dictValueList['staffType'], userInfo.staffType)
        let politicalStatus = getDictName(dictValueList['politicalStatus'], userInfo.politicalStatus)
        let phone = userInfo['user'].phone
        // 头像
        let userAvatar = userInfo.user.avatar
        if (userAvatar) {
          setAvatar(userAvatar)
        }
        // ---------
        let birthPlace = userInfo.birthPlace
        let sex = getDictName(dictValueList['sex'], userInfo.sex)
        let birthDate = userInfo.birthDate
        let idCard = userInfo.idCard
        let nation = getDictName(dictValueList['nation'], userInfo.nation)
        let graduationSchool = userInfo.graduationSchool
        let major = userInfo.major
        let education = userInfo.education
        let degree = userInfo.degree

        setDetailListData([
          { title: '手机号', detail: phone },
          { title: '角色', detail: userInfo.roleName },
          { title: '部门', detail: userInfo.departmentName },
          { title: '职位', detail: position },
          { title: '人员类型', detail: staffType },
          { title: '政治面貌', detail: politicalStatus },
          // ---------------
          { title: '籍贯', detail: birthPlace },
          { title: '性别', detail: sex },
          { title: '出生日期', detail: birthDate },
          { title: '身份证号', detail: idCard },
          { title: '民族', detail: nation },
          { title: '毕业院校', detail: graduationSchool },
          { title: '专业', detail: major },
          { title: '学历', detail: education },
          { title: '学位', detail: degree },
        ])
      }
    })   
  }

  //数据展示列表 
  const [detailListData, setDetailListData] = useState([])

  useFocusEffect(
    React.useCallback(() => {
      // 获取详情
      getUserInfo()
      // 返回一个清理函数，这里不需要所以返回空函数
      return () => { };
    }, [])
  )

  // useFocusEffect(
  //   React.useCallback(() => {
  //     getTags(userId)   
  //     // 返回一个清理函数，这里不需要所以返回空函数
  //     return () => { };
  //   }, [id]
  // )


  // 跳转编辑页面
  const toEditContact = (id) => {
    navigation.navigate('MyEdit', { id: id })
  }
  const outLogin = async () => {
    Storage.clear()
    navigation.replace('Login')
  }
  // 设备解绑
  const phoneUntie = ()=>{
    Alert.alert('设备解绑','确定解绑当前设备吗？',[
      {
        text: '确定',
        onPress: () => { 
          apiPost(Api.message.unbindDevice).then((res)=>{
            if(res.data.success){
              outLogin()
            }
          })
        },
      },
      {
        text: '取消',
        onPress: () => { },
      },
    ])
  }
  const [propAvatar,setPropAvatar]= useState('')
  const [propUserName,setPropUserName]= useState('')
  useEffect(()=>{
    setPropAvatar(avatar)
  },[avatar])
  useEffect(()=>{
    setPropUserName(userName)
  },[userName])
  useEffect(()=>{
    setPropUserInfo(propUserInfo)
  },[propUserInfo])

  // 监听是否更新，重新获取数据
  const toReUpdateInfo = ()=>{
    // 获取详情
    getUserInfo()
  }
  return (
    <ScrollView style={styles.contentBody}>
      <View style={styles.descTopBox}>
        <View style={styles.nameBox}>
          <View style={styles.leftNameBox}>
            {/* <Text>{avatar}</Text> */}
           <AvatarUpload  propUserInfo={propUserInfo} onToReUpdateInfo={toReUpdateInfo}></AvatarUpload>
            {/* {avatar ?
              <View style={{ borderRadius: 10, overflow: 'hidden' }}><Image style={{ width: 45, height: 45, borderColor: '#000' }} source={{ uri: avatar }} /></View>
              : <View style={styles.surname}><Text style={{ color: 'white' }}>{getSurname(userName)}</Text></View>} */}
            <Text style={styles.name}>{userName}</Text>
          </View>
          <View style={{display:'flex',flexDirection:'row'}}>
            <TouchableOpacity onPress={() => { phoneUntie()}}>
              <Text style={[styles.editButton,{borderColor:'#ff0000',color:'#ff0000',marginRight:15}]}>设备解绑</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { toEditContact(id) }}>
              <Text style={styles.editButton}>编辑资料</Text>
            </TouchableOpacity>
          </View>
        </View>
        <SpliteLine color='#eee'></SpliteLine>
        <View style={styles.flagBox}>
          {subject && <View style={styles.flagItem}>
            <Text style={styles.flagIcon} >{'\ue855'}</Text>
            <Text style={styles.flagTitle}>{subject}</Text>
          </View>}
          {position && <View style={styles.flagItem}>
            <Text style={styles.flagIcon} >{'\ue855'}</Text>
            <Text style={styles.flagTitle}>{position}</Text>
          </View>}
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
        <View style={styles.outLoginText}><Text style={{ color: 'white' }} >退出登录</Text></View>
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
    flex:1,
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
    alignItems: 'center',
    marginBottom: 20
  },
  outLoginText: {
    height: 40,
    lineHeight: 32,
    width: '80%',
    color: '#fff',
    backgroundColor: '#007FFF',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    borderRadius: 8,
  }


})
