import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import FormSelectItem from '../component/FormSelectItem'
import FormTextArea from '../component/FormTextArea'
import { SafeAreaView } from 'react-native-safe-area-context'

const TeacherWorkExperience = ({navigation}) => {
    return (
        <View style={{flex:1}}>
        <ScrollView style={{flex:1}}>
            <View style={{ marginTop: 10,flex:1 }}>

                <FormSelectItem
                    type={'date'} dateMode={'date'}
                    label={'开始时间'} require={true} spliteLine={true}
                ></FormSelectItem>

                <FormSelectItem
                    type={'date'} dateMode={'date'}
                    label={'结束时间'} require={false}
                ></FormSelectItem>
                <View style={{height:10}}>

                </View>
                <FormTextArea
                label={'工作经历'} require={true}  placeholder={'请填写地点、岗位、获奖信息等'}
                ></FormTextArea>

            </View>
            

        </ScrollView>
        <SafeAreaView edges={['bottom']} style={styles.controlBox}>
        <TouchableOpacity style={styles.control} onPress={() => { navigation.goBack(); }}>
          <Text style={styles.cancel}>取消</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.control} onPress={() => { updateEdit(); }}>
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