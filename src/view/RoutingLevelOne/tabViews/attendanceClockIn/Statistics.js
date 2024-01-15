// 考勤打卡-统计
import { Text, View, Button } from 'react-native';
export default function Statistics ({navigation}) {
    return (
      <View>
      <Text>

      统计
        <Button
                title="Go to 登录页"
                onPress={() => navigation.navigate('Login')}
              />
      </Text>
      </View>
    );
  }