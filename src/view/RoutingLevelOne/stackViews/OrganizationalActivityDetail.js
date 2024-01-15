// 组织活动-详情
import { Text, View, Button } from 'react-native';
export default function OrganizationalActivityDetail({navigation}) {
    return (
      <View>
      <Text>

      组织活动-详情
        <Button
                title="Go to 登录页"
                onPress={() => navigation.navigate('Login')}
              />
      </Text>
      </View>
    );
  }