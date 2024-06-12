import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  TextInput,
} from 'react-native';
import {format} from 'date-fns';
import MyDateHalfPicker from './MyDateHalfPicker';
import SpliteLine from '../../SpliteLine';
import {getDifferenceDay} from '../../../../utils';

const DateRangeJsonStr = ({value, placeholder, onConfirm, format,disabled}) => {
  const [form, setForm] = useState({
    startTime: '', //2024-03-25 下午
    endTime: '',
    duration: '', //10
  });

  //   双向绑定55
  useEffect(() => {
    if (value && JSON.parse(value) && JSON.parse(value)) {
      const formData = JSON.parse(value);
      const {startTime, endTime, startHalf, endHalf, duration} = formData;
      let typeDate = {
        '1': '上午',
        '2': '下午',
      };
      if (startTime && endTime && String(duration) && startHalf && endHalf) {
        let formStartTime =
          startTime.substring(0, 10) + ' ' + typeDate[startHalf];
        let formEndTime = endTime.substring(0, 10) + ' ' + typeDate[endHalf];

        // 当组成的数据和当前的数据不相同时，才重新赋值
        if (
          formStartTime != form.startTime &&
          formEndTime != form.endTime &&
          duration != form.duration
        ) {
          setForm({
            startTime: formStartTime,
            endTime: formEndTime,
            duration: duration,
          });
        }
      }
    }else{
      setForm({
        startTime: '',
        endTime: '',
        duration: '',
      });
    }
  }, [value]);

  useEffect(() => {
    // 组织数据，3个字段，组织成5个字段，再组织成1个字段
    // 因为这3个字段要组成1个字段，所以这3个字段如果没有任何一个，则认为要组成的字段为没填
    if (!form.startTime || !form.endTime || !String(form.duration)) {
      onConfirm('');
    } else {
      let formData = {
        startTime: undefined,
        endTime: undefined,
        startHalf: undefined,
        endHalf: undefined,
        duration: undefined,
      };

      let typeDate = {
        '上午': '1',
        '下午': '2',
      };

      // 1、开始时间
      formData.startTime = form.startTime.substring(0, 10);
      formData.startHalf = typeDate[form.startTime.slice(-2)];

      // 2、结束时间
      formData.endTime = form.endTime.substring(0, 10);
      formData.endHalf = typeDate[form.endTime.slice(-2)];
      // 3、时间范围
      formData.duration = form.duration;
      onConfirm(JSON.stringify(formData));
    }
  }, [form]);

  // 开始时间或结束时间变化，计算请假时长
  useEffect(() => {
    if (form.startTime && form.endTime) {
      const totalDays = getDifferenceDay(form.startTime, form.endTime);
      setForm({...form, duration: totalDays});
    }
  }, [form.startTime, form.endTime]);

  return (
    <View>
      {/* <TouchableOpacity onPress={()=>{
        console.log(disabled);
      }}><Text>测试</Text></TouchableOpacity> */}
      {/* 开始时间 */}
      <View style={[styles.background]}>
        <View style={[styles.label]}>
          <View style={{marginRight: 30, flexDirection: 'row'}}>
            <Text style={styles.lableFont}>开始时间</Text>
            <Text style={{color: 'red', width: 8}}>{require ? '*' : ''}</Text>
          </View>
          <View style={styles.picker}>
            <MyDateHalfPicker
              placeholder={placeholder || '请选择'}
              value={form.startTime}
              formatt={format}
              onConfirm={date => {
                setForm({
                  ...form,
                  startTime: date,
                });
              }}
              style={{flex: 1}}
              disabled={disabled}
              fontStyle={{fontSize: 16, padding: 15, paddingLeft: 24}}
            />

            <Text
              style={{
                fontFamily: 'iconfont',
                color: '#999999',
                fontSize: 20,
                paddingRight: 10,
              }}>
              {'\ue6ea'}
            </Text>
          </View>
        </View>
        {/* 是否展示下划线 */}
        <SpliteLine style={styles.line}></SpliteLine>
      </View>
      {/* 结束时间 */}
      <View style={[styles.background]}>
        <View style={[styles.label]}>
          <View style={{marginRight: 30, flexDirection: 'row'}}>
            <Text style={styles.lableFont}>结束时间</Text>
            <Text style={{color: 'red', width: 8}}>{require ? '*' : ''}</Text>
          </View>
          <View style={styles.picker}>
            <MyDateHalfPicker
              placeholder={placeholder || '请选择'}
              value={form.endTime}
              formatt={format}
              onConfirm={date => {
                setForm({
                  ...form,
                  endTime: date,
                });
              }}
              disabled={disabled}
              style={{flex: 1}}
              fontStyle={{fontSize: 16, padding: 15, paddingLeft: 24}}
            />

            <Text
              style={{
                fontFamily: 'iconfont',
                color: '#999999',
                fontSize: 20,
                paddingRight: 10,
              }}>
              {'\ue6ea'}
            </Text>
          </View>
        </View>
        {/* 是否展示下划线 */}
        <SpliteLine style={styles.line}></SpliteLine>
      </View>
      {/* 时长 */}
      <View style={[styles.background]}>
        <View style={[styles.label]}>
          <View style={{marginRight: 30, flexDirection: 'row'}}>
            <Text style={styles.lableFont}>范围时长</Text>
            <Text style={{color: 'red', width: 8}}>{'*'}</Text>
          </View>
          <View style={styles.picker}>
            <TextInput
            editable={!disabled}
              onChangeText={text => {
                setForm({
                  ...form,
                  duration: text,
                });
              }}
              // value={form.duration ? String(form.duration) : form.duration}
              value={String(form.duration)}
              style={{
                padding: Platform.OS == 'ios' ? 15 : 10,
                paddingLeft: 24,
                flex: 1,
                fontSize: 16,
                color:disabled?'#666666':null
              }}
              placeholder={'请填写'}
              placeholderTextColor={'#ccc'}
              keyboardType={'numeric'}></TextInput>
            <Text style={{fontSize: 16, paddingRight: 15, paddingLeft: 15}}>
              天
            </Text>
          </View>
        </View>
        {/* 是否展示下划线 */}
        <SpliteLine style={styles.line}></SpliteLine>
      </View>
    </View>
  );
};

export default DateRangeJsonStr;

const styles = StyleSheet.create({
  line: {
    paddingLeft: 16,
    paddingRight: 16,
  },
  label: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    flex: 1,
  },
  picker: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minHeight: 30,
  },

  background: {
    backgroundColor: 'white',
  },
  container: {
    flex: 1,
  },
  lableFont: {
    color: '#000000',
    fontSize: 16,
  },
  inputIOS: {
    fontSize: 15,
    padding: 15,
  },
  inputAndroid: {
    fontSize: 15,
    padding: 10,
  },
});
