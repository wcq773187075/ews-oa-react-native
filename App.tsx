import React, { useState, useEffect } from 'react';
import {
    Alert,
    AlertButton,
    Dimensions,
    ImageBackground,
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
import AppPrivacy from './src/view/RoutingLevelOne/stackViews/AppPrivacy';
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
// 公司新闻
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
import MySetting from './src/view/RoutingLevelOne/stackViews/MySetting';
import MyChangePassword from './src/view/RoutingLevelOne/stackViews/MyChangePassword';
import MyCommonEquipment from './src/view/RoutingLevelOne/stackViews/MyCommonEquipment';
import AllCompanyInvoices from './src/view/RoutingLevelOne/stackViews/AllCompanyInvoices';
import CurrentCompanyInvoices from './src/view/RoutingLevelOne/stackViews/CurrentCompanyInvoices';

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



import ReleaseActivity from './src/view/RoutingLevelOne/stackViews/ReleaseActivity';
import SelectLocation from './src/view/RoutingLevelOne/stackViews/SelectLocation';


// 选择人员通用
import SelectPersonnelCommon from './src/view/RoutingLevelOne/stackViews/SelectPersonnelCommon';
import SelectPersonnelCommonSearch from './src/view/RoutingLevelOne/stackViews/SelectPersonnelCommonSearch';
import { SafeAreaView } from 'react-native-safe-area-context';
// import ClassWorkClass from './src/view/moralEdu/ClassWorkClass';
import { Image, Text } from 'react-native-animatable';
// 选择科室部门通用
import SelectDepartmentCommonSearch from "./src/view/RoutingLevelOne/stackViews/SelectDepartmentCommonSearch"
import SelectDepartmentCommon from "./src/view/RoutingLevelOne/stackViews/SelectDepartmentCommon"
// 路由引入end

import Storage from './src/Storage';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import { Badge } from 'react-native-paper';

// 公司安全-值班信息
import DutyInformation from './src/view/RoutingLevelOne/stackViews/duty/DutyInformation';
import DutyClockIn from './src/view/RoutingLevelOne/stackViews/duty/DutyClockIn';
import DutyRecords from './src/view/RoutingLevelOne/stackViews/duty/DutyRecords';
// 公司安全-值班统计
import DutyStatistics from './src/view/RoutingLevelOne/stackViews/duty/DutyStatistics';
// 公司安全—安全培训
import SafetyTrainingList from './src/view/RoutingLevelOne/stackViews/duty/SafetyTrainingList';
import SafetyTrainingDetail from './src/view/RoutingLevelOne/stackViews/duty/SafetyTrainingDetail';

// 公司安全——岗位职责
import JobResponsibilityList from './src/view/RoutingLevelOne/stackViews/duty/JobResponsibilityList';
import JobResponsibilityDetail from './src/view/RoutingLevelOne/stackViews/duty/JobResponsibilityDetail';
import JobResponsibilitySign from './src/view/RoutingLevelOne/stackViews/duty/JobResponsibilitySign';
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

// 财务模块start
import FeeApplication from './src/view/financeModule/FeeApplication';//费用申请
// 费用申请列表
import FeeApplicationInitiated from './src/view/financeModule/FeeApplicationList/FeeApplicationInitiated';
import AuditFeeApplication from './src/view/financeModule/FeeApplicationList/AuditFeeApplication';
import ApplyAddFinance from './src/view/financeModule/ApplicationProcess/ApplyAddFinance';
import ApplyInfoFinance from './src/view/financeModule/ApplicationProcess/ApplyInfoFinance';
import ConsumptionDetails from './src/view/financeModule/ApplicationProcess/components/ConsumptionDetails';
import CostType from './src/view/financeModule/ApplicationProcess/components/CostType';
import SelectCity from './src/view/financeModule/ApplicationProcess/components/SelectCity';
import SearchCity from './src/view/financeModule/ApplicationProcess/components/SearchCity';
// 动态表单关联申请组件页面
import ToDoListComponentPage from './src/view/financeModule/ApplicationProcess/components/ToDoListComponentPage';
// 收款信息
import PaymentInformatiCononentPage from './src/view/financeModule/ApplicationProcess/components/PaymentInformatiComponentPage';
// 付款信息
import ReceiveInformatiCononentPage from './src/view/financeModule/ApplicationProcess/components/ReceiveInformatiCononentPage';
// 随手记列表
import PersonalCostNoticeList from './src/view/financeModule/PersonalCostNotice/PersonalCostNoticeList';
// 我的借款
import MyLoan from './src/view/financeModule/MyLoan';//借款统计
import MyLoanDetail from './src/view/financeModule/MyLoanDetail';//借款详情
// 财务模块end

// 部门工时管理start
import DepartmentalHoursChart from './src/view/hourManage/departmentalHours/DepartmentalHoursChart';//部门工时管理表
import DepartmentaOnePersonlHours from './src/view/hourManage/departmentalHours/DepartmentaOnePersonlHours';//部门下所有人工时管理
import DepartmentaPersonlHours from './src/view/hourManage/departmentalHours/DepartmentaPersonlHours';//部门下某个人工时管理
import ProjectHoursChart from './src/view/hourManage/departmentalHours/ProjectHoursChart';//项目工时报表
// 部门工时管理end

import notifee, {
    EventType,
    AuthorizationStatus,
} from '@notifee/react-native';
import DeviceInfo from 'react-native-device-info';
import RNFetchBlob from 'rn-fetch-blob';
import { apiGet, BASE_URL } from './src/request/http';
import Api from './src/request/api/Api';
import Toast from 'react-native-toast-hybrid';

import FlowList from './src/view/component/FlowList/FlowList';

import ScanScreen from './src/view/component/qrCode/ScanScreen';
import JPush from 'jpush-react-native';
import DocumentSearch from './src/view/RoutingLevelOne/tabViews/DocumentSearch';
import Register from './src/view/RoutingLevelOne/stackViews/Register';
import AuditNoticeList from './src/view/RoutingLevelOne/tabViews/news/AuditNoticeList';
import AttendNoticeList from './src/view/RoutingLevelOne/tabViews/news/AttendNoticeList';
import ClockInRule from './src/view/RoutingLevelOne/tabViews/attendanceClockIn/ClockInRule';
//工时
import HourMyInitial from './src/view/hourManage/myInit/HourMyInitial';
import HourMyReceived from './src/view/hourManage/myReceived/HourMyReceived';
import SelfReport from './src/view/hourManage/SelfReport'
import WeekReport from './src/view/hourManage/WeekReport';
import HourInfo from './src/view/hourManage/myInit/HourInfo';
import HourReport from './src/view/hourManage/HourReport';
import HourMyProjectAdd from './src/view/hourManage/HourMyProjectAdd';
import HourMyProject from './src/view/hourManage/HourMyProject';
import HourNoticeList from './src/view/hourManage/HourNoticeList';
import { Provider, useSelector } from 'react-redux';
import RequxStore from './src/view/component/ReduxStore';
import ScanLogin from './src/view/RoutingLevelOne/tabViews/ScanLogin';
import AiChat from './src/view/RoutingLevelOne/tabViews/AiChat';
import ReportNoticeList from './src/view/RoutingLevelOne/stackViews/reportWork/ReportNoticeList';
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

            console.log("首页的未读消息-app", res.data.data)
            if (res.data.success && res.data.data != undefined) {
                // setNoRead(res.data.data);

                readNum = parseInt(res.data.data)
                JPush.setBadge({appBadge: readNum, badge: readNum});

            }
        }
        setStatus({...status,isLoading:isLoading,isLoggedIn:isLoggedIn,readNum:readNum});

    }

    // 初始化
    useEffect(() => {
        // AppState.addEventListener('change', handleAppStateChange);
        // return () => {
        //   if (AppState.removeEventListener) {
        //     AppState.removeEventListener('change', handleAppStateChange);
        //   }
        // };
    }, []);
    /**
     * 返回应用时，刷新页面
     */
    const handleAppStateChange = async (nextAppState:any) => {
        console.log("nextAppState",nextAppState)
        if (nextAppState === 'active') {
            // 用户从其他应用切换到当前应用时
            // 执行刷新页面的操作
            checkUser();
        }
    };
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
        // console.log("xxxxxxxxxxxxxxxxx",userInfo)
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
                                         { text: '取消', onPress: () => console.log('取消') },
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
                    options={
                        ({ navigation }) => ({
                            title: "我的",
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
                            headerRight: () => (
                                <TouchableOpacity
                                    onPress={() => {
                                        navigation.navigate('MySetting', {  });


                                    }}
                                >
                                    <Text
                                        style={{
                                            fontFamily: 'iconfont',
                                            fontSize: 23,
                                            color:'#101010',
                                            paddingRight:16
                                        }}>
                                        {'\ue6d1'}
                                    </Text>
                                </TouchableOpacity>
                            ),
                        })
                    }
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

    //问题上报
    function ProblemReportTabs() {
        return (
            <FlowList typeCode={'wtsb'} typeName={'问题上报'} dictName={'ProblemType'} seachFiled={'itemTitle'}></FlowList>
        );
    }
    // 资产采购
    function AssetPurchaseTabs() {
        return (
            <FlowList typeCode={'cgsq'} typeName={'资产采购'} dictName={'purchasingType'} seachFiled={'itemTitle'}></FlowList>
        )
    }
    // 资产处置
    function AssetsDisposalTabs() {
        return (
            <FlowList typeCode={'zccz'} typeName={'资产处置'} dictName={'propertyStatus'} seachFiled={'itemTitle'}></FlowList>
        )
    }
    // 物品领用
    function GoodSrecieveTabs() {
        return (
            <FlowList typeCode={'wply'} typeName={'物品领用'} dictName={''} seachFiled={'itemTitle'}></FlowList>
        )
    }
    // 资产报修
    function AssetRepairTabs() {
        return (
            <FlowList typeCode={'zcbx'} typeName={'资产报修'} dictName={'repairType'} seachFiled={'itemTitle'}></FlowList>
        )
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

    // 费用申请tabs页面
    function FeeApplicationTabs() {
        return (
            <Tab.Navigator screenOptions={{ tabBarLabelStyle: styles.tabFont }}>
                <Tab.Screen
                    name="FeeApplicationInitiated"
                    component={FeeApplicationInitiated}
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
                    name="AuditFeeApplication"
                    component={AuditFeeApplication}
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
                            `https://${BASE_URL}/app/${versionInfo.data.data.apkName}`, //apk下载地址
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
            <View style={{}}>

                <ImageBackground style={{width:Dimensions.get("window").width,height:Dimensions.get("window").height}}
                                 source={{uri:'https://'+BASE_URL+'/back.png'}} >
                    <View style={{justifyContent:"center",alignItems:'center',marginTop:140}}>
                        <Text style={{fontSize:20,color:"#086fb6"}}>加载中,请稍后。。。</Text>
                    </View>

                </ImageBackground>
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
                        {/* 工作汇报消息 */}
                          <Stack.Screen
                            name="ReportNoticeList"
                            component={ReportNoticeList}
                            options={{ title: '工作汇报消息' }}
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
                        {/* 公司新闻 */}
                        <Stack.Screen name="CampusNews" component={CampusNews} options={{ title: '新闻动态' }} />
                        <Stack.Screen name="CampusNewsInfo" component={CampusNewsInfo} options={{ title: '新闻详情' }} />
                        {/* 通知公告 */}
                        <Stack.Screen name="NoticeList" component={NoticeList} options={{ title: '通知公告' }} />
                        <Stack.Screen name="NoticeDetail" component={NoticeDetail} options={{ title: '通知公告详情' }} />
                        <Stack.Screen name='AuditNoticeList' component={AuditNoticeList} options={{ title: '审批消息' }} />
                        <Stack.Screen name='AttendNoticeList' component={AttendNoticeList} options={{ title: '考勤消息' }} />
                        <Stack.Screen name='ClockInRule' component={ClockInRule} options={{ title: '考勤规则' }} />


                        {/* 发起申请 */}
                        <Stack.Screen name="AllApplyFor" component={AllApplyFor} options={{ title: '发起申请' }} />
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
                        <Stack.Screen
                            name="MySetting"
                            component={MySetting}
                            options={{ title: '设置' }}
                        />
                        <Stack.Screen
                            name="AllCompanyInvoices"
                            component={AllCompanyInvoices}
                            options={{ title: '公司发票' }}
                        />
                        <Stack.Screen
                            name="CurrentCompanyInvoices"
                            component={CurrentCompanyInvoices}
                            options={{ title: '发票抬头' }}
                        />
                        <Stack.Screen
                            name="MyChangePassword"
                            component={MyChangePassword}
                            options={{ title: '修改密码' }}
                        />
                        <Stack.Screen
                            name="MyCommonEquipment"
                            component={MyCommonEquipment}
                            options={{ title: '常用设备' }}
                        />
                        {/* 一级路由同级页面 */}
                        <Stack.Screen
                            name="Login"
                            component={Login}
                            options={{ title: '登录', headerShown: false }}
                        />
                        <Stack.Screen
                            name="AppPrivacy"
                            component={AppPrivacy}
                            options={{ title: '《App隐私保护指引》' }}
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
                                title: '',
                                headerRight: () => (
                                    <TouchableOpacity
                                        onPress={() => {
                                            let title = route.params.title;
                                            if (['请假流程', '销假申请', '补卡', '出差', '外出', '加班申请','请假', '销假', '补卡', '出差', '外出', '加班'].includes(title)) {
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
                        {/* <Stack.Screen
            name="SelectPersonnel"
            component={SelectPersonnel}
            options={{ title: '选择人员' }}
          /> */}
                        <Stack.Screen
                            name="SelectLocation"
                            component={SelectLocation}
                            options={{ title: '选择地点' }}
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

                        <Stack.Screen
                            name="ScanScreen"
                            component={ScanScreen}
                            options={{ title: '扫码' }}></Stack.Screen>
                        <Stack.Screen
                            name="DocumentSearch"
                            component={DocumentSearch}
                            options={{ title: '文档搜索' }}></Stack.Screen>


                        {/* 公司安全 */}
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

                        {/* 公司活动 */}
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
                        {/* 财务模块start */}
                        <Stack.Screen
                            name="FeeApplication"
                            component={FeeApplication}
                            options={{ title: '费用申请' }}
                        />
                        {/* 费用申请列表页 */}
                        <Stack.Screen
                            name="FeeApplicationTabs"
                            component={FeeApplicationTabs}
                            options={({ navigation }) => ({
                                title: '费用申请',
                            })}
                        />
                        {/* 财务流程新增页面 */}
                        <Stack.Screen
                            name="ApplyAddFinance"
                            component={ApplyAddFinance}
                            options={({ navigation, route }) => ({
                                title: '费用申请',
                            })}

                        />
                        {/* 财务流程审批页面 */}
                        <Stack.Screen
                            name="ApplyInfoFinance"
                            component={ApplyInfoFinance}
                            options={{ title: '财务审批详情' }}
                        />
                        <Stack.Screen
                            name="ConsumptionDetails"
                            component={ConsumptionDetails}
                            options={{ title: '费用明细' }}
                        />
                        <Stack.Screen
                            name="CostType"
                            component={CostType}
                            options={{ title: '费用类型' }}
                        />
                        <Stack.Screen
                            name="SelectCity"
                            component={SelectCity}
                            options={{ title: '选择城市' }}
                        />
                        <Stack.Screen
                            name="SearchCity"
                            component={SearchCity}
                            options={{ title: '搜索城市' }}
                        />
                        <Stack.Screen
                            name="ToDoListComponentPage"
                            component={ToDoListComponentPage}
                            options={{ title: '关联审批单' }}
                        />
                        <Stack.Screen
                            name="PaymentInformatiCononentPage"
                            component={PaymentInformatiCononentPage}
                            options={{ title: '收款信息' }}
                        />
                        <Stack.Screen
                            name="ReceiveInformatiCononentPage"
                            component={ReceiveInformatiCononentPage}
                            options={{ title: '付款信息' }}
                        />
                        <Stack.Screen
                            name="PersonalCostNoticeList"
                            component={PersonalCostNoticeList}
                            options={{ title: '随手记' }}
                        />
                        <Stack.Screen
                            name="MyLoan"
                            component={MyLoan}
                            options={{ title: '我的借款' }}
                        />
                        <Stack.Screen
                            name="MyLoanDetail"
                            component={MyLoanDetail}
                            options={{ title: '借款统计' }}
                        />
                        {/* 财务模块end */}
                        {/* 工时模块start*/}
                        <Stack.Screen
                            name="HourMyInit"
                            component={HourMyInitial}
                            options={({ navigation }) => ({
                                title: '我发起的',
                                headerRight: () => (
                                    <TouchableOpacity hitSlop={{left:10,right:5}} onPress={() => navigation.navigate('HourReport')}>
                                        <Text style={{
                                            fontFamily: 'iconfont',
                                            fontSize: 24,
                                            color:'#007EFF',
                                            paddingRight:10
                                        }}>&#xe74a;</Text>
                                    </TouchableOpacity>
                                ),
                            })}
                        />

           <Stack.Screen
            name="ScanLogin"
            component={ScanLogin}
            options={{ title: '扫码登录' }}
          />
          <Stack.Screen
            name="AiChat"
            component={AiChat}
            options={{ title: '卓小智' }}
          />

                        <Stack.Screen
                            name="HourInfo"
                            component={HourInfo}
                            options={{ title: '工时详情' }}
                        />
                        <Stack.Screen
                            name="HourMyReceived"
                            component={HourMyReceived}
                            options={{ title: '我收到的' }}
                        />
                        <Stack.Screen
                            name="HourReport"
                            component={HourReport}
                            options={{ title: '工时汇报' }}
                        />
                        <Stack.Screen
                            name="SelfReport"
                            component={SelfReport}
                            options={{ title: '个人工时报表' }}
                        />
                        <Stack.Screen
                            name="WeekReport"
                            component={WeekReport}
                            options={{ title: '工时周报' }}
                        />
                        <Stack.Screen
                            name="HourMyProject"
                            component={HourMyProject}
                            options={{ title: '参与项目' }}
                        />
                        <Stack.Screen
                            name="HourMyProjectAdd"
                            component={HourMyProjectAdd}
                            options={{ title: '添加项目' }}
                        />
                        {/* 部门工时管理 */}
                        <Stack.Screen
                            name="DepartmentalHoursChart"
                            component={DepartmentalHoursChart}
                            options={{ title: '部门工时报表' }}
                        />
                        <Stack.Screen
                            name="DepartmentaOnePersonlHours"
                            component={DepartmentaOnePersonlHours}
                            options={{ title: '某个人员工时' }}
                        />
                        <Stack.Screen
                            name="DepartmentaPersonlHours"
                            component={DepartmentaPersonlHours}
                            options={{ title: '人员工时' }}
                        />
                        <Stack.Screen
                            name="ProjectHoursChart"
                            component={ProjectHoursChart}
                            options={{ title: '项目工时报表' }}
                        />
                        <Stack.Screen
                            name="HourNoticeList"
                            component={HourNoticeList}
                            options={{ title: '工时消息' }}
                        />


                        {/* 工时模块end*/}
                    </Stack.Navigator>
                </NavigationContainer>
            </Provider>
            <View>
                {/* <OaConfirm/> */}
            </View>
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
