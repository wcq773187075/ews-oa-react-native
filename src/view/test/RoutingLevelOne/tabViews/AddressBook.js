// 通讯录
import { Text, View, Button } from 'react-native';
export default function AddressBook({navigation}) {
    return (
      <View>
      <Text>

      通讯录
        <Button
                title="Go to 登录页"
                onPress={() => navigation.navigate('Login')}
              />
      </Text>
      </View>
    );
  }