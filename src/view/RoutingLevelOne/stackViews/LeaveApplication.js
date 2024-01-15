// 请假申请
import { Text, View, Button } from 'react-native';
export default function LeaveApplication ({navigation}) {
    return (
      <View>
      <Text>

      请假申请
        <Button
                title="Go to 登录页"
                onPress={() => navigation.navigate('Login')}
              />
      </Text>
      </View>
    );
  }