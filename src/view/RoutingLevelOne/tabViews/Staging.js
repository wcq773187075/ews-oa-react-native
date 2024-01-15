// 工作台
import {Text, View, Button} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
export default function Staging({navigation}) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'space-between',
        alignItems: 'center',

        // Paddings to handle safe area
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
        paddingRight: insets.right,
      }}>
      <Text>
        工作台-测试安全距离
        <Button
          title="Go to 登录页"
          onPress={() => navigation.navigate('Login')}
        />
        <Button
          title="Go to 考勤打卡"
          onPress={() => navigation.navigate('AattendanceClockInTabs')}
        />
      </Text>
    </View>
  );
}
