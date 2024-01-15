// 审批事项-详情
import { Text, View, Button } from 'react-native';
export default function ApprovalDetail({navigation}) {
    return (
      <View>
      <Text>

      代办事项-详情
        <Button
                title="Go to 登录页"
                onPress={() => navigation.navigate('Login')}
              />
      </Text>
      </View>
    );
  }