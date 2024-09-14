import React, { useState, useEffect } from 'react';
import {
  Alert,
  AlertButton,
  Dimensions,
  Platform,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// 路由引入start
import Home from './src/view/RoutingLevelOne/tabViews/Home';
import Login from './src/view/RoutingLevelOne/stackViews/Login';
import Staging from './src/view/RoutingLevelOne/tabViews/Staging';
import News from './src/view/RoutingLevelOne/tabViews/News';
import NewsDetail from './src/view/RoutingLevelOne/stackViews/NewsDetail';
// 发起申请
import AllApplyFor from './src/view/AllApplyFor';
// 关联申请
import RelationApplyFor from './src/view/RoutingLevelOne/stackViews/RelationApplyFor';

import Document from './src/view/RoutingLevelOne/tabViews/Document';
import My from './src/view/RoutingLevelOne/tabViews/My';
import ToDoList from './src/view/RoutingLevelOne/stackViews/ToDoList';
import ToDoDetail from './src/view/RoutingLevelOne/stackViews/ToDoDetail';
import ApplyInfo from './src/view/RoutingLevelOne/stackViews/ApplyInfo';
import ApprovalDetail from './src/view/RoutingLevelOne/stackViews/ApprovalDetail';
// 通知公告
import NoticeList from './src/view/RoutingLevelOne/stackViews/notice/NoticeList';
import NoticeDetail from './src/view/RoutingLevelOne/stackViews/notice/NoticeDetail';
// 校园新闻
import CampusNews from './src/view/CampusNews';
import CampusNewsInfo from './src/view/CampusNewsInfo';
// 工作汇报
import ReportWrite from './src/view/RoutingLevelOne/stackViews/reportWork/ReportWrite';
import ReportTag from './src/view/RoutingLevelOne/stackViews/reportWork/ReportTag';
import ReportList from './src/view/RoutingLevelOne/stackViews/reportWork/ReportList';
import ReportDetail from './src/view/RoutingLevelOne/stackViews/reportWork/ReportDetail';
// 通讯录
import AddressBook from './src/view/RoutingLevelOne/tabViews/AddressBook';
import ContactInfo from './src/view/RoutingLevelOne/stackViews/address/ContactInfo';
import ContactEdit from './src/view/RoutingLevelOne/stackViews/address/ContactEdit';
import AddressBookSearch from './src/view/RoutingLevelOne/tabViews/AddressBookSearch';
// 我的
import MyEdit from './src/view/RoutingLevelOne/stackViews/MyEdit';
// 教学
import DelayService from './src/view/RoutingLevelOne/stackViews/teach/DelayService';
import CourseServiceDetails from './src/view/RoutingLevelOne/stackViews/teach/CourseServiceDetails';
import CourseServiceStudent from './src/view/RoutingLevelOne/stackViews/teach/CourseServiceStudent';
import CourseServicePublish from './src/view/RoutingLevelOne/stackViews/teach/CourseServicePublish';
import InviteTechActivityTab from './src/view/RoutingLevelOne/stackViews/teach/activity/InviteMe';
import MyInitiatedTechActivityTab from './src/view/RoutingLevelOne/stackViews/teach/activity/MyInitiated';
import MyParticipatedInTechActivityTab from './src/view/RoutingLevelOne/stackViews/teach/activity/MyParticipatedIn';

// 年级+班级=》学生
import StudentSelecter from './src/view/component/StudentSelecter';
// 考勤打卡
import ClockIn from './src/view/RoutingLevelOne/tabViews/attendanceClockIn/ClockIn'; //打卡
import ApplyFor from './src/view/RoutingLevelOne/tabViews/attendanceClockIn/ApplyFor'; //申请
import Statistics from './src/view/RoutingLevelOne/tabViews/attendanceClockIn/Statistics'; //统计
import StatisticsTeam from './src/view/RoutingLevelOne/tabViews/attendanceClockIn/StatisticsTeam';
import StatisticsSubordinate from './src/view/RoutingLevelOne/tabViews/attendanceClockIn/StatisticsSubordinate';

import ApplyAdd from './src/view/RoutingLevelOne/stackViews/ApplyAdd'; //请假申请
import ClockDetails from './src/view/RoutingLevelOne/stackViews/attendanceClockIn/ClockDetails';//明细详情
import ClockDetailsTeam from './src/view/RoutingLevelOne/stackViews/attendanceClockIn/ClockDetailsTeam';//团队明细详情
import ClockDetailsSubordinate from './src/view/RoutingLevelOne/stackViews/attendanceClockIn/ClockDetailsSubordinate';
// 考勤管理
import AttendanceManagementInitiated from './src/view/RoutingLevelOne/tabViews/attendanceManagement/attendanceManagementInitiated'; //考勤管理-我发起的
import AuditAttendance from './src/view/RoutingLevelOne/tabViews/attendanceManagement/AuditAttendance';////考勤管理-我审批的tabs
// 组织生活
import MyInitiatedOrganizationalLifeTab from './src/view/RoutingLevelOne/tabViews/organizationalLifeTabViews/MyInitiated';
import InviteMeOrganizationalLifeTab from './src/view/RoutingLevelOne/tabViews/organizationalLifeTabViews/InviteMe';
import MyParticipatedInOrganizationalLifeTab from './src/view/RoutingLevelOne/tabViews/organizationalLifeTabViews/MyParticipatedIn';
import ReleaseActivity from './src/view/RoutingLevelOne/stackViews/ReleaseActivity';
import SelectPersonnel from './src/view/RoutingLevelOne/stackViews/SelectPersonnel';
import SelectLocation from './src/view/RoutingLevelOne/stackViews/SelectLocation';
import OrganizationalActivityDetail from './src/view/RoutingLevelOne/stackViews/party/OrganizationalActivityDetail';
import SignInPeople from './src/view/RoutingLevelOne/stackViews/party/SignInPeople';
import LeavePeople from './src/view/RoutingLevelOne/stackViews/party/LeavePeople';
//志愿服务
import MyInitiatedVolunteerTab from './src/view/RoutingLevelOne/tabViews/volunteer/MyInitiated';
import InviteMeVolunteerTab from './src/view/RoutingLevelOne/tabViews/volunteer/InviteMe';
import MyParticipatedInVolunteerTab from './src/view/RoutingLevelOne/tabViews/volunteer/MyParticipatedIn';
//党务公开
import PartyPublicTab from './src/view/RoutingLevelOne/stackViews/party/PartyPublic';
import PartyPublicDetail from './src/view/RoutingLevelOne/stackViews/party/PartyPublicDetail';
//党务学习
import StudyReport from './src/view/component/flowApplyForm/StudyReport';
//党务活动请假申请
import PartyOrgApply from './src/view/component/flowApplyForm/PartyOrgApply';
import RelationOrg from './src/view/RoutingLevelOne/stackViews/party/RelationOrg';
// 选择人员通用
import SelectPersonnelCommon from './src/view/RoutingLevelOne/stackViews/SelectPersonnelCommon';
import SelectPersonnelCommonSearch from './src/view/RoutingLevelOne/stackViews/SelectPersonnelCommonSearch';
import { SafeAreaView } from 'react-native-safe-area-context';
// import ClassWorkClass from './src/view/moralEdu/ClassWorkClass';
import { Text } from 'react-native-animatable';
// 选择科室部门通用
import SelectDepartmentCommonSearch from "./src/view/RoutingLevelOne/stackViews/SelectDepartmentCommonSearch"
import SelectDepartmentCommon from "./src/view/RoutingLevelOne/stackViews/SelectDepartmentCommon"
// 路由引入end

import Storage from './src/Storage';
import StudentDetail from './src/view/moralEdu/StudentDetail';
import StudentEdit from './src/view/moralEdu/StudentEdit';
import ClassCheckList from './src/view/moralEdu/ClassCheckList';
import ClassWorkUpload from './src/view/moralEdu/ClassWorkUpload';
import ClassWorkDetail from './src/view/moralEdu/ClassWorkDetail';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import MEActiveList from './src/view/moralEdu/MEActiveList';
import MEActiveDetail from './src/view/moralEdu/MEActiveDetail';
import StudentOrgList from './src/view/moralEdu/StudentOrgList';
import StudentOrgDetail from './src/view/moralEdu/StudentOrgDetail';
import GraduateList from './src/view/moralEdu/GraduateList';
import GraduateDetail from './src/view/moralEdu/GraduateDetail';
import { Badge } from 'react-native-paper';
import MyClass from './src/view/moralEdu/MyClass';
import MyWork from './src/view/moralEdu/MyWork';
//团员申请

import MemberApply from './src/view/component/flowApplyForm/MemberApply';

//学籍申请

import SchoolStatusApply from './src/view/component/flowApplyForm/SchoolStatusApply';
//午休午餐
import NoonBreakStudent from './src/view/moralEdu/noonbreak/NoonBreakStudent';
import NoonBreakPeople from './src/view/RoutingLevelOne/stackViews/party/NoonBreakPeople';
import LaunchBreakApply from './src/view/component/flowApplyForm/LaunchBreakApply';
// 校园安全-值班信息
import DutyInformation from './src/view/RoutingLevelOne/stackViews/duty/DutyInformation';
import DutyClockIn from './src/view/RoutingLevelOne/stackViews/duty/DutyClockIn';
import DutyRecords from './src/view/RoutingLevelOne/stackViews/duty/DutyRecords';
// 校园安全-值班统计
import DutyStatistics from './src/view/RoutingLevelOne/stackViews/duty/DutyStatistics';
// 校园安全—安全培训
import SafetyTrainingList from './src/view/RoutingLevelOne/stackViews/duty/SafetyTrainingList';
import SafetyTrainingDetail from './src/view/RoutingLevelOne/stackViews/duty/SafetyTrainingDetail';

// 校园安全——岗位职责
import JobResponsibilityList from './src/view/RoutingLevelOne/stackViews/duty/JobResponsibilityList';
import JobResponsibilityDetail from './src/view/RoutingLevelOne/stackViews/duty/JobResponsibilityDetail';
import JobResponsibilitySign from './src/view/RoutingLevelOne/stackViews/duty/JobResponsibilitySign';
// 教学-学校活动
import MyInitiatedSchoolActivityTab from './src/view/RoutingLevelOne/tabViews/SchoolActivityViews/MyInitiated';
import InviteMeSchoolActivityTab from './src/view/RoutingLevelOne/tabViews/SchoolActivityViews/InviteMe'
import MyParticipatedSchoolActivityTab from './src/view/RoutingLevelOne/tabViews/SchoolActivityViews/MyParticipatedIn';
import SchoolActivityDetail from './src/view/RoutingLevelOne/stackViews/duty/SchoolActivityDetail';
import SchoolActivitySignInPeople from './src/view/RoutingLevelOne/stackViews/duty/SignInPeople';
import SchoolActivityLeavePeople from './src/view/RoutingLevelOne/stackViews/duty/LeavePeople';
// 总务
// 资产信息
import AssetInformation from './src/view/generalaffairs/AssetInformation';
// 资产信息——详情
import AssetShowInfo from './src/view/generalaffairs/AssetShowInfo';
// 资产入库
import AssetInStore from './src/view/generalaffairs/AssetInStore';
// 资产修改
import AssetEdit from './src/view/generalaffairs/AssetEdit';
// 新增资产盘点
import AssetTakeStockAdd from './src/view/generalaffairs/AssetTakeStockAdd';
// 资产采购
import AssetPurchase from './src/view/generalaffairs/AssetPurchase';
// 资产处置
import AssetsDisposal from './src/view/generalaffairs/AssetsDisposal';
// 物品管理
import GoodsManage from './src/view/generalaffairs/GoodsManage';
// 物品领用
import GoodSrecieve from './src/view/generalaffairs/GoodSrecieve';
// 物品新增
import GoodsAdd from './src/view/generalaffairs/GoodsAdd';
// 仓库管理
import StoreManage from './src/view/generalaffairs/StoreManage';
// 仓库管理新增
import StoreManageAdd from './src/view/generalaffairs/StoreManageAdd';
// 仓库详情
import StoreManageInfo from './src/view/generalaffairs/StoreManageInfo';
// 资产报修
import AssetRepair from './src/view/generalaffairs/AssetRepair';
// 物品入库
import GoodsInStore from './src/view/generalaffairs/GoodsInStore';
// 物品详情页
import GoodsInfo from './src/view/generalaffairs/GoodsInfo';

import notifee, {
  EventType,
  AuthorizationStatus,
} from '@notifee/react-native';
import ClassSelecter from './src/view/component/ClassSelecter';
import DeviceInfo from 'react-native-device-info';
import RNFetchBlob from 'rn-fetch-blob';
import { apiGet, BASE_URL } from './src/request/http';
import Api from './src/request/api/Api';
import Toast from 'react-native-toast-hybrid';
import TeacherInfo from './src/view/teacher/TeacherInfo';
import TeacherWorkExperience from './src/view/teacher/TeacherWorkExperience';
import AppContext from './src/view/component/AppContext';
import TeacherResultDetail from './src/view/teacher/TeacherResultDetail';
import TearcherWork from './src/view/teacher/TeacherWork';
import FlowList from './src/view/component/FlowList/FlowList';
import TrainingReport from './src/view/teacher/TrainingReport';
import TrainingReportDetail from './src/view/teacher/TrainingReportDetail';
import SelectStudents from './src/view/RoutingLevelOne/stackViews/teach/SelectStudents';
import TecherTrainingRecordsDetial from './src/view/teacher/TecherTrainingRecordsDetial';
import ScanScreen from './src/view/component/qrCode/ScanScreen';
import JPush from 'jpush-react-native';
import ChangeCourse from './src/view/teacher/ChangeCourse';
import TechActivityDetail from './src/view/RoutingLevelOne/stackViews/teach/activity/TechActivityDetail';
import TechActivityPeople from './src/view/RoutingLevelOne/stackViews/teach/activity/TechActivityPeople';
import DocumentSearch from './src/view/RoutingLevelOne/tabViews/DocumentSearch';
import Register from './src/view/RoutingLevelOne/stackViews/Register';


import ClockInRule from './src/view/RoutingLevelOne/tabViews/attendanceClockIn/ClockInRule';
import { Provider, useSelector } from 'react-redux';
import RequxStore from './src/view/component/ReduxStore';
import ScanLogin from './src/view/RoutingLevelOne/tabViews/ScanLogin';
// 两个类型，Tab是在底部分按钮,Stack是同级别的页面，一般是Stack里放Tab，每个Tab是一个页面。
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const TopTab = createMaterialTopTabNavigator();
// 第一层级路由
function App() {
  // const [isLoading, setIsLoading] = useState(true);
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [status, setStatus] = useState({isLoading:true,isLoggedIn:false,readNum:0});

  //未读条数
  const [noRead, setNoRead] = useState(0);
  //判断通知权限
  const requestUserPermission = async () => {
    const settings = await notifee.requestPermission();

    if (settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED) {
      console.log('Permission settings:', settings);
    } else {
      console.log('User declined permissions');
    }
  };

  useEffect(() => {
    (async () => {
      await requestUserPermission();
    })();
  }, []);
  const noreadSize= async(isLoggedIn:any,isLoading:any)=>{
    // setNoRead(3);
    let readNum:any=0;
    if(isLoggedIn){
      const res= await apiGet(Api.message.unreadCount);

      console.log("首页的未读消息", res.data.data)
      if (res.data.success && res.data.data != undefined) {
          // setNoRead(res.data.data);

          readNum = parseInt(res.data.data)
          JPush.setBadge({appBadge: readNum, badge: readNum});

      }
    }
    setStatus({...status,isLoading:isLoading,isLoggedIn:isLoggedIn,readNum:readNum});
}
  useEffect(() => {
    // console.log('deviceInfo:', "~" + DeviceInfo.getUniqueIdSync() + "=>" + DeviceInfo.getBrand() + "=>" + DeviceInfo.getDeviceNameSync()+"=>"+DeviceInfo.getReadableVersion()+"=>"+DeviceInfo.getBuildNumber());
    if (Platform.OS === 'android') {
       updateApp();
    }
    checkUser()
  }, []);



  const checkUser = async()=>{

    const tokenValue=await Storage.get('EWS_Token_RN');
      let isLoggedIn = tokenValue ? true : false;
      const userInfo= await Storage.get('userInfo');
      console.log("xxxxxxxxxxxxxxxxx",userInfo)
        if (userInfo) {
          // setIsLoggedIn(isLoggedIn);
          // setIsLoading(false);
          noreadSize(isLoggedIn,false);
        } else {
          // setIsLoading(false);
          // setIsLoggedIn(false);
          noreadSize(false,false);
        }
  }



  // 一级路由配置tabs页面
  function RoutingLevelOneTabs() {
  const messageCount = useSelector((state:any)=> state.customEventData);
    return (
        <Tab.Navigator
          initialRouteName="Home"
          backBehavior='initialRoute'
          screenOptions={{
            headerStyle: {
              // 设置所有屏幕的头部样式
              backgroundColor: 'white',
            },
            headerTitleAlign: 'center',
            headerTintColor: '#007EFF', // 设置所有屏幕的头部文本颜色
            headerTitleStyle: {
              // 设置所有屏幕的头部标题样式
              fontSize: 18,
              color: '#000',
              fontWeight: 'bold',
            },
            tabBarLabelStyle: styles.tabFont,

          }}
        >
          <Tab.Screen
            name="News"
            component={News}
            options={({ navigation }) => ({
              title: '消息',
              tabBarIcon: ({ focused }) => (
                <View style={messageCount > 0 ? { flex: 1 } : {}}>
                  <View
                    style={messageCount > 0 ? {
                      justifyContent: 'center',
                      alignItems: 'center',
                      position: 'absolute',
                    } : {}}>
                    <Text
                      style={messageCount > 0 ? {
                        fontFamily: 'iconfont',
                        fontSize: 23,
                        color: focused ? '#007EFF' : '#ccc',
                        zIndex: 1,
                        right: 4,
                        bottom: -10,
                      } : {
                        fontFamily: 'iconfont',
                        fontSize: 23,
                        color: focused ? '#007EFF' : '#ccc',
                      }}>
                      {'\ue6b4'}
                    </Text>
                  </View>
                  {messageCount > 0 && <Badge
                    size={17}
                    style={{
                      zIndex: 4,
                      backgroundColor: '#c70909',
                      top: 3,
                      right: -8,
                    }}>
                    {messageCount< 100 ? messageCount : '...'}
                  </Badge>}
                </View>
              ),
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {

                    Alert.alert("提示", "确认全部已读?", [
                      {
                        text: '确认', onPress: () => {
                          apiGet(Api.message.readAll).then(res => {
                            if (res.data.success) {
                              // setNoRead(0);
                              setStatus({...status,readNum:0})

                              JPush.setBadge({ appBadge: 0, badge: 0 });

                              Toast.info('操作成功');
                              // Alert.alert('提示','操作成功');
                            } else {
                              Alert.alert('提示', res.data.msg);
                            }
                          });
                        }
                      },
                      { text: '取消', onPress: () => console.log('取消') },
                    ])
                  }}
                >
                  <Text style={styles.rightFont}>全部已读</Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Tab.Screen
            name="Document"
            component={Document}
            options={{
              title: '文档',
              tabBarIcon: ({ focused }) => (
                <Text
                  style={{
                    fontFamily: 'iconfont',
                    fontSize: 23,
                    color: focused ? '#007EFF' : '#ccc',
                  }}>
                  {'\ue703'}
                </Text>
              ),
            }}
          />
          <Tab.Screen
            name="Home"
            component={Home}
            options={{
              title: '工作',
              headerShown: false,
              tabBarIcon: ({ focused }) => (
                <Text
                  style={{
                    fontFamily: 'iconfont',
                    fontSize: 28,
                    color: focused ? '#007EFF' : '#ccc',
                  }}>
                  {'\ue84c'}
                </Text>
              ),
            }}
          />
          <Tab.Screen
            name="AddressBook"
            component={AddressBook}
            options={{
              title: '通讯录',
              tabBarIcon: ({ focused }) => (
                <Text
                  style={{
                    fontFamily: 'iconfont',
                    fontSize: 23,
                    color: focused ? '#007EFF' : '#ccc',
                  }}>
                  {'\ue78c'}
                </Text>
              ),
            }}
          />
          <Tab.Screen
            name="My"
            component={My}
            options={{
              title: '我的',
              tabBarIcon: ({ focused }) => (
                <Text
                  style={{
                    fontFamily: 'iconfont',
                    fontSize: 23,
                    color: focused ? '#007EFF' : '#ccc',
                  }}>
                  {'\ue72d'}
                </Text>
              ),
            }}
          />
        </Tab.Navigator>
    );
  }

  // 工作汇报tabs页面
  function ReportWorkTabs() {
    return (
      <Tab.Navigator screenOptions={{ tabBarLabelStyle: styles.tabFont }}>
        <Tab.Screen
          name="ReportTag"
          component={ReportTag}
          options={{
            title: '写汇报',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue6f5'}
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="ReportList"
          component={ReportList}
          options={{
            title: '看汇报',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue72e'}
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
    );
  }
  // 学校活动tabs页面
  function SchoolActivityTabs() {
    return (
      <Tab.Navigator screenOptions={{ tabBarLabelStyle: styles.tabFont }}>
        <Tab.Screen
          name="InviteMeSchoolActivityTab"
          component={InviteMeSchoolActivityTab}
          options={{
            title: '邀请我的',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue72e'}
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="MyParticipatedSchoolActivityTab"
          component={MyParticipatedSchoolActivityTab}
          options={{
            title: '我参加的',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue736'}
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="MyInitiatedSchoolActivityTab"
          component={MyInitiatedSchoolActivityTab}
          options={{
            title: '我发起的',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue6f5'}
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
    );
  }
  // 组织生活tabs页面
  function OrganizationalLifeTabs() {
    return (
      <Tab.Navigator screenOptions={{ tabBarLabelStyle: styles.tabFont }}>
        <Tab.Screen
          name="InviteMeOrganizationalLifeTab"
          component={InviteMeOrganizationalLifeTab}
          options={{
            title: '邀请我的',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue72e'}
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="MyParticipatedInOrganizationalLifeTab"
          component={MyParticipatedInOrganizationalLifeTab}
          options={{
            title: '我参加的',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue736'}
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="MyInitiatedOrganizationalLifeTab"
          component={MyInitiatedOrganizationalLifeTab}
          options={{
            title: '我发起的',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue6f5'}
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
    );
  }

  // 志愿服务tabs页面
  function VolunteerTabs() {
    return (
      <Tab.Navigator screenOptions={{ tabBarLabelStyle: styles.tabFont }}>
        <Tab.Screen
          name="InviteMeVolunteerTab"
          component={InviteMeVolunteerTab}
          options={{
            title: '邀请我的',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue72e'}
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="MyParticipatedInVolunteerTab"
          component={MyParticipatedInVolunteerTab}
          options={{
            title: '我参加的',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue736'}
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="MyInitiatedVolunteerTab"
          component={MyInitiatedVolunteerTab}
          options={{
            title: '我发起的',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue6f5'}
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
    );
  }
  function TechActivityTabs() {
    return (
      <Tab.Navigator screenOptions={{ tabBarLabelStyle: styles.tabFont }}>
        <Tab.Screen
          name="InviteTechActivityTab"
          component={InviteTechActivityTab}
          options={{
            title: '邀请我的',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue72e'}
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="MyParticipatedInTechActivityTab"
          component={MyParticipatedInTechActivityTab}
          options={{
            title: '我参加的',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue736'}
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="MyInitiatedTechActivityTab"
          component={MyInitiatedTechActivityTab}
          options={{
            title: '我发起的',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue6f5'}
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
    );
  }
  // 党务学习tabs页面
  function PartyStudyTabs() {
    return (
      <FlowList typeCode={'xxsb'} typeName={'党务学习'} dictName={'partyStudyType'} seachFiled={'itemTitle'}></FlowList>
    );
  }
  //党务活动请假申请
  function PartyOrgApplyTabs() {
    return (
      <FlowList typeCode={'hdqj'} typeName={'党务活动请假申请'} dictName={'partyLeaveType'} seachFiled={'itemTitle'}></FlowList>
    );
  }
  //团员申请
  function MembersApplyTabs() {
    return (
      <FlowList typeCode={'tysq'} typeName={'团员申请'} dictName={'membersType'} seachFiled={'itemTitle'}></FlowList>
    );
  }
  //资助申请
  function FundApplyTabs() {
    return (
      <FlowList typeCode={'zjzz'} typeName={'资助申请'} dictName={'fundType'} seachFiled={'itemTitle'}></FlowList>
    );
  }
  //问题上报
  function ProblemReportTabs() {
    return (
      <FlowList typeCode={'wtsb'} typeName={'问题上报'} dictName={'ProblemType'} seachFiled={'itemTitle'}></FlowList>
    );
  }
  //学籍申请
  function SchoolStatusApplyTabs() {
    return (
      <FlowList typeCode={'xjsq'} typeName={'学籍申请'} dictName={'applyType'} seachFiled={'itemTitle'}></FlowList>
    );
  }

  // 午休午餐
  function NoonBreakTabs() {
    return (
      <FlowList typeCode={'wxwc'} typeName={'午休午餐申请'} dictName={'noonBreakType'} seachFiled={'itemTitle'}></FlowList>
    )
  }
  // 资产采购
  function AssetPurchaseTabs() {
    return (
      <FlowList typeCode={'cgsq'} typeName={'资产采购'} dictName={'purchasingType'} seachFiled={'itemTitle'}></FlowList>
    )
  }
  // 资产处置
  function AssetsDisposalTabs(){
    return (
      <FlowList typeCode={'zccz'} typeName={'资产处置'} dictName={'propertyStatus'} seachFiled={'itemTitle'}></FlowList>
    )
  }
  // 物品领用
  function GoodSrecieveTabs(){
    return (
      <FlowList typeCode={'wply'} typeName={'物品领用'} dictName={''} seachFiled={'itemTitle'}></FlowList>
    )
  }
  // 资产报修
  function AssetRepairTabs(){
    return (
      <FlowList typeCode={'zcbx'} typeName={'资产报修'} dictName={'repairType'} seachFiled={'itemTitle'}></FlowList>
    )
  }
  //德育 班主任工作
  function ClassWorkTabs() {
    return (
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#007EFF',
          tabBarInactiveTintColor: '#999',
          tabBarLabelStyle: styles.tabFont,
        }}>
        <Tab.Screen
          name="MyClass"
          component={MyClass}
          options={{
            title: '我的班级',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue6f5'}
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="MyWork"
          component={MyWork}
          options={{
            title: '我的工作',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue72e'}
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
    );
  }

  //党务公开
  function PartyPublicTabs() {
    return (
      <TopTab.Navigator
        screenOptions={{
          tabBarLabelStyle: { fontSize: 15 },
          tabBarActiveTintColor: '#007EFF',
          tabBarInactiveTintColor: '#999',
          tabBarScrollEnabled: true,
          tabBarItemStyle: { width: Dimensions.get('window').width * 0.28 }
        }}>
        <TopTab.Screen
          name="党员发展"
          component={PartyPublicTab}
          initialParams={{ type: 'develop' }}
          options={{ title: '党员发展' }}
        />
        <TopTab.Screen
          name="党费收缴"
          component={PartyPublicTab}
          initialParams={{ type: 'collection' }}
          options={{ title: '党费收缴' }}
        />
        <TopTab.Screen
          name="党费使用"
          component={PartyPublicTab}
          initialParams={{ type: 'use' }}
          options={{ title: '党费使用' }}
        />
        <TopTab.Screen
          name="十佳党员"
          component={PartyPublicTab}
          initialParams={{ type: 'top' }}
          options={{ title: '十佳党员' }}
        />
        <TopTab.Screen
          name="民主评议"
          component={PartyPublicTab}
          initialParams={{ type: 'democratic' }}
          options={{ title: '民主评议' }}
        />
      </TopTab.Navigator>
    );
  }

  //教师模块
  //教师档案
  function TeacherInfoTab() {
    return (
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#007EFF',
          tabBarInactiveTintColor: '#999',
          tabBarLabelStyle: styles.tabFont,
        }}>
        <Tab.Screen
          name="TeacherInfo"
          component={TeacherInfo}
          options={{
            title: '档案信息',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue6f5'}
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="TeacherWork"
          component={TearcherWork}
          options={{
            title: '课程工作',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue72e'}
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
    );
  }
  // 教师培训
  function TeacherTrainTabs() {
    return (
      <FlowList typeCode={'jspx'} typeName={'教师培训'} dictName={'noonBreakType'} seachFiled={'itemTitle'}></FlowList>
    )
  }
  //教师成果
  function TeacherResultTabs() {
    return (
      <FlowList typeCode={'jscg'} typeName={'教师成果'} dictName={'noonBreakType'} seachFiled={'itemTitle'}></FlowList>
    )
  }
  // 督导检查
  function SupervisoryInspectionTabs() {
    return (
      <FlowList typeCode={'ddjc'} typeName={'督导检查'} dictName={''} seachFiled={'itemTitle'}></FlowList>
    );
  }




  // 考勤打卡tabs页面
  function AattendanceClockInTabs() {
    return (
      <Tab.Navigator screenOptions={{ tabBarLabelStyle: styles.tabFont }}>
        <Tab.Screen
          name="ClockIn"
          component={ClockIn}
          options={{
            title: '打卡',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue6ad'}
              </Text>
            ),
          }}
        />

        <Tab.Screen
          name="ApplyFor"
          component={ApplyFor}
          options={{
            title: '申请',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue73e'}
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="Statistics"
          component={Statistics}
          options={{
            title: '统计',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue861'}
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
    );
  }

  // 考勤管理tabs页面
  function AttendanceManagementTabs() {
    return (
      <Tab.Navigator screenOptions={{ tabBarLabelStyle: styles.tabFont }}>
        <Tab.Screen
          name="AttendanceManagementInitiated"
          component={AttendanceManagementInitiated}
          options={{
            title: '我发起的',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue73e'}
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="AuditAttendance"
          component={AuditAttendance}
          options={{
            title: '我审批的',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 23,
                  color: focused ? '#007EFF' : '#ccc',
                }}>
                {'\ue737'}
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
    );
  }


  const updateApp = async () => {

    var versionInfo = await apiGet(Api.appVersion)
    console.log("versionInfo",versionInfo.data)
    if (versionInfo.data.success&&versionInfo.data.data&& DeviceInfo.getVersion() !== versionInfo.data.data.versionName) {

      let configs:AlertButton[]=[
        {
          text: '确定',
          onPress: () => {
            const android = RNFetchBlob.android;
            //配置手机系统通知栏下载文件通知，下载成功后点击通知可运行apk文件
            RNFetchBlob.config({
              fileCache: false,
              appendExt: 'apk',
              path: `${RNFetchBlob.fs.dirs.DownloadDir}/${versionInfo.data.data.apkName}`,
              addAndroidDownloads: {
                useDownloadManager: true,
                title: '卓智软件'+versionInfo.data.data.versionName,
                description: '请及时更新到最新版本！',
                mime: 'application/vnd.android.package-archive',
                path: `${RNFetchBlob.fs.dirs.DownloadDir}/${versionInfo.data.data.apkName}`,
                mediaScannable: true,
                notification: true
              }
            }).fetch(
              'GET',
              `${BASE_URL}/app/${versionInfo.data.data.apkName}`, //apk下载地址
            ).progress({ interval: 250 }, (received, total) => {
              // setpercent(received / total)// 下载进度
            }).then(res => {
              // setpercent(100)
              //下载成功后自动打开安装已下载apk文件
              console.log('安装包准备就绪');
              android.actionViewIntent(
                res.path(),
                'application/vnd.android.package-archive'
              );
            }).catch((err) => {
              console.log('err', err);
            })
          },

          style: 'default',
        },
      ]
      if(!versionInfo.data.data.isForce){
        configs.push({
          text:"取消",
          onPress:()=>{},
          style: 'cancel',
        })
        }

      Alert.alert('版本更新', versionInfo.data.data.description,configs)
    }
  }

  if (status.isLoading) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
  }
  return (

    <SafeAreaView style={[styles.box]}>
      {Platform.OS != 'ios' && (
        <StatusBar
          barStyle="dark-content"
          translucent
          backgroundColor={'white'}
        />
      )}

<Provider store={RequxStore}>
      <NavigationContainer>
        {/*初始化渲染Login页面（隐藏此页面的顶部导航）*/}

        <Stack.Navigator
          initialRouteName={status.isLoggedIn ? 'Home' : 'Login'}
          screenOptions={{
            headerStyle: {
              // 设置所有屏幕的头部样式
              backgroundColor: 'white',
            },
            headerTitleAlign: 'center',
            headerTintColor: '#007EFF', // 设置所有屏幕的头部文本颜色
            headerTitleStyle: {
              // 设置所有屏幕的头部标题样式
              fontSize: 18,
              color: '#000',
              fontWeight: 'bold',
            },
            gestureEnabled: true, // 是否启用手势返回
          }}>
          {/* 一级路由tab页 */}
          <Stack.Screen
            name="RoutingLevelOneTabs"
            component={RoutingLevelOneTabs}
            options={{ title: '', headerShown: false }}
          />
          {/* 工作汇报tab页 */}
          <Stack.Screen
            name="ReportWorkTabs"
            component={ReportWorkTabs}
            options={{ title: '工作汇报' }}
          />
          <Stack.Screen
            name="ReportDetail"
            component={ReportDetail}
            options={{ title: '工作汇报' }}
          />
          <Stack.Screen
            name="ReportWrite"
            component={ReportWrite}
            options={{ title: '工作汇报' }}
          />
          <Stack.Screen
            name="AddressBookSearch"
            component={AddressBookSearch}
            options={{ title: '通讯录' }}
          />
          {/* 校园新闻 */}
          <Stack.Screen name="CampusNews" component={CampusNews} options={{ title: '校园新闻' }} />
          <Stack.Screen name="CampusNewsInfo" component={CampusNewsInfo} options={{ title: '校园新闻' }} />
          {/* 通知公告 */}
          <Stack.Screen name="NoticeList" component={NoticeList} options={{ title: '通知公告' }} />
          <Stack.Screen name="NoticeDetail" component={NoticeDetail} options={{ title: '通知公告' }} />
          <Stack.Screen name='ClockInRule' component={ClockInRule} options={{ title: '考勤规则' }} />

          {/* 发起申请 */}
          <Stack.Screen name="AllApplyFor" component={AllApplyFor} options={{ title: '发起申请' }} />
          {/* 组织生活tab页 */}
          <Stack.Screen
            name="OrganizationalLifeTabs"
            component={OrganizationalLifeTabs}
            options={{ title: '组织生活' }}
          />
          <Stack.Screen
            name="OrganizationalActivityDetail"
            component={OrganizationalActivityDetail}
            options={{ title: "" }}
          />
          <Stack.Screen
            name="TechActivityDetail"
            component={TechActivityDetail}
            options={{ title: "教学活动" }}
          />
          <Stack.Screen
            name="SignInPeople"
            component={SignInPeople}
            options={{ title: '签到人员' }}
          />
          <Stack.Screen
            name="TechActivityPeople"
            component={TechActivityPeople}
            options={{ title: '签到人员' }}
          />
          <Stack.Screen
            name="LeavePeople"
            component={LeavePeople}
            options={{ title: '请假人员' }}
          />
          {/* 通讯录 */}
          <Stack.Screen
            name="ContactInfo"
            component={ContactInfo}
            options={{ title: '通讯录' }}
          />
          <Stack.Screen
            name="ContactEdit"
            component={ContactEdit}
            options={{ title: '编辑资料' }}
          />
          {/* 我的 */}
          <Stack.Screen
            name="MyEdit"
            component={MyEdit}
            options={{ title: '编辑资料' }}
          />
          {/* 教学：延时服务 */}
          <Stack.Screen
            name="DelayService"
            component={DelayService}
            options={({ navigation }) => ({
              title: '延时服务',
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => navigation.navigate('Home')}
                >
                  <Text
                    style={styles.rightFont}
                    onPress={() => {
                      navigation.navigate('CourseServicePublish');
                    }}>
                    发布
                  </Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="CourseServiceDetails"
            component={CourseServiceDetails}
            options={{ title: '课程服务' }}
          />
          <Stack.Screen
            name="CourseServiceStudent"
            component={CourseServiceStudent}
            options={{ title: '上课学生' }}
          />
          <Stack.Screen
            name="CourseServicePublish"
            component={CourseServicePublish}
            options={{ title: '课程发布' }}
          />
          <Stack.Screen
            name="SelectStudents"
            component={SelectStudents}
            options={{ title: '选择学生' }}
          />
          <Stack.Screen
            name="StudentSelecter"
            component={StudentSelecter}
            options={{ title: '选择学生' }}
          />
          {/* 志愿服务tab页 */}
          <Stack.Screen
            name="VolunteerTabs"
            component={VolunteerTabs}
            options={{ title: '志愿服务' }}
          />
          {/* 志愿服务tab页 */}
          <Stack.Screen
            name="TechActivityTabs"
            component={TechActivityTabs}
            options={{ title: '教学活动' }}
          />
          {/* 党务公开tab页 */}
          <Stack.Screen
            name="PartyPublicTabs"
            component={PartyPublicTabs}
            options={{ title: '党务公开' }}
          />
          <Stack.Screen
            name="PartyPublicDetail"
            component={PartyPublicDetail}
            options={{ title: '党务公开详情' }}
          />
          {/* 党务学习tab页 */}
          <Stack.Screen
            name="PartyStudyTabs"
            component={PartyStudyTabs}
            options={({ navigation }) => ({
              title: '党务学习',
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('ApplyAdd', {
                      category: 'xxsb',
                      title: '学习上报',
                      backPath: 'MyInitiatedPartyStudyTab',
                    });
                  }}
                >

                  <Text style={styles.rightFont}>上报</Text>
                </TouchableOpacity>
              ),
            })}
          />
          {/* 党务活动申请tab页 */}
          <Stack.Screen
            name="PartyOrgApplyTabs"
            component={PartyOrgApplyTabs}
            options={({ navigation }) => ({
              title: '党务活动请假',
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('ApplyAdd', {
                      category: 'hdqj',
                      title: '党务活动请假申请',
                      backPath: 'MyInitiatedPartyOrgApplyTab',
                    });
                  }}
                >
                  <Text style={styles.rightFont}>申请</Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="StudyReport"
            component={StudyReport}
            options={{ title: '学习上报' }}
          />
          <Stack.Screen
            name="PartyOrgApply"
            component={PartyOrgApply}
            options={{ title: '党务活动请假申请' }}
          />
          <Stack.Screen
            name="RelationOrg"
            component={RelationOrg}
            options={{ title: '关联活动' }}
          />
          <Stack.Screen
            name="NoonBreakPeople"
            component={NoonBreakPeople}
            options={{ title: '申请学生名单' }}
          />
          {/* 一级路由同级页面 */}
          <Stack.Screen
            name="Login"
            component={Login}
            options={{ title: '登录', headerShown: false }}
          />
           <Stack.Screen
            name="Register"
            component={Register}
            options={{ title: '用户注册' }}
          />
          <Stack.Screen
            name="Staging"
            component={Staging}
            options={{ title: '工作台' }}
          />
          <Stack.Screen
            name="ToDoList"
            component={ToDoList}
            options={{ title: '待办事项' }}
          />
          <Stack.Screen
            name="ToDoDetail"
            component={ToDoDetail}
            options={{ title: '待办事项详情' }}
          />
          <Stack.Screen
            name="ApplyInfo"
            component={ApplyInfo}
            options={{ title: '待办事项详情' }}
          />
          <Stack.Screen
            name="NewsDetail"
            component={NewsDetail}
            options={{ title: '消息详情' }}
          />
          <Stack.Screen
            name="ApprovalDetail"
            component={ApprovalDetail}
            options={{ title: '审批事项详情' }}
          />
          {/* 考勤打卡相关 */}
          <Stack.Screen
            name="StatisticsTeam"
            component={StatisticsTeam}
            options={{ title: '团队考勤' }}
          />
          <Stack.Screen
            name="StatisticsSubordinate"
            component={StatisticsSubordinate}
            options={{ title: '统计' }}
          />
          <Stack.Screen
            name="AattendanceClockInTabs"
            component={AattendanceClockInTabs}
            options={{ title: '考勤打卡' }}
          />
          <Stack.Screen
            name="AssetPurchaseTabs"
            component={AssetPurchaseTabs}
            // options={{ title: '资产采购' }}
            options={({ navigation }) => ({
              title: "资产采购",
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('ApplyAdd', {
                      category: 'cgsq',
                      title: '资产采购',
                      backPath: 'AssetPurchaseTabs'
                    });
                  }}

                ><Text style={styles.rightFont}>申请</Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="AssetsDisposalTabs"
            component={AssetsDisposalTabs}
            // options={{ title: '资产处置' }}
            options={({ navigation }) => ({
              title: "资产处置",
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('ApplyAdd', {
                      category: 'zccz',
                      title: '资产处置',
                      backPath: 'AssetsDisposalTabs'
                    });
                  }}

                ><Text style={styles.rightFont}>申请</Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="GoodSrecieveTabs"
            component={GoodSrecieveTabs}
            // options={{ title: '物品领用' }}
            options={({ navigation }) => ({
              title: "物品领用",
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('ApplyAdd', {
                      category: 'wply',
                      title: '物品领用',
                      backPath: 'GoodSrecieveTabs'
                    });
                  }}

                ><Text style={styles.rightFont}>申请</Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="AssetRepairTabs"
            component={AssetRepairTabs}
            // options={{ title: '资产报修' }}
            options={({ navigation }) => ({
              title: "资产报修",
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('ApplyAdd', {
                      category: 'zcbx',
                      title: '资产报修',
                      backPath: 'AssetRepairTabs'
                    });
                  }}

                ><Text style={styles.rightFont}>申请</Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="ApplyAdd"
            component={ApplyAdd}
            options={({ navigation, route }) => ({
              title: '请假申请',
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    let title = route.params.title;
                    if (title === '学习上报') {
                      navigation.navigate('PartyStudyTabs')
                    } else if (title === '党务活动请假申请') {
                      navigation.navigate('PartyOrgApplyTabs')
                    } else if (title === '午休午餐申请') {
                      navigation.navigate('NoonBreakTabs')
                    } else if (title === '团员申请') {
                      navigation.navigate('MembersApplyTabs')
                    } else if (title === '学生资助申请') {
                      navigation.navigate('FundApplyTabs')
                    } else if (title === '学籍申请') {
                      navigation.navigate('SchoolStatusApplyTabs')
                    } else if (['请假申请', '销假申请', '补卡申请', '出差申请', '外出申请', '加班申请'].includes(title)) {
                      navigation.navigate('AttendanceManagementTabs')
                    }
                    else if (title === '采购申请') {
                      navigation.navigate('AssetPurchaseTabs')
                    } else if (title === '资产处置') {
                      navigation.navigate('AssetsDisposalTabs')
                    } else if (title === '物品领用') {
                      navigation.navigate('GoodSrecieveTabs')
                    } else if (title === '报修申请') {
                      navigation.navigate('AssetRepairTabs')
                    }
                    else if (title === '问题上报') {
                      navigation.navigate('ProblemReportTabs')
                    }

                    else {
                      navigation.goBack()
                    }
                    // navigation.goBack()
                  }}
                  style={{ marginRight: 15 }}>
                  <Text style={{ fontFamily: "iconfont", color: "#007EFF", fontSize: 25 }} >&#xe796;</Text>
                </TouchableOpacity>
              ),
            })}

          />
          <Stack.Screen
            name="ClockDetails"
            component={ClockDetails}
            options={{ title: '明细详情' }}
          />
          <Stack.Screen
            name="ClockDetailsTeam"
            component={ClockDetailsTeam}
            options={{ title: '明细详情' }}
          />
          <Stack.Screen
            name="ClockDetailsSubordinate"
            component={ClockDetailsSubordinate}
            options={{ title: '明细详情' }}
          />
          {/* 考勤管理 */}
          <Stack.Screen
            name="AttendanceManagementTabs"
            component={AttendanceManagementTabs}
            options={({ navigation }) => ({
              title: '考勤管理',
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => navigation.navigate('AattendanceClockInTabs', { screen: 'ApplyFor' })}
                >
                  <Text style={styles.rightFont}>申请</Text>
                </TouchableOpacity>
              ),
            })}
          />

          {/* 党委相关 */}
          <Stack.Screen
            name="ReleaseActivity"
            component={ReleaseActivity}
            options={{ title: '发布活动' }}
          />
          <Stack.Screen
            name="SelectPersonnel"
            component={SelectPersonnel}
            options={{ title: '选择人员' }}
          />
          <Stack.Screen
            name="SelectLocation"
            component={SelectLocation}
            options={{ title: '选择地点' }}
          />

          {/* 德育 */}
          <Stack.Screen
            name="ClassWork"
            component={ClassWorkTabs}
            options={({ navigation }) => ({
              title: '班级工作'
            })}></Stack.Screen>
          <Stack.Screen
            name="StudentDetail"
            component={StudentDetail}
            options={{ title: '学生详情' }}
          />
          <Stack.Screen
            name="StudentEdit"
            component={StudentEdit}
            options={{ title: '学生信息' }}
          />
          <Stack.Screen
            name="ClassCheckList"
            component={ClassCheckList}
            options={({ navigation }) => ({
              title: '班级检查',
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => navigation.navigate('ClassWorkUpload')}
                >
                  <Text style={styles.rightFont}>上传</Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="ClassWorkUpload"
            component={ClassWorkUpload}
            options={{ title: '上传班级检查' }}></Stack.Screen>
          <Stack.Screen
            name="ClassWorkDetail"
            component={ClassWorkDetail}
            options={{ title: '班级检查' }}></Stack.Screen>
          <Stack.Screen
            name="ClassSelecter"
            component={ClassSelecter}
            options={{ title: '选择班级' }}></Stack.Screen>
          <Stack.Screen
            name="MEActiveList"
            component={MEActiveList}
            options={{ title: '德育活动' }}></Stack.Screen>
          <Stack.Screen
            name="MEActiveDetail"
            component={MEActiveDetail}
            options={{ title: '德育活动详情' }}></Stack.Screen>
          <Stack.Screen
            name="StudentOrgList"
            component={StudentOrgList}
            options={{ title: '学生社团' }}></Stack.Screen>
          <Stack.Screen
            name="StudentOrgDetail"
            component={StudentOrgDetail}
            options={{ title: '社团详情' }}></Stack.Screen>

          <Stack.Screen
            name="NoonBreakStudent"
            component={NoonBreakStudent}
            options={{ title: '申请学生' }}
          ></Stack.Screen>
          <Stack.Screen
            name="NoonBreakTabs"
            component={NoonBreakTabs}
            options={({ navigation }) => ({
              title: "午休午餐",
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('ApplyAdd', {
                      category: 'wxwc',
                      title: '午休午餐申请',
                      backPath: 'NoonBreakTabs'
                    });
                  }}

                ><Text style={styles.rightFont}>申请</Text>
                </TouchableOpacity>
              ),
            })}
          />
          {/* <Stack.Screen
            name="NoonBreakDetail"
            component={NoonBreakDetail}
            options={{ title: '午餐午休详情' }}></Stack.Screen> */}
          <Stack.Screen
            name="GraduateList"
            component={GraduateList}
            options={{ title: '毕业生风采' }}></Stack.Screen>
          <Stack.Screen
            name="GraduateDetail"
            component={GraduateDetail}
            options={{ title: '毕业生详情' }}></Stack.Screen>
          {/* 团员申请tab页 */}
          <Stack.Screen name="MembersApplyTabs" component={MembersApplyTabs}
            options={({ navigation }) => ({
              title: "团员申请",
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('ApplyAdd', {
                      category: 'tysq',
                      title: '团员申请',
                      backPath: 'MyInitiatedMembersApplyTab'
                    });
                  }}

                ><Text style={styles.rightFont}>申请</Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="MemberApply"
            component={MemberApply}
            options={{ title: '团员申请' }}
          />
          {/* 资金申请 */}
          <Stack.Screen name="FundApplyTabs" component={FundApplyTabs}
            options={({ navigation }) => ({
              title: "资助申请",
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('ApplyAdd', {
                      category: 'zjzz',
                      title: '资助申请',
                      backPath: 'MyInitiatedFundApplyTab'
                    });
                  }}

                ><Text style={styles.rightFont}>申请</Text>
                </TouchableOpacity>
              ),
            })}
          />
          {/* 问题上报 */}
          <Stack.Screen name="ProblemReportTabs" component={ProblemReportTabs}
            options={({ navigation }) => ({
              title: "问题上报",
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('ApplyAdd', {
                      category: 'wtsb',
                      title: '问题上报',
                      backPath: 'ProblemReportTabs'
                    });
                  }}

                ><Text style={styles.rightFont}>申请</Text>
                </TouchableOpacity>
              ),
            })}
          />
          {/* 学籍申请 */}
          <Stack.Screen name="SchoolStatusApplyTabs" component={SchoolStatusApplyTabs}
            options={({ navigation }) => ({
              title: "学籍申请",
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('ApplyAdd', {
                      category: 'xjsq',
                      title: '学籍申请',
                      backPath: 'MyInitiatedSchoolStatusApplyTab'
                    });
                  }}

                ><Text style={styles.rightFont}>申请</Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="SchoolStatusApply"
            component={SchoolStatusApply}
            options={{ title: '学籍申请' }}
          />
          <Stack.Screen
            name="LaunchBreakApply"
            component={LaunchBreakApply}
            options={{ title: '午休午餐申请' }}
          />
          {/* 选择人员通用 */}
          <Stack.Screen
            name="SelectPersonnelCommon"
            component={SelectPersonnelCommon}
            options={{ title: '选择人员' }}></Stack.Screen>
          {/* 选择人员通用搜索 */}
          <Stack.Screen
            name="SelectPersonnelCommonSearch"
            component={SelectPersonnelCommonSearch}
            options={{ title: '选择人员' }}></Stack.Screen>
          {/* 选择部门通用 */}
          <Stack.Screen
            name="SelectDepartmentCommon"
            component={SelectDepartmentCommon}
            options={{ title: '选择部门' }}></Stack.Screen>
          {/* 选择部门通用搜索 */}
          <Stack.Screen
            name="SelectDepartmentCommonSearch"
            component={SelectDepartmentCommonSearch}
            options={{ title: '选择部门' }}></Stack.Screen>
          {/* 关联申请 */}
          <Stack.Screen
            name="RelationApplyFor"
            component={RelationApplyFor}
            options={{ title: '关联申请' }}></Stack.Screen>
          {/* 教师模块 */}
          <Stack.Screen
            name='TeacherInfoTab'
            component={TeacherInfoTab}
            options={{ title: '教师档案' }}
          />
          {/* 工作经历 */}
          <Stack.Screen
            name="TeacherWorkExperience"
            component={TeacherWorkExperience}
            options={{ title: '工作经历' }}></Stack.Screen>
          {/* 成果内容 */}
          <Stack.Screen
            name="TeacherResultDetail"
            component={TeacherResultDetail}
            options={{ title: '成果内容' }}></Stack.Screen>

          <Stack.Screen
            name="TeacherTrainTabs"
            component={TeacherTrainTabs}
            options={({ navigation }) => ({
              title: "教师培训",
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('ApplyAdd', {
                      category: 'jspx',
                      title: '教师培训',
                      backPath: 'MyInitiatedSchoolStatusApplyTab'
                    });
                  }}

                ><Text style={styles.rightFont}>申请</Text>
                </TouchableOpacity>
              ),
            })}></Stack.Screen>
          <Stack.Screen
            name="TeacherResultTabs"
            component={TeacherResultTabs}
            options={({ navigation }) => ({
              title: "教师成果",
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('ApplyAdd', {
                      category: 'cgsb',
                      title: '成果上报',
                      backPath: 'MyInitiatedSchoolStatusApplyTab'
                    });
                  }}
                ><Text style={styles.rightFont}>申请</Text>
                </TouchableOpacity>
              ),
            })}></Stack.Screen>
          <Stack.Screen
            name="SupervisoryInspectionTabs"
            component={SupervisoryInspectionTabs}
            options={({ navigation }) => ({
              title: "督导检查",
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('ApplyAdd', {
                      category: 'ddjc',
                      title: '督导检查',
                      backPath: 'SupervisoryInspectionTabs'
                    });
                  }}
                ><Text style={styles.rightFont}>申请</Text>
                </TouchableOpacity>
              ),
            })}></Stack.Screen>
          <Stack.Screen
            name="TrainingReport"
            component={TrainingReport}
            options={{ title: '培训报告' }}></Stack.Screen>
          <Stack.Screen
            name="TrainingReportDetail"
            component={TrainingReportDetail}
            options={{ title: '培训报告详情' }}></Stack.Screen>
          <Stack.Screen
            name="TecherTrainingRecordsDetial"
            component={TecherTrainingRecordsDetial}
            options={{ title: '培训记录详情' }}></Stack.Screen>
          <Stack.Screen
            name="ScanScreen"
            component={ScanScreen}
            options={{ title: '扫码' }}></Stack.Screen>
          <Stack.Screen
            name="ChangeCourse"
            component={ChangeCourse}
            options={{ title: '课程调换' }}></Stack.Screen>

          <Stack.Screen
            name="DocumentSearch"
            component={DocumentSearch}
            options={{ title: '文档搜索' }}></Stack.Screen>





          {/* 校园安全 */}
          <Stack.Screen
            name="DutyInformation"
            component={DutyInformation}
            options={{ title: '值班信息' }}></Stack.Screen>
          <Stack.Screen
            name="DutyClockIn"
            component={DutyClockIn}
            options={{ title: '值班打卡' }}></Stack.Screen>
          <Stack.Screen
            name="DutyRecords"
            component={DutyRecords}
            options={{ title: '值班记录' }}></Stack.Screen>
          <Stack.Screen
            name="DutyStatistics"
            component={DutyStatistics}
            options={{ title: '明细详情' }}></Stack.Screen>
          <Stack.Screen
            name="SafetyTrainingList"
            component={SafetyTrainingList}
            options={{ title: '安全培训' }}></Stack.Screen>
          <Stack.Screen
            name="SafetyTrainingDetail"
            component={SafetyTrainingDetail}
            options={{ title: '安全培训详情' }}></Stack.Screen>
            <Stack.Screen
            name="JobResponsibilityList"
            component={JobResponsibilityList}
            options={{ title: '岗位职责' }}></Stack.Screen>
            <Stack.Screen
            name="JobResponsibilityDetail"
            component={JobResponsibilityDetail}
            options={{ title: '岗位职责' }}></Stack.Screen>
          <Stack.Screen
            name="JobResponsibilitySign"
            component={JobResponsibilitySign}
            options={{ title: '签字' }}></Stack.Screen>

          {/* 校园活动 */}
          <Stack.Screen
            name="SchoolActivityDetail"
            component={SchoolActivityDetail}
            options={{ title: "" }}
          />
          <Stack.Screen
            name="SchoolActivitySignInPeople"
            component={SchoolActivitySignInPeople}
            options={{ title: '签到人员' }}
          />
          <Stack.Screen
            name="SchoolActivityLeavePeople"
            component={SchoolActivityLeavePeople}
            options={{ title: '请假人员' }}
          />
          {/* 总务-------------- */}
          <Stack.Screen
            name="AssetInformation"
            component={AssetInformation}
            options={{ title: '资产信息' }}
          />
          <Stack.Screen
            name="AssetShowInfo"
            component={AssetShowInfo}
            options={{ title: '资产信息' }}
          />
          <Stack.Screen
            name="AssetEdit"
            component={AssetEdit}
            options={{ title: '资产修改' }}
          />
          <Stack.Screen
            name="AssetTakeStockAdd"
            component={AssetTakeStockAdd}
            options={{ title: '资产盘点' }}
          />
          <Stack.Screen
            name="AssetInStore"
            component={AssetInStore}
            options={{ title: '资产入库' }}
          />
          <Stack.Screen
            name="AssetPurchase"
            component={AssetPurchase}
            options={{ title: '资产采购' }}
          />
          <Stack.Screen
            name="AssetsDisposal"
            component={AssetsDisposal}
            options={{ title: '资产处置' }}
          />
          <Stack.Screen
            name="GoodsAdd"
            component={GoodsAdd}
            options={{ title: '物品新增' }}
          />
          <Stack.Screen
            name="GoodsInStore"
            component={GoodsInStore}
            options={{ title: '物品入库' }}
          />
          <Stack.Screen
            name="GoodsInfo"
            component={GoodsInfo}
            options={{ title: '物品信息' }}
          />
          <Stack.Screen
            name="GoodsManage"
            component={GoodsManage}
            options={({ navigation }) => ({
              title: '物品管理',
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('GoodsAdd', { isEdit: false });
                  }}
                >
                  <Text style={styles.rightFont}>新增</Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="GoodSrecieve"
            component={GoodSrecieve}
            options={{ title: '物品领用' }}
          />
          <Stack.Screen
            name="StoreManageAdd"
            component={StoreManageAdd}
            options={{ title: '新增仓库' }}
          />
          <Stack.Screen
            name="StoreManageInfo"
            component={StoreManageInfo}
            options={{ title: '仓库详情' }}
          />
          <Stack.Screen
            name="StoreManage"
            component={StoreManage}
            options={({ navigation }) => ({
              title: '仓库管理',
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('StoreManageAdd', { isEdit: false });
                  }}
                >
                  <Text style={styles.rightFont}>新增</Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="AssetRepair"
            component={AssetRepair}
            options={{ title: '资产报修' }}
          />
          <Stack.Screen
            name="ScanLogin"
            component={ScanLogin}
            options={{ title: '扫码登录' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      </Provider>
    </SafeAreaView>

  );
}

export default App;

const styles = StyleSheet.create({
  box: {
    flex: 1,
  },
  tabFont: {
    fontSize: 12,
    paddingBottom: 3,
  },
  rightFont: {
    color: '#007EFF',
    fontSize: 18, padding: 5, paddingRight: 15
  }

});
