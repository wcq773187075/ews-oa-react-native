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

export default function CostType({navigation, route}) {
  const TypeItem = () => {
    return (
      <View>
        <TouchableOpacity
        style={itemStyles.contain}
        onPress={() => {
          navigation.navigate('ConsumptionDetails', {});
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

  const [data, setData] = useState([{}, {},{}, {},{}, {}]);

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
      <SafeAreaView edges={['bottom']} style={styles.controlBox}>
        <TouchableOpacity
          style={styles.control}
          onPress={() => {
            navigation.goBack();
          }}>
          <Text style={styles.cancel}>取消</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.control} onPress={() => {}}>
          <Text style={styles.save}>保存</Text>
        </TouchableOpacity>
      </SafeAreaView>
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
