// 登录页
import { Text, View,Button } from 'react-native';
export default function Login({navigation}) {
    return (
        <View ><Text>登录页面内容</Text>
        <Button
                title="Go to 主页"
                onPress={() => navigation.navigate('RoutingLevelOneTabs')}
              />
        </View>
    );
  }