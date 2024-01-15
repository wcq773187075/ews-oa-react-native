// 考勤打卡-申请
import { Text, View, Button } from 'react-native';
export default function ApplyFor ({navigation}) {
    return (
      <View>
      <Text>

      申请
        <Button
                title="Go to 请假申请"
                onPress={() => navigation.navigate('LeaveApplication')}
              />
      </Text>
      </View>
    );
  }