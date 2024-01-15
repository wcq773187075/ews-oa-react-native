// 我发起的
import { Text, View, Button } from 'react-native';
export default function MyInitiated ({navigation}) {
    return (
      <View>
      <Text>

      我发起的
        <Button
                title="Go to 发布活动"
                onPress={() => navigation.navigate('ReleaseActivity')}
              />
              <Button
                title="Go to 选择人员"
                onPress={() => navigation.navigate('SelectPersonnel')}
              />
              <Button
                title="Go to 选择地点"
                onPress={() => navigation.navigate('SelectLocation')}
              />
      </Text>
      <Text>


              <Button
                title="Go to 组织活动详情"
                onPress={() => navigation.navigate('OrganizationalActivityDetail')}
              />
      </Text>
      </View>
    );
  }