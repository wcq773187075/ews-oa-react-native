import React from 'react'
import { Text, ScrollView, Button, StyleSheet, View, Image, TouchableOpacity } from 'react-native';
import SpliteLine from '../../component/SpliteLine';
import HomeMaterialTabs from '../../homeMaterialTop/HomeMaterialTabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import Storage from '../../../Storage';

export default function Home({ navigation }) {

  let ImageData = [
    {
      url: require('../../../assets/img/wImage.png')
    },
    {
      url: require('../../../assets/img/kqdk.png')
    },
    {
      url: require('../../../assets/img/fqsq.png')
    },
    {
      url: require('../../../assets/img/dbsx.png')
    },
    {
      url: require('../../../assets/img/gzhb.png')
    }
  ]

  return (
    <SafeAreaView>
      <ScrollView style={[styles.bodyBox]}>
        <TouchableOpacity onPress={()=>{Storage.delete('EWS_Token_RN'),navigation.navigate('Login')}}>
        <Text style={[styles.hello]}>您好，张可欣</Text>
        </TouchableOpacity>
        <Image
          style={styles.bannerImg}
          source={ImageData[0].url}
        />
        {/* 公告 */}
        <View style={styles.noticeBox}>
          <Text style={styles.noticeTag}>公告</Text>
          <Text style={styles.noticeTitle} numberOfLines={1} ellipsizeMode="tail">关于2024元旦学校放假通知关于2024元旦学校放假通知</Text>
          <TouchableOpacity onPress={() => navigation.navigate('')} >
            <Text style={styles.noticeMore}>更多</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.topControl}>
          {/* 考勤打卡、发起申请、待办事项、工作汇报 */}
          <View style={styles.tabBox}>
            <TouchableOpacity onPress={() => navigation.navigate('AattendanceClockInTabs')} style={styles.tabItem}>
              <View style={styles.tabImgBox}>
                <Image
                  style={styles.tabImg}
                  source={ImageData[1].url}
                />
              </View>
              <Text style={styles.tabTiitle}>考勤打卡</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('')} style={styles.tabItem}>
              <View style={styles.tabImgBox}>
                <Image
                  style={styles.tabImg}
                  source={ImageData[2].url}
                />
              </View>
              <Text style={styles.tabTiitle}>发起申请</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('ToDoList')} style={styles.tabItem} >
              <View style={styles.tabImgBox}>
                <Image
                  style={styles.tabImg}
                  source={ImageData[3].url}
                />
              </View>
              <Text style={styles.tabTiitle}>
                <View style={styles.tipDot}></View> 待办事项
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('')} style={styles.tabItem}>
              <View style={styles.tabImgBox}>
                <Image
                  style={styles.tabImg}
                  source={ImageData[4].url}
                />
              </View>
              <Text style={styles.tabTiitle}>工作汇报</Text>
            </TouchableOpacity>
          </View>
          <SpliteLine color='#000'></SpliteLine>
          {/* 消息 */}
          <View style={styles.msgBox}>
            <TouchableOpacity onPress={() => navigation.navigate('')} style={styles.msgItem}>
              <View style={styles.msgLeft}>
                <View style={styles.msgDot}></View>
                <Text style={styles.msgTitle} numberOfLines={1} ellipsizeMode="tail">
                  您的请假审批已经通过，请注意查收您的请假审批已经通过，请注意查收
                </Text>
              </View>
              <Text style={styles.msgDate}>01-17 24:00</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('')} style={styles.msgItem}>
              <View style={styles.msgLeft}>
                <View style={styles.msgDot}></View>
                <Text style={styles.msgTitle} numberOfLines={1} ellipsizeMode="tail">
                  您的请假审批已经通过，请注意查收
                </Text>
              </View>
              <Text style={styles.msgDate}>01-17 24:00</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* 常用 */}
        <View style={styles.topControl}>
          <View style={styles.commonUseTitleBox}>
            <Text style={styles.commonUseTitle}>常用</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Staging')}>
              <Text style={styles.noticeMore}>更多</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.commonUseContent}>
            <TouchableOpacity onPress={() => navigation.navigate('AattendanceClockInTabs')} style={styles.commonUseItem}>
              <View style={styles.appModuleLogo}>
                <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
              </View>
              <Text style={styles.appModuleTitle}>考勤打卡</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* 党务、德育、教学、教师、安全、总务。。。 */}
        <View style={[ styles.bottomBox]}>
          <HomeMaterialTabs></HomeMaterialTabs>
        </View>

        {/* <Text>
          首页
          <Button
                  title="Go to 待办事项"
                  onPress={() => navigation.navigate('ToDoList')}
                />
                <Button
                  title="Go to 组织生活"
                  onPress={() => navigation.navigate('OrganizationalLifeTabs')}
                />
                <Button
                  title="Go to 班主任工作-班级"
                  onPress={() => navigation.navigate('ClassWorkClass')}
                />
        </Text> */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  bodyBox: {
    paddingTop: 13,
    paddingBottom: 13,
    paddingRight: 8,
    paddingLeft: 8,
  },
  hello: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 10,
    marginLeft: 21,
  },
  bannerImg: {
    width: '100%',
  },
  noticeBox: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: 7,
    paddingRight: 7,
    marginTop: 14,
    marginBottom: 10,
  },
  noticeTag: {
    width: 40,
    height: 19,
    textAlign: 'center',
    color: ' rgba(238,48,48,1)',
    backgroundColor: 'rgba(255,227,227,1)',
    fontSize: 12,
    lineHeight: 19,
    borderRadius: 3
  },
  noticeTitle: {
    flex: 1,
    paddingLeft: 7,
    paddingRight: 7,
    fontSize: 14,
    lineHeight: 20,
    color: '#000000'
  },
  noticeMore: {
    backgroundColor: 'rgba(0,0,0,0)',
    color: 'rgba(0,122,246,1)'
  },
  topControl: {
    // height: 195,
    // minHeight: 195,
    backgroundColor: '#fff',
    borderRadius: 5,
    marginBottom: 10,
  },
  tabBox: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 20,
    paddingRight: 20,
    paddingTop: 15,
    paddingBottom: 15,
  },
  tabItem: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  tabImgBox: {
    width: 55,
    height: 55,
    backgroundColor: '#EEF1F6',
    borderRadius: 50,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  tabImg: {
    width: 28,
    height: 28,
  },
  tabTiitle: {
    fontSize: 13,
    color: '#000000',
    marginTop: 7,
  },
  tipDot: {
    width: 7,
    height: 7,
    borderRadius: 7,
    backgroundColor: '#FF0816'
  },
  // 消息
  msgBox: {
    paddingLeft: 30,
    paddingRight: 30,
    paddingVertical: 7,
  },
  msgItem: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    flex: 1,
  },
  msgLeft: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flex: 1
  },
  msgDot: {
    width: 7,
    height: 7,
    borderRadius: 7,
    backgroundColor: '#007AF6',
    marginRight: 10
  },
  msgTitle: {
    color: '#000000',
    flex: 1
  },
  msgDate: {
    fontSize: 13
  },
  // 常用
  commonUseTitleBox: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 20,
    paddingRight: 20,
    paddingTop: 15,
    paddingBottom: 5,
  },
  commonUseTitle: {
    fontSize: 14,
    color: '#333333'
  },
  commonUseContent: {
    paddingLeft: 10,
    paddingRight: 10,
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  commonUseItem: {
    width: '25%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25
  },
  appModuleLogo: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(0,122,246,1)',
    borderRadius: 10,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  appModuleImg: {
    fontFamily: "iconfont",
    color: '#ffffff',
    fontSize: 20,
  },
  appModuleTitle: {
    fontSize: 13,
    color: '#000000',
    marginTop: 7
  },
  bottomBox: {
    height:360,
    marginBottom: 30,
    backgroundColor: '#fff',
    borderRadius: 5,
  }

})


