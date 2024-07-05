import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
export default function ProjectHoursChart({navigation, route}) {
  const BarItem = () => {
    return (
      <View style={stylesBarItem.container}>
        <View style={stylesBarItem.label}>
          <Text style={{fontSize:10}}>林嘉徐</Text>
        </View>
        <View style={stylesBarItem.itemContainer}>
          <View
            style={[
              stylesBarItem.item,
              {backgroundColor: 'pink', width: 20},
            ]}></View>
          <View
            style={[
              stylesBarItem.item,
              {backgroundColor: 'red', width: 20},
            ]}></View>
          <View
            style={[
              stylesBarItem.item,
              {backgroundColor: 'skyblue', width: 20},
            ]}></View>
        </View>
      </View>
    );
  };
  return (
    <ScrollView>
      <Text
        style={{
          color: '#565656',
          textAlign: 'center',
          height: 60,
          fontSize: 16,
          fontWeight: 700,
          textAlignVertical: 'center',
        }}>
        本年度工时统计
      </Text>
      <View style={styles.container}>
        <BarItem></BarItem>
        <BarItem></BarItem>
        <BarItem></BarItem>
        <BarItem></BarItem>
      </View>
    </ScrollView>
  );
}

const stylesBarItem = StyleSheet.create({
  container: {
    height: 30,
    display: 'flex',
    flexDirection: 'row',
    // backgroundColor:'green',
    alignItems:'center'
  },
  label:{
    height: 30,
    borderRightWidth:1,
    borderRightColor:'#95969c',
    justifyContent:'center'
  },
  itemContainer: {
    height: 20,
    display: 'flex',
    flexDirection: 'row',
  },
  item: {
    height: 20,
  },
});
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: 'white',
    minHeight: 400,
  },
});
