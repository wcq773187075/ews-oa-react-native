import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useState, useEffect} from 'react';
export default function DepartmentaOnePersonlHours({navigation, route}) {
  const [showMonth, setShowMonth] = useState('2024.6');

  // 右侧箭头
  const getRightArrow = () => {
    let isShow = true;

    const currentYearMonth = new Date().toISOString().slice(0, 7);
    if (showMonth.replace('.', '-') === currentYearMonth) {
      isShow = false;
    }

    if (isShow) {
      return (
        <TouchableOpacity
          onPress={() => {
            onPressRight();
          }}>
          <Text style={{fontFamily: 'iconfont'}}>{'\ue6ea'}</Text>
        </TouchableOpacity>
      );
    } else {
      return (
        <View>
          <Text style={{fontFamily: 'iconfont', color: 'transparent'}}>
            {'\ue6ea'}
          </Text>
        </View>
      );
    }
  };

  // 点击右侧按钮
  const onPressRight = () => {
    let month = Number(showMonth.slice(-2));
    let year = Number(showMonth.slice(0, 4));
    if (month == 12) {
      year = year + 1;
      month = 1;
    } else {
      month++;
    }
    if (String(month).length == 1) {
      month = '0' + month;
    }
    const date = year + '.' + month;
    setShowMonth(date);

    // fetchDateAreaStatic(getMonthDateArea(date).replace(/\-/g, '.'));
  };

  return (
    <ScrollView>
      <View style={stylesMonthlyStatistics.top}>
        <TouchableOpacity
          onPress={() => {
            onPressLeft();
          }}>
          <Text style={{fontFamily: 'iconfont'}}>{'\ue6e5'}</Text>
        </TouchableOpacity>

        <Text style={{color: '#101010'}}>{showMonth}</Text>
        {getRightArrow()}
      </View>
      {/* 具体记录 */}
      <View
        style={{
          backgroundColor: 'white',
          paddingHorizontal: 10,
          justifyContent: 'center',
        }}>
        <Text
          style={{
            borderBottomWidth: 1,
            borderBottomColor: '#F5F5F5',
            textAlignVertical: 'center',
            paddingVertical: 15,
            paddingHorizontal: 10,
          }}>
          6月1日-工作时长8.0h 6月1日-工作时长8.0h 6月1日-工作时长8.0h
          6月1日-工作时长8.0h
        </Text>
        <Text
          style={{
            borderBottomWidth: 1,
            borderBottomColor: '#F5F5F5',
            textAlignVertical: 'center',
            paddingVertical: 15,
            paddingHorizontal: 10,
          }}>
          6月1日-工作时长8.0h
        </Text>
        <Text
          style={{
            borderBottomWidth: 1,
            borderBottomColor: '#F5F5F5',
            textAlignVertical: 'center',
            paddingVertical: 15,
            paddingHorizontal: 10,
          }}>
          6月1日-工作时长8.0h
        </Text>
      </View>
    </ScrollView>
  );
}

const stylesMonthlyStatistics = StyleSheet.create({
  top: {
    height: 50,
    backgroundColor: 'white',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 35,
    paddingRight: 35,
  },
  clockContain: {
    margin: 10,
    backgroundColor: 'white',
  },
  clockTop: {
    height: 58,
    borderBottomWidth: 1,
    borderColor: '#F5F5F5',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 15,
  },
  clockCircle: {
    height: 240,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clockStatic: {
    minHeight: 60,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 40,
  },
  clockStaticItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 60,
  },
  rest: {
    backgroundColor: 'white',
    margin: 10,
    marginTop: 0,
  },
  restTop: {
    height: 58,
    borderColor: '#F5F5F5',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 15,
  },
  restContent: {
    minHeight: 60,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexDirection: 'row',
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  restContentItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 60,
    paddingLeft: 15,
    paddingRight: 15,
  },
  // 值班
  beOnDuty: {
    height: 58,
    backgroundColor: 'white',
    marginLeft: 10,
    marginRight: 10,
    marginBottom: 50,
  },
  beOnDutyTop: {
    height: 58,
    borderColor: '#F5F5F5',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 15,
  },
});
