// 考勤打卡-申请
import {
    SafeAreaView,
    View,
    FlatList,
    StyleSheet,
    Text,
    StatusBar,
    Button,
    Alert,
    TextInput,
    ScrollView,
    Dimensions,
    Pressable,
    Platform,
    TouchableOpacity,
  } from 'react-native';
  import {useState, useEffect} from 'react';
  import {getApplyList} from '../../../../request/api/attendanceClockIn';
  import {getDictValueList } from "../../../../request/api/dict"
  
  
  export default function ClockDetails({navigation}) {

  
    return (
      <ScrollView style={{ flex: 1 }} edges={['bottom']}>
        <View style={styles.container}>
            <Text>明细详情</Text>
        </View>
      </ScrollView>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      paddingTop: 20,
      paddingBottom: 30,
      paddingLeft: 16,
      paddingRight: 16,
      backgroundColor: 'white',
      marginTop:15,
      marginLeft:10,
      marginRight:10,
    },

  });
  