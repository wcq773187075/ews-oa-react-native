// 我的
import { Text, View, Button } from 'react-native';
export default function My({navigation}) {
    return (
      <View>
      <Text>

      我的
        <Button
                title="Go to 考勤打卡"
                onPress={() => navigation.navigate('AattendanceClockInTabs')}
              />
              <Button
                title="Go to 组织生活"
                onPress={() => navigation.navigate('OrganizationalLifeTabs')}
              />
      </Text>
      </View>
    );
  }