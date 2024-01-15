import * as React from 'react';
import { Text, View, Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// 两个类型，Tab是在底部分按钮,Stack是同级别的页面，一般是Stack里放Tab，每个Tab是一个页面。
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function FillAdd() {
  return <View ><Text>填写工时5</Text></View>;
}
function Fill({ navigation }) {
  return <View ><Text>填写列表</Text>
  <Button
          title="Go to 填写工时"
          onPress={() => navigation.navigate('FillAdd')}
        />
  </View>;
}
function Show() {
  return <View ><Text>工时统计</Text></View>;
}

function Time() {
  return (
  <Tab.Navigator >
        <Tab.Screen name="Fill" component={Fill} options={{ title: '填写工时',headerShown:false }} />
        <Tab.Screen name="Show" component={Show} options={{ title: '工时统计' }} />
      </Tab.Navigator>
  );
}
function EmptyScreen() {
  return <View ><Text>工时</Text></View>;
}
function Feed({ navigation }) {
  return <View ><Text>工作台</Text>
  <Button
          title="Go to 工时管理"
          onPress={() => navigation.navigate('Time')}
        />
  </View>;
}
function Home({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>首页</Text>
      <Button
        title="Go to 详情页"
        onPress={() => navigation.navigate('Profile')}
      />
      <Button
        title="Go to 新增页面"
        onPress={() => navigation.navigate('Settings')}
      />
      <Button
              title="Go to 登录页面"
              onPress={() => navigation.navigate('Login')}
            />
    </View>
  );
}

function HomeTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={Home} options={{ title: '首页' }} />
      <Tab.Screen name="Feed" component={Feed} options={{ title: '工作台' }} />
    </Tab.Navigator>
  );
}

function Login({ navigation }) {
  return <View ><Text>登录页面内容</Text>
  <Button
          title="Go to 主页"
          onPress={() => navigation.navigate('Home')}
        />
  </View>;
}

// 第一层级路由
function App() {
  return (
    <NavigationContainer>
{/*          初始化渲染Login页面（隐藏此页面的顶部导航）*/}
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login}  options={{ title: '登录',headerShown:false }}/>
        <Stack.Screen name="Home" component={HomeTabs} options={{ title: '首页' ,headerShown:false}} />
        <Stack.Screen name="Profile" component={EmptyScreen}  options={{ title: '详情' }}/>
        <Stack.Screen name="Settings" component={EmptyScreen} options={{ title: '新增' }}/>
        <Stack.Screen name="Time" component={Time} options={{ title: '工时管理' }}/>
        <Stack.Screen name="FillAdd" component={FillAdd} options={{ title: '填写工时' }}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
