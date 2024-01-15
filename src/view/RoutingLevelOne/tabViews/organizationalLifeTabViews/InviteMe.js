// 邀请我的
import { Text, View, Button } from 'react-native';
export default function InviteMe ({navigation}) {
    return (
      <View>
      <Text>

      邀请我的
        <Button
                title="Go to 登录页"
                onPress={() => navigation.navigate('Login')}
              />
      </Text>
      </View>
    );
  }