// 工作台
import { Text, View, Button } from 'react-native';
export default function Staging({navigation}) {
    return (
      <View>
      <Text>

        工作台
        <Button
                title="Go to 登录页"
                onPress={() => navigation.navigate('Login')}
              />
      </Text>
      </View>
    );
  }