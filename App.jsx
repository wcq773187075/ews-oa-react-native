import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// 路由引入start
import Home from './src/view/RoutingLevelOne/tabViews/home';
import Login from './src/view/RoutingLevelOne/stackViews/login';
import Staging from './src/view/RoutingLevelOne/tabViews/staging';
import Document from './src/view/RoutingLevelOne/tabViews/document';
import AddressBook from './src/view/RoutingLevelOne/tabViews/addressBook';
import My from './src/view/RoutingLevelOne/tabViews/my';
import ToDoList from './src/view/RoutingLevelOne/stackViews/toDoList';
import ToDoDetail from './src/view/RoutingLevelOne/stackViews/toDoDetail';
import ApprovalDetail from './src/view/RoutingLevelOne/stackViews/approvalDetail';
// 组织生活
import MyInitiatedOrganizationalLifeTab from './src/view/RoutingLevelOne/tabViews/organizationalLifeTabViews/myInitiated ';
import InviteMeOrganizationalLifeTab from './src/view/RoutingLevelOne/tabViews/organizationalLifeTabViews/inviteMe';
import MyParticipatedInOrganizationalLifeTab from './src/view/RoutingLevelOne/tabViews/organizationalLifeTabViews/MyParticipatedIn';
import ReleaseActivity from './src/view/RoutingLevelOne/stackViews/releaseActivity';
import SelectPersonnel from './src/view/RoutingLevelOne/stackViews/selectPersonnel';
import SelectLocation from './src/view/RoutingLevelOne/stackViews/selectLocation';
import OrganizationalActivityDetail from './src/view/RoutingLevelOne/stackViews/OrganizationalActivityDetail';
// 路由引入end


// 两个类型，Tab是在底部分按钮,Stack是同级别的页面，一般是Stack里放Tab，每个Tab是一个页面。
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();





// 一级路由配置tabs页面
function RoutingLevelOneTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={Home} options={{ title: '首页' }} />
      <Tab.Screen name="Document" component={Document} options={{ title: '文档' }} />
      <Tab.Screen name="Staging" component={Staging} options={{ title: '工作台' }} />
      <Tab.Screen name="AddressBook" component={AddressBook} options={{ title: '通讯录' }} />
      <Tab.Screen name="My" component={My} options={{ title: '我的' }} />

    </Tab.Navigator>
  );
}

// 组织生活tabs页面
function OrganizationalLifeTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="MyInitiatedOrganizationalLifeTab" component={MyInitiatedOrganizationalLifeTab} options={{ title: '我发起的',headerShown:false }} />
      <Tab.Screen name="InviteMeOrganizationalLifeTab" component={InviteMeOrganizationalLifeTab} options={{ title: '邀请我的',headerShown:false }} />
      <Tab.Screen name="MyParticipatedInOrganizationalLifeTab" component={MyParticipatedInOrganizationalLifeTab} options={{ title: '我参加的',headerShown:false }} />
    </Tab.Navigator>
  );
}



// 第一层级路由
function App() {
  return (
    <NavigationContainer>
      {/*初始化渲染Login页面（隐藏此页面的顶部导航）*/}
      <Stack.Navigator initialRouteName="Login">
        {/* 一级路由tab页 */}
        <Stack.Screen name="RoutingLevelOneTabs" component={RoutingLevelOneTabs} options={{ title: '一级路由配置' ,headerShown:false}} />
        {/* 组织生活tab页 */}
        <Stack.Screen name="OrganizationalLifeTabs" component={OrganizationalLifeTabs} options={{ title: '组织生活' ,}} />

       
       
        {/* 一级路由同级页面 */}
        <Stack.Screen name="Login" component={Login}  options={{ title: '登录',headerShown:false }}/>
        <Stack.Screen name="ToDoList" component={ToDoList} options={{ title: '代办事项' }}/>
        <Stack.Screen name="ToDoDetail" component={ToDoDetail} options={{ title: '代办事项详情' }}/>
        <Stack.Screen name="ApprovalDetail" component={ApprovalDetail} options={{ title: '审批事项详情' }}/>
        {/* 党委相关 */}
        <Stack.Screen name="ReleaseActivity" component={ReleaseActivity} options={{ title: '发布活动' }}/>
        <Stack.Screen name="SelectPersonnel" component={SelectPersonnel} options={{ title: '选择人员' }}/>
        <Stack.Screen name="SelectLocation" component={SelectLocation} options={{ title: '选择地点' }}/>
        <Stack.Screen name="OrganizationalActivityDetail" component={OrganizationalActivityDetail} options={{ title: '组织活动详情' }}/>


      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
