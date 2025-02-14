import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  TextInput,
} from 'react-native';
import {format as toFormat, differenceInMinutes, parseISO} from 'date-fns';
import {useNavigation} from '@react-navigation/native';
import {useRoute} from '@react-navigation/native';

// 目前不支持同一个表单里有多个这个组件，会导致赋值错误问题
const SelectPersonComponet = ({
  value,
  placeholder,
  onConfirm,
  format,
  disabled,
}) => {
  const navigation = useNavigation();
  const route = useRoute();
  const [form, setForm] = useState({reimburseUserIds: [],
    reimburseUserTitles: []});


  useEffect(()=>{
    if(form&&form.reimburseUserIds&&form.reimburseUserIds.length>0){
      if(JSON.stringify(value) != JSON.stringify(form)){
        onConfirm(form)
      }
    }
   
  },[form])

  
  useEffect(()=>{
    if(JSON.stringify(value) != JSON.stringify(form)){
      setForm(value)
    }
  },[value])

  const handleSelectPerson = () => {
    navigation.navigate('SelectPersonnelCommon', {
      from: 'ApplyAddFinance',
      fieldName: 'componentSelect',
    });
  };

  /**
   * 选择回来的人员数据进行处理
   */
  const handleSelectUser = userList => {
    console.log('拿回来数据了', JSON.stringify(userList));
    if (userList.length) {
      let reimburseUserIds = [];
      let reimburseUserTitles = [];
      userList.forEach(item => {
        reimburseUserIds.push(item.userId);
        reimburseUserTitles.push(item.title);
      });

      setForm({ reimburseUserIds,
        reimburseUserTitles});
    }
  };

  /**
   * 选择人员返回页面时，获取人员数据
   */
  useEffect(() => {
    // 如果是从选择人员页面返回
    if (route.params) {
      if (
        route.params.from == 'SelectPersonnelCommon' ||
        route.params.from == 'SelectPersonnelCommonSearch'
      ) {
        if (route.params.fieldName == 'componentSelect' && route.params.data && route.params.data.userList) {
            console.log('重新处理数据了',);
          handleSelectUser(route.params.data.userList);
        }
      }
    }
  }, [route.params]);

  return (
    <View>
      <TouchableOpacity
        onPress={() => {
          handleSelectPerson();
        }}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 12,
          paddingLeft: 15,
        }}>
        {form.reimburseUserTitles && form.reimburseUserTitles.length ? (
          <Text style={{color: '#101010', flex: 1, fontSize: 16}}>
            {form.reimburseUserTitles[0]}
          </Text>
        ) : (
          <Text style={{color: '#ccc', flex: 1, fontSize: 16}}>请选择</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default SelectPersonComponet;

const styles = StyleSheet.create({
  line: {
    paddingLeft: 16,
    paddingRight: 16,
  },
});
