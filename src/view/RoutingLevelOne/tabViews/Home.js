// 首页
import { Text, View, Button } from 'react-native';
export default function Home({navigation}) {
    return (
      <View>
      <Text>

        首页
        <Button
                title="Go to 待办事项"
                onPress={() => navigation.navigate('ToDoList')}
              />
              <Button
                title="Go to 组织生活"
                onPress={() => navigation.navigate('OrganizationalLifeTabs')}
              />
               <Button
                title="Go to 班主任工作-班级"
                onPress={() => navigation.navigate('ClassWorkClass')}
              />
      </Text>
      </View>
    );
  }
