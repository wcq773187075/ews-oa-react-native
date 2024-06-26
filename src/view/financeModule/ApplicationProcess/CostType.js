import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import SpliteLine from '../../component/SpliteLine';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { BackHandler } from 'react-native';

export default function CostType({navigation, route}) {
  const TypeItem = () => {
    return (
      <View>
        <TouchableOpacity
        style={itemStyles.contain}
        onPress={() => {
          navigation.replace('ConsumptionDetails', {});
        }}>
        <View style={itemStyles.iconLeft}>
          <Text
            style={{
              fontSize: 16,
              fontFamily: 'iconfont',
              textAlign: 'center',
              color: 'white',
            }}>
            {'\ue697'}
          </Text>
        </View>
        <View style={itemStyles.textContent}>
          <Text style={{color: '#101010', fontSize: 16}}>交通费</Text>
          <Text
            style={{
              fontSize: 16,
              fontFamily: 'iconfont',
              textAlign: 'center',
            }}>
            {'\ue66b'}
          </Text>
        </View>
      </TouchableOpacity>
      {/* <SpliteLine></SpliteLine> */}
      </View>
      
    );
  };

  let currentLevel = 1
  const [data, setData] = useState([{}, {},{}, {},{}, {}]);
  const isFocused = useIsFocused();
  useEffect(() => {
    const backAction = () => {
      console.log('User pressed back!');

      // 在此添加你希望执行的逻辑，例如弹出确认对话框等

      // 返回false以允许默认的返回行为
      if(currentLevel == 1){
        return false
      }
      // 如果不在第一级则查询上一级的接口，并且不可以返回上一页
      return true;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);

    // 当页面失去焦点时，移除返回事件监听器
    return () => {
      backHandler.remove();
    };
  }, [isFocused]); // 使用isFocused作为依赖项以确保页面焦点变化时重新注册或移除事件监听器

  const goToNextScreen = () => {
    navigation.navigate('NextScreen'); // 使用navigate进行页面跳转
  };

  return (
    <View style={{flex: 1}}>
      <ScrollView style={styles.contentBody}>
        {data.length ? (
          <View>
            {data.map((item, index) => {
              return <TypeItem key={index} />;
            })}
          </View>
        ) : null}
      </ScrollView>

    </View>
  );
}
const styles = StyleSheet.create({
  contentBody: {
    position: 'relative',
    flex: 1,
    marginBottom: 10,
  },
  // 操作按钮
  controlBox: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowOffset: -1,
    shadowOpacity: 0.1,
  },
  control: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
  },
  cancel: {
    color: '#333',
    fontSize: 15,
  },
  save: {
    color: '#007BF6',
    fontSize: 15,
  },
});

const itemStyles = StyleSheet.create({
  contain: {
    height: 60,
    backgroundColor: 'white',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  iconLeft: {
    width: 26,
    height: 26,
    backgroundColor: '#e1d8e6',
    borderRadius: 13,
    justifyContent: 'center',
  },
  textContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 10,
    flex: 1,
  },
});
