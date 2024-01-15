// 我的
import { Text, View, Button } from 'react-native';
export default function My({navigation}) {
    return (
      <View>
      <Text>

      我的
        <Button
                title="Go to 登录页"
                onPress={() => navigation.navigate('Login')}
              />
      </Text>
      </View>
    );
  }