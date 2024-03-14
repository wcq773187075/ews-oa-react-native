import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import FormSelectItem from '../component/FormSelectItem'
import FormTextArea from '../component/FormTextArea'
import { SafeAreaView } from 'react-native-safe-area-context'
import Toast from 'react-native-toast-hybrid'
import { apiPost } from '../../request/http'
import Api from '../../request/api/Api'
import { format } from 'date-fns'

const TeacherWorkExperience = ({navigation}) => {
  const [formData,setFormData] =useState({}); 

  const saveData=()=>{
    Alert.alert("提示", "确认要保存?", [
      {
        text: '确认', onPress: () => {
          apiPost(Api.teacher.teacherREsumeAdd,formData).then(res => {
            if (res.data.success) {
              Toast.info('保存成功');
              navigation.navigate('TeacherInfoTab')
            } else {
              Alert.alert('提示', res.data.msg);
            }
          });
        }
      },
      { text: '取消', onPress: () => console.log('取消') },
    ])
  }
    return (
        <View style={{flex:1}}>
        <ScrollView style={{flex:1}}>
            <View style={{ marginTop: 10,flex:1 }}>

                <FormSelectItem
                    type={'date'} dateMode={'date'}
                    data={formData.startTime}
                    label={'开始时间'} require={true} spliteLine={true}
                    onChangeText={(text)=>{
                      setFormData({...formData,startTime:format(text,'yyyy-MM-dd')});
                    }}
                ></FormSelectItem>

                <FormSelectItem
                    type={'date'} dateMode={'date'}
                    data={formData.endTime}
                    label={'结束时间'} require={false}
                    maximumDate={new Date()}
                    onChangeText={(text)=>{
                      setFormData({...formData,endTime:format(text,'yyyy-MM-dd')});
                    }}
                ></FormSelectItem>
                <View style={{height:10}}>

                </View>
                <FormTextArea
                label={'工作经历'} require={true} value={formData.experience}  placeholder={'请填写地点、岗位、获奖信息等'}
                onChangeText={(text)=>{
                  setFormData({...formData,experience:text});
                }}
                ></FormTextArea>

            </View>
            

        </ScrollView>
        <SafeAreaView edges={['bottom']} style={styles.controlBox}>
        <TouchableOpacity style={styles.control} onPress={() => { navigation.goBack(); }}>
          <Text style={styles.cancel}>取消</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.control} onPress={() => { saveData(); }}>
          <Text style={styles.save}>保存</Text>
        </TouchableOpacity>
      </SafeAreaView>
      </View>
    )
}

export default TeacherWorkExperience

const styles = StyleSheet.create({
      // 操作按钮
  controlBox: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowOffset: -1,
    shadowOpacity: 0.1
  },
  control: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50
  },
  cancel: {
    color: '#333',
    fontSize: 15
  },
  save: {
    color: '#007BF6',
    fontSize: 15
  }
})