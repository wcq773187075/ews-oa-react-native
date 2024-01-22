// 选择人员通用
import { Text, View, Button } from 'react-native';
export default function SelectPersonnel({navigation}) {
    return (
      <View>
      <Text>

      选择人员通用
        <Button
                title="Go to 登录页"
                onPress={() => navigation.navigate('Login')}
              />
      </Text>
      </View>
    );
  }