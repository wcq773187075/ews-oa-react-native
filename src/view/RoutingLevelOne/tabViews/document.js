// 文档
import { Text, View, Button } from 'react-native';
export default function Document({navigation}) {
    return (
      <View>
      <Text>

      文档
        <Button
                title="Go to 登录页"
                onPress={() => navigation.navigate('Login')}
              />
      </Text>
      </View>
    );
  }