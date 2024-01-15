// 选择地点
import { Text, View, Button } from 'react-native';
export default function SelectLocation({navigation}) {
    return (
      <View>
      <Text>

      选择地点
        <Button
                title="Go to 登录页"
                onPress={() => navigation.navigate('Login')}
              />
      </Text>
      </View>
    );
  }