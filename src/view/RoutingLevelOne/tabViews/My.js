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

const DetailItemTwo = props => {
  if (props.type == 'switch') {
    return (
      <View style={[stylesDetail.detailItem]}>
        <Text style={[stylesDetail.detailTitle]}>{props.title}</Text>
        <Text style={[stylesDetail.detailContent, { lineHeight: 24 }]}>
          <Switch
            color="#00e266"
            onValueChange={props.onSwitchChange}
            value={props.switchValue}
          />
        </Text>
      </View>
    );
  }

  return (
    <View style={[stylesDetail.detailItem]}>
      <Text style={[stylesDetail.detailTitle]}>{props.title}</Text>
      <Text style={[stylesDetail.detailContent]}>{props.detail}</Text>
      {props.rightLabel ? (
        <Text
          style={{
            fontFamily: 'iconfont',
            color: '#333',
            fontSize: 16,
            marginLeft: 10,
          }}>
          {'\ue66b'}
        </Text>
      ) : null}
    </View>
  );
};


export default function My({ navigation }) {
  const [userName, setUserName] = useState('')
  const [id, setId] = useState('')

  // 获取用户标签
  const [subject, setSubject] = useState('')
  const [position, setPosition] = useState('')
  const [avatar, setAvatar] = useState('')

  // 获取用户信息
  const [propUserInfo, setPropUserInfo] = useState()
  const getUserInfo = async () => {
    // 职位、人员类型、 政治面貌
    const dictValueList = await getDictValueList(["position", "staffType", "politicalStatus", "sex", "nation", "partyPosition"])
    let userInfoDetail = await Storage.get('userInfo')
    setUserName(userInfoDetail.name)

    console.log('用户信息', userInfoDetail.id)
    let userId = userInfoDetail.id
    setId(userId)
    apiGet(Api.my.myInfo + userId).then(res => {
      if (res.data.success) {
        console.log('详情-------', res.data.data)
        let userInfo = res.data.data
        setPropUserInfo(userInfo)
        let position = getDictName(dictValueList['position'], userInfo.position)
        setPosition(position)
        let staffType = getDictName(dictValueList['staffType'], userInfo.staffType)
        let politicalStatus = getDictName(dictValueList['politicalStatus'], userInfo.politicalStatus)
        let phone = userInfo['user'].phone
        // 头像
        let userAvatar = userInfo.user.avatar
        if (userAvatar) {
          setAvatar(userAvatar)
        }
        // ---------
        // let birthPlace = userInfo.birthPlace
        let sex = getDictName(dictValueList['sex'], userInfo.sex)
        let birthDate = userInfo.birthDate
        // let idCard = userInfo.idCard
        // let nation = getDictName(dictValueList['nation'], userInfo.nation)
        let graduationSchool = userInfo.graduationSchool
        // let major = userInfo.major
        // let education = userInfo.education
        // let degree = userInfo.degree

        setDetailListData([
          { title: '性别', detail: sex },
          { title: '手机号', detail: phone },
          { title: '地址', detail: userInfo.user.address },
          { title: '邮箱', detail: userInfo.user.email },
          // { title: '角色', detail: userInfo.roleName },
          { title: '部门', detail: userInfo.departmentName },
          // { title: '职位', detail: position },
          // { title: '人员类型', detail: staffType },
          // { title: '政治面貌', detail: politicalStatus },
          // ---------------
          // { title: '籍贯', detail: birthPlace },
          { title: '出生日期', detail: birthDate },
          // { title: '身份证号', detail: idCard },
          // { title: '民族', detail: nation },
          { title: '毕业院校', detail: graduationSchool },
          // { title: '专业', detail: major },
          // { title: '学历', detail: education },
          // { title: '学位', detail: degree },
        ])
      }
    })
  }

  //数据展示列表
  const [detailListData, setDetailListData] = useState([])
  const [company, setCompany] = useState('')

  const getCompany = async () => {
    apiGet('/oa/unit/config/info').then(res => {
      if (res.data.success) {
        setCompany(res.data.data.name)
      }
    })
  }
  useFocusEffect(
    React.useCallback(() => {
      // 获取详情
      getUserInfo()
      // 获取所在企业
      getCompany()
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
    Storage.set('isAgreePrivacy', true)
    navigation.replace('Login')
  }
  // 设备解绑
  const phoneUntie = () => {
    Alert.alert('设备解绑', '确定解绑当前设备吗？', [
      {
        text: '取消',
        onPress: () => { },
      },
      {
        text: '确定',
        onPress: () => {
          apiPost(Api.message.unbindDevice).then((res) => {
            if (res.data.success) {
              outLogin()
            }
          })
        },
      },
     
    ])
  }
  const [propAvatar, setPropAvatar] = useState('')
  const [propUserName, setPropUserName] = useState('')
  useEffect(() => {
    setPropAvatar(avatar)
  }, [avatar])
  useEffect(() => {
    setPropUserName(userName)
  }, [userName])
  useEffect(() => {
    setPropUserInfo(propUserInfo)
  }, [propUserInfo])

  // 监听是否更新，重新获取数据
  const toReUpdateInfo = () => {
    // 获取详情
    getUserInfo()
  }
  return (
    <ScrollView style={styles.contentBody}>
      <View style={styles.descTopBox}>
        <View style={styles.nameBox}>
          <View style={styles.leftNameBox}>
            {/* <Text>{avatar}</Text> */}
            <AvatarUpload propUserInfo={propUserInfo} onToReUpdateInfo={toReUpdateInfo}></AvatarUpload>
            {/* {avatar ?
              <View style={{ borderRadius: 10, overflow: 'hidden' }}><Image style={{ width: 45, height: 45, borderColor: '#000' }} source={{ uri: avatar }} /></View>
              : <View style={styles.surname}><Text style={{ color: 'white' }}>{getSurname(userName)}</Text></View>} */}
            <View style={{}}>
              <Text style={styles.name}>{userName}</Text>
              <Text style={styles.companyPosition}>{position}</Text>
            </View>

          </View>
          <View style={{ display: 'flex', height: 40 }}>
            {/* <TouchableOpacity onPress={() => { phoneUntie()}}>
                <Text style={[styles.editButton,{borderColor:'#ff0000',color:'#ff0000',marginRight:15}]}>设备解绑</Text>
              </TouchableOpacity> */}
            <TouchableOpacity onPress={() => { toEditContact(id) }}>
              <Text style={styles.editButton}>{'\ue704'}{' 编辑资料'}</Text>
            </TouchableOpacity>
          </View>
        </View>
        <SpliteLine color='#efefef'></SpliteLine>
        <View style={{ height: 1, backgroundColor: '#efefef' }}></View>
        <View style={styles.flagBox}>
          {/* {subject && <View style={styles.flagItem}>
              <Text style={styles.flagIcon} >{'\ue855'}</Text>
              <Text style={styles.flagTitle}>{subject}</Text>
            </View>}
            {position && <View style={styles.flagItem}>
              <Text style={styles.flagIcon} >{'\ue855'}</Text>
              <Text style={styles.flagTitle}>{position}</Text>
            </View>} */}
          <View style={{ display: 'flex', flexDirection: 'row',justifyContent:'center',alignItems:'center' }}>
            <Image style={{ height: 20, width: 20 }} source={require('../../../assets/img/companyLeft.png')}></Image>
            <Text style={{ color: '#101010', marginLeft: 10 }}>{company}</Text>

          </View>
        </View>
      </View>
      <View style={styles.detailBox}>
        {
          detailListData && detailListData.map((item, index) => {
            return <View style={styles.detailItemBox} key={index}>
              <DetailItem title={item.title} detail={item.detail} titleSize={16} detailSize={16} detailStyle={{ marginLeft: -20 }}></DetailItem>
            </View>
          })
        }
      </View>
      {/* 公司和发票 */}
      <View style={[styles.detailBox, { marginTop: 0 }]}>
        <View style={{ paddingTop: 10 }} >
          <View style={{ paddingLeft: 16 }}>
            <DetailItem title={'所在企业'} detail={company} titleSize={16} detailSize={16} detailStyle={{ marginLeft: -20 }}></DetailItem>

          </View>
          <SpliteLine color='#efefef' lineHeight={1}></SpliteLine>

          <TouchableOpacity onPress={() => {
            navigation.navigate('AllCompanyInvoices', {});
          }}>
            <View style={{ paddingLeft: 16 }}>

              <DetailItemTwo
                title={'发票抬头'}
                detail={''}
                rightLabel={true}></DetailItemTwo>
            </View>

          </TouchableOpacity>
        </View>

      </View>
      <TouchableOpacity onPress={outLogin} style={styles.outLoginBox}>
        <View style={styles.outLoginText}><Text style={{ color: 'white', fontSize: 16 }} >退出登录</Text></View>
      </TouchableOpacity>
    </ScrollView>
  )
}

const stylesDetail = StyleSheet.create({
  detailItem: {
    // flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    minHeight: 30
  },
  detailTitle: {
    fontSize: 16,
    color: '#666',
    marginRight: 24,
    width: 80,
  },
  detailContent: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    lineHeight: 21,
    textAlign: 'right',
  },
});

const styles = StyleSheet.create({
  contentBody: {
    padding: 10,
  },
  descTopBox: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    flex: 1,
    borderRadius: 4,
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
    alignItems: 'center',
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
    fontSize: 18,
    color: '#000',
    fontWeight: 'bold',
    lineHeight:20,
    marginLeft: 10
  },
  companyPosition: {
    color:'#666',
    lineHeight:25,
    marginLeft: 10
  },
  editButton: {
    width: 80,
    height: 24,
    lineHeight: 24,
    verticalAlign: 'middle',
    borderWidth: 1,
    borderColor: '#e6e6e6',
    color: '#909090',
    textAlign: 'center',
    borderRadius: 4,
    fontSize: 12,
    fontFamily: 'iconfont',
  },
  flagBox: {
    paddingHorizontal: 15,
    paddingVertical: 7,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 40,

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
    marginVertical: 10,
    borderRadius: 4,
    paddingHorizontal: 10,
    backgroundColor: 'white'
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
