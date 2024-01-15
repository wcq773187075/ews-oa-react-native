// 代办事项-列表
import { Text, View, Button } from 'react-native';
export default function ToDoList({navigation}) {
    return (
      <View>
      <Text>

      代办事项-列表
        <Button
                title="Go to 待办事项详情"
                onPress={() => navigation.navigate('ToDoDetail')}
              />
      </Text>
      </View>
    );
  }