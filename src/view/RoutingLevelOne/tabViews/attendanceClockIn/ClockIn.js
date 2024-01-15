// 考勤打卡-打卡
import { Text, View, Button } from 'react-native';
export default function ClockIn ({navigation}) {
    return (
      <View>
      <Text>

      打卡
        <Button
                title="Go to 登录页"
                onPress={() => navigation.navigate('Login')}
              />
      </Text>
      </View>
    );
  }