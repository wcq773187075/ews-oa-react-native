import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import StudentEditItem from './component/StudentEditItem'
import { dictWithLabel } from '../../request/api/dict'
import Api from '../../request/api/Api'
import { apiPost } from '../../request/http'
import Toast from 'react-native-toast-hybrid';
import { format } from 'date-fns'
import FormSelectItem from '../component/FormSelectItem'

const StudentEdit = ({ route,navigation}) => {
  const [form, setForm] = useState({ name: "", sex: ""});
  const [sex, setSex] = useState([]);
  const [position, setPostion] = useState([]);
  const [nation, setNation] = useState([]);
  useEffect(() => {
    setForm(route.params.data)
    setSex(dictWithLabel(route.params.sex));
    setPostion(dictWithLabel(route.params.position));
    setNation(dictWithLabel(route.params.nation));
  }, [route]);
  const handleSubmit = () => {
    Alert.alert("提示", "确认要保存?", [
      {
        text: '确认', onPress: () => {
          apiPost(Api.moralEdu.updateStudent,form).then(res => {
            if (res.data.success) {
              Toast.info('保存成功');
              navigation.goBack()
            } else {
              Alert.alert('提示', res.data.msg);
            }
          });
        }
      },
      { text: '取消', onPress: () => console.log('取消') },
    ])
    // console.log(formData);  
    // 在这里处理表单提交逻辑，例如发送请求到服务器  
  };
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
     
      <KeyboardAvoidingView behavior="position"  style={{ flex: 1 }}>
     <ScrollView style={styles.container}>
        {/* <Text>{JSON.stringify(form)}</Text> */}
        <StudentEditItem label="学生姓名" content={form.name} onChangeText={(text) => setForm({ ...form, name: text })} />
        <StudentEditItem label="全国学籍号" content={form.countryCode} onChangeText={(text) => setForm({ ...form, countryCode: text })} />
        <StudentEditItem label="省学籍辅号" content={form.code} onChangeText={(text) => setForm({ ...form, code: text })} />
        <StudentEditItem label="性别" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请选择" list={sex} />
        {/* <StudentEditItem label="所属班级" content={form.className} onChangeText={(text) => setForm({ ...form,className: text })} /> */}

        {/* <StudentEditItem label="出生日期" placeholder={'请输入'} content={form.birthDate?format(form.birthDate,'yyyy-MM-dd'):""} onChangeText={(text) => setForm({ ...form, birthDate: text })} /> */}
        <FormSelectItem
            data={form.birthDate?format(form.birthDate,'yyyy-MM-dd'):null}
            items={{}}
            label="出生日期"
            type="date"
            dateMode={'date'}
            format={"yyyy-MM-dd"}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setForm({...form, birthDate: text});
            }}
          />
        <StudentEditItem label="民族" placeholder={'请输入'} list={nation} content={form.nation} onChangeText={(text) => setForm({ ...form, nation: text })} />
        <StudentEditItem label="籍贯" placeholder={'请输入'} content={form.birthPlace} onChangeText={(text) => setForm({ ...form, birthPlace: text })} />

        <StudentEditItem label="职务" content={form.position} onChangeText={(text) => setForm({ ...form, position: text })} placeholder="请选择" list={position} />
        <StudentEditItem label="家庭住址" placeholder={'请输入'} content={form.address} onChangeText={(text) => setForm({ ...form, address: text })} />
        <StudentEditItem label="身份证号"  placeholder={'请输入'} content={form.idCard} onChangeText={(text) => setForm({ ...form, idCard: text })} />
        <StudentEditItem label="家长姓名"  placeholder={'请输入'} content={form.parent} onChangeText={(text) => setForm({ ...form, parent: text })} />
        <StudentEditItem label="联系方式"   placeholder={'请输入'}content={form.phone} onChangeText={(text) => setForm({ ...form, phone: text })} />
         </ScrollView>
        </KeyboardAvoidingView>
     

      <TouchableOpacity style={styles.editBtnTouch} onPress={handleSubmit}>
        <View style={styles.editBtn}>
          <Text style={styles.editBtnFont}>保存</Text>
        </View>
      </TouchableOpacity>

    </SafeAreaView>
  )
}

export default StudentEdit

const styles = StyleSheet.create({
  title: {
    paddingLeft: 20,
    paddingBottom: 5,
    paddingTop: 5,
    fontSize: 12,
    color: '#909091'
  },
  container: {
    flexGrow: 1,
  },
  editBtn: {
    height: 50,
    backgroundColor: 'white',
    shadowOpacity: 0.1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  editBtnTouch: {


  },
  editBtnFont: {
    color: '#007EFF',
    fontSize: 16
  }
})
