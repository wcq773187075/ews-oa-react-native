// 发布活动
import { Text, View, Button } from 'react-native';
export default function ReleaseActivity({navigation}) {
    return (
      <View>
      <Text>

      发布活动
        <Button
                title="Go to 登录页"
                onPress={() => navigation.navigate('Login')}
              />
      </Text>
      </View>
    );
  }