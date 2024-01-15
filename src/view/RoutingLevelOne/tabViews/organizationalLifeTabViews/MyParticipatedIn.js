// 我参加的
import { Text, View, Button } from 'react-native';
export default function MyParticipatedIn ({navigation}) {
    return (
      <View>
      <Text>

      我参加的
        <Button
                title="Go to 登录页"
                onPress={() => navigation.navigate('Login')}
              />
      </Text>
      </View>
    );
  }