import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  TextInput,
} from 'react-native';
import SpliteLine from '../../SpliteLine';
import {useNavigation} from '@react-navigation/native';
import {useRoute} from '@react-navigation/native';

const ApprovalFormComponent = ({
  value,
  placeholder,
  onConfirm,
  format,
  disabled,
  filedName,
  require=true,
  category=''
}) => {
  const navigation = useNavigation();
  const route = useRoute();
  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    relateInstanceId: '',
    relateInstanceName: '',
  });

  // 把拿到的数据给父组件
  useEffect(() => {
    // 如果数据重复,则不操作
    if (JSON.stringify(value) != JSON.stringify(form)&&form.relateInstanceId) {
      onConfirm(form);
    }
  }, [form]);

  //   双向绑定
  useEffect(() => {
    // 如果数据重复，则不操作
    if (JSON.stringify(value) != JSON.stringify(form)) {
      if (value.relateInstanceName && value.relateInstanceId) {
        setForm({
          ...form,
          relateInstanceName: value.relateInstanceName,
          relateInstanceId: value.relateInstanceId,
        });
      } else {
        if(form.relateInstanceId!=''){
           setForm({...form, relateInstanceName: '', relateInstanceId: ''});
        }
        
      }
    }
  }, [value]);

  const handleToSelect = () => {
    console.log(form)
    navigation.navigate('ToDoListComponentPage', {
      fieldsName: filedName,
      category:category
    });
  };

  useEffect(() => {
    // 从关联申请页面回来

    if (route.params && route.params.type == 'relateInstance') {
      let selectedRelateInstance = route.params.selectedItems[0];
      let relateInstanceId = selectedRelateInstance.id;
      let processVars = selectedRelateInstance.processVars;
      let title = processVars.itemTitle;
      if (processVars.dateRangeJsonStr) {
        let dateRangeJsonStr = JSON.parse(processVars.dateRangeJsonStr);
        let typeDate = {
          1: '上午',
          2: '下午',
        };
        title =
          title +
          '[' +
          dateRangeJsonStr.startTime +
          typeDate[dateRangeJsonStr.startHalf] +
          '至' +
          dateRangeJsonStr.endTime +
          typeDate[dateRangeJsonStr.endHalf] +
          ']';

        
      }else if(processVars.relateInstanceName){
        title = processVars.relateInstanceName
      }

      setForm({
        relateInstanceId,
        relateInstanceName: title,
      });
    }
  }, [route.params]);

  // 删除选中
  const handleDelete = item => {
    setData(pre => {
      return [
        ...pre.filter(itemC => {
          return item.id != itemC.id;
        }),
      ];
    });
  };

  const ApprovalItem = ({item}) => {
    const handleToDetail = () => {
      navigation.navigate('ApplyInfo', {
        id: item.id,
        taskId: item.taskId,
        category: item.category,
        title: item.itemTitle,
        backPath: 'ApplyAdd',
        pageType: 'detail',
      });
    };
    return (
      <TouchableOpacity
        style={stylesApprol.contain}
        onPress={() => {
          handleToDetail();
        }}>
        <Text numberOfLines={1} ellipsizeMode="tail" style={stylesApprol.title}>
          {item.itemTitle}
        </Text>
        <Text style={{}}></Text>
        <TouchableOpacity
          onPress={() => {
            handleDelete(item);
          }}>
          <Text
            style={{
              fontSize: 16,
              paddingRight: 10,
              paddingLeft: 15,
              fontFamily: 'iconfont',
            }}>
            {'\ue678'}
          </Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View>
      <View style={[styles.background]}>
        <View style={[styles.label]}>
          <View style={{marginRight: 30, flexDirection: 'row'}}>
            <Text style={styles.lableFont}>关联申请</Text>
            {require&&<Text style={{color: 'red', width: 8}}>{'*'}</Text>}
          </View>
          <TouchableOpacity
            style={styles.picker}
            onPress={() => {
              handleToSelect();
            }}>
            {form.relateInstanceName ? (
              <Text
                style={{
                  padding: Platform.OS == 'ios' ? 15 : 10,
                  paddingLeft: 24,
                  flex: 1,
                  fontSize: 16,
                  color: '#101010',
                }}>
                {form.relateInstanceName}
              </Text>
            ) : (
              <Text
                style={{
                  padding: Platform.OS == 'ios' ? 15 : 10,
                  paddingLeft: 24,
                  flex: 1,
                  fontSize: 16,
                  color: '#ccc',
                }}>
                请选择
              </Text>
            )}

            <Text
              style={{
                fontSize: 16,
                paddingRight: 15,
                paddingLeft: 15,
                fontFamily: 'iconfont',
              }}>
              {'\ue665'}
            </Text>
          </TouchableOpacity>
        </View>
        {/* 选中的数据 */}
        {data.length ? (
          <View style={{paddingHorizontal: 20, paddingBottom: 20}}>
            {data.map(item => {
              return <ApprovalItem item={item}></ApprovalItem>;
            })}
          </View>
        ) : null}
        {/* 是否展示下划线 */}
        <SpliteLine style={styles.line}></SpliteLine>
      </View>
    </View>
  );
};

export default ApprovalFormComponent;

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

const stylesApprol = StyleSheet.create({
  contain: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f8f8f8',
    marginTop: 10,
    height: 40,
    alignItems: 'center',
    paddingLeft: 10,
  },
  title: {
    width: 180,
  },
});
