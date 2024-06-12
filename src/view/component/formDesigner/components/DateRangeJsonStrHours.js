import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  TextInput,
} from 'react-native';
import {format as toFormat,differenceInMinutes, parseISO} from 'date-fns';
import MyDateHalfPicker from './MyDateHalfPicker';
import MyDatePicker from './MyDatePicker';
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

      if (startTime && endTime && String(duration) && startHalf && endHalf) {
        let formStartTime,formEndTime;
        if(endHalf.length == 5 && startHalf.length == 5){
          formStartTime =
          startTime.substring(0, 10) + ' ' + startHalf;
         formEndTime = endTime.substring(0, 10) + ' ' + endHalf;
        }else{
          formStartTime =
          startTime.substring(0, 10) + ' ' +'00:00'
         formEndTime = endTime.substring(0, 10) + ' ' + '00:00';
        }
    
     
        
    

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
    }
    // else{
    //   setForm({
    //     startTime: '',
    //     endTime: '',
    //     duration: '',
    //   });
    // }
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
      formData.startHalf = form.startTime.split(' ')[1];

      // 2、结束时间
      formData.endTime = form.endTime.substring(0, 10);
      formData.endHalf = form.endTime.split(' ')[1];
      // 3、时间范围
      formData.duration = form.duration;
      onConfirm(JSON.stringify(formData));
    }
  }, [form]);

  // 开始时间或结束时间变化，计算请假时长
  useEffect(() => {
    if (form.startTime && form.endTime) {


// 将时间字符串解析为 Date 对象
const start = parseISO(form.startTime);
const end = parseISO(form.endTime);

// 计算时间差（以分钟为单位）
const diffInMinutes = differenceInMinutes(end, start);

// 将分钟转换为小时
const diffInHours = (diffInMinutes / 60).toFixed(1);
setForm(pre=>{
  return {
    ...pre,
    duration:diffInHours
  }
})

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
          <View style={{marginRight: 30, flexDirection: 'row',width: 80}}>
            <Text style={styles.lableFont}>开始时间</Text>
            <Text style={{color: 'red', width: 8}}>{require ? '*' : ''}</Text>
          </View>
          <View style={styles.picker}>
            {/* <MyDateHalfPicker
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
            /> */}
            <MyDatePicker
                placeholder={placeholder || '请选择'}
                value={form.startTime}
                showRightIcon={true}
                formatt={'yyyy-MM-dd HH:mm'}
                onConfirm={date => {
                  setForm({
                    ...form,
                    startTime: date,
                  });
                }}
                disabled={disabled}
                style={{flex: 1,}}
                fontStyle={{fontSize: 16, padding: 15,}}
              />

    
          </View>
        </View>
        {/* 是否展示下划线 */}
        <SpliteLine style={styles.line}></SpliteLine>
      </View>
      {/* 结束时间 */}
      <View style={[styles.background]}>
        <View style={[styles.label]}>
          <View style={{marginRight: 30, flexDirection: 'row',width: 80}}>
            <Text style={styles.lableFont}>结束时间</Text>
            <Text style={{color: 'red', width: 8}}>{require ? '*' : ''}</Text>
          </View>
          <View style={styles.picker}>
            {/* <MyDateHalfPicker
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
            /> */}
            <MyDatePicker
                placeholder={placeholder || '请选择'}
                value={form.endTime}
                showRightIcon={true}
                formatt={'yyyy-MM-dd HH:mm'}
                onConfirm={date => {
                  setForm({
                    ...form,
                    endTime: date,
                  });
                }}
                disabled={disabled}
                style={{flex: 1,}}
                fontStyle={{fontSize: 16, padding: 15,}}
              />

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
              小时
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
