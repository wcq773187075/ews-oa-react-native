import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native'
import React, { useEffect, useState } from 'react'
import SpliteLine from '../../component/SpliteLine'
import DetailItem from '../../component/DetailItem'
import RNPickerSelect from 'react-native-picker-select';
import MyDatePicker from '../../component/MyDatePicker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { apiGet } from '../../../request/http';

import Api from '../../../request/api/Api';
import EditInput from '../../component/picker/EditInput';
import EditPicker from '../../component/picker/EditPicker';

const PickerItem = (list) => {
  const placeholder = {
    label: list.title,
    value: null,
    color: '#9EA0A4',
  };
  return (
    <View style={styles.pick}>
      <RNPickerSelect placeholder={placeholder}
        onValueChange={(value) => console.log(value)}
        items={list.name}
        doneText="确认"
      />
    </View>
  )
}
const pickerOptions = [
  { label: 'JAVA', value: '0' },
  { label: 'js', value: '1' },
  { label: 'ts', value: '2' },
  { label: 'html', value: '3' },
]



export default function MyEdit({ navigation, route }) {
  const [form, setForm] = useState({ sex: "",user:{} });
  const [sex, setSex] = useState([]);
  useEffect(() => {

    //  console.log(route.params.id)
    let id = route.params.id
    console.log(id)
    getInfo(id)

  }, [])
  // 获取用户详情
  const getInfo = async (id) => {
    let url = Api.my.myInfo + '/' + id
    console.log(url)
    let res = await apiGet(url)
    if (res.data.success) {
      console.log(res.data.data)
      let infoData = res.data.data
      setForm(infoData)

      // setDetailListData(
      //   [
      //     { title: '姓名', detail: infoData.user.name, type: 'normal' },
      //     { title: '手机号', detail: infoData.user.phone, type: 'normal' },
      //     { title: '角色', detail: '15066037939', type: 'picker', type: 'picker' },
      //     { title: '部门', detail: '15066037939', type: 'picker' },
      //     { title: '职位', detail: '2021级1班班主任2021级1班班主任2021级1班班主任2021级1班班主任2021级1班班主任', type: 'picker' },
      //     { title: '人员类型', detail: '15066037939', type: 'picker' },
      //     { title: '政治面貌', detail: '15066037939', type: 'picker' },
      //     { title: '籍贯', detail: '15066037939', type: 'picker' },
      //     { title: '性别', detail: '15066037939', type: 'picker' },
      //     { title: '出生日期', detail: '', type: 'datePicker' },
      //     { title: '身份证号', detail: '15066037939', type: 'normal' },
      //     { title: '民族', detail: '15066037939', type: 'picker' },
      //     { title: '毕业院校', detail: '15066037939', type: 'normal' },
      //     { title: '专业', detail: '15066037939', type: 'normal' },
      //     { title: '学历', detail: '15066037939', type: 'normal' },
      //     { title: '学位', detail: '15066037939', type: 'normal' },
      //   ]
      // )
    }
  }
  // const [infoData, setInfoData] = useState({})


  const [detailListData, setDetailListData] = useState(
    [
      // { title: '姓名', detail: '', type: 'normal' },
      // { title: '手机号', detail: '15066037939', type: 'normal' },
      // { title: '角色', detail: '15066037939', type: 'picker', type: 'picker' },
      // { title: '部门', detail: '15066037939', type: 'picker' },
      // { title: '职位', detail: '2021级1班班主任2021级1班班主任2021级1班班主任2021级1班班主任2021级1班班主任', type: 'picker' },
      // { title: '人员类型', detail: '15066037939', type: 'picker' },
      // { title: '政治面貌', detail: '15066037939', type: 'picker' },
      // { title: '籍贯', detail: '15066037939', type: 'picker' },
      // { title: '性别', detail: '15066037939', type: 'picker' },
      // { title: '出生日期', detail: '', type: 'datePicker' },
      // { title: '身份证号', detail: '15066037939', type: 'normal' },
      // { title: '民族', detail: '15066037939', type: 'picker' },
      // { title: '毕业院校', detail: '15066037939', type: 'normal' },
      // { title: '专业', detail: '15066037939', type: 'normal' },
      // { title: '学历', detail: '15066037939', type: 'normal' },
      // { title: '学位', detail: '15066037939', type: 'normal' },
    ]
  )

  const [language, setLanguage] = useState('Java');

  const handleLanguageChange = (language) => {
    setLanguage(language);
  };

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <ScrollView style={styles.contentBody}>
      <EditInput label="姓名姓名" content={form.user.name} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请输入" list={sex} />
      <EditInput label="手机号" content={form.user.phone} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请输入" list={sex} />
      <EditPicker label="角色" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请选择" list={sex} />
      <EditPicker label="部门" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请选择" list={sex} />
      <EditPicker label="职位" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请选择" list={sex} />
      <EditPicker label="人员类型" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请选择" list={sex} />
      <EditPicker label="政治面貌" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请选择" list={sex} />
      <EditPicker label="籍贯" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请输入" list={sex} />
      <EditPicker label="性别" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请选择" list={sex} />
      <EditPicker label="出生日期" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请选择" list={sex} />
      <EditInput label="身份证号" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请输入" list={sex} />
      <EditInput label="民族" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请输入" list={sex} />
      <EditInput label="毕业院校" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请输入" list={sex} />
      <EditInput label="专业" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请输入" list={sex} />
      <EditInput label="学历" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请输入" list={sex} />
      <EditInput label="学位" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请输入" list={sex} />

        {/* <View style={styles.detailBox}>      
          {
            detailListData ? detailListData.map((item, index) => {
              if (item.type === 'normal') {
                return <View style={styles.detailItemBox} key={index}>
                  <DetailItem title={item.title} detail={item.detail} titleSize={16} detailSize={16}></DetailItem>
                </View>
              } else if (item.type === 'picker') {
                return <View key={index}>    
                  <EditPicker label="性别" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请选择" list={sex} />
                </View>
              } else if (item.type === 'datePicker') {
                return <View style={styles.pickItemBox} key={index}>
                  <Text style={styles.pickTitle}>{item.title}</Text>
                  <MyDatePicker placeholder="请选择" value={detailListData[index].detail} onConfirm={(date) => {
                    console.log("选中ss：" + date)
                  }} style={styles.pick} fontStyle={{ fontSize: 15, padding: 15 }} />
                </View>
              }
            }) : ''
          }
        </View> */}

      </ScrollView>
      <View style={styles.controlBox}>
        <TouchableOpacity style={styles.control} onPress={() => { navigation.navigate('My', { id: '' }) }}>
          <Text style={styles.cancel}>取消</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.control} onPress={() => { alert('保存成功'); navigation.navigate('My', { id: '' }) }}>
          <Text style={styles.save}>保存</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  contentBody: {
    position: 'relative',
    flex: 1,
    marginBottom: 50
  },
  descTopBox: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
  },
  nameBox: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10
  },
  leftNameBox: {
    height: 70,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  surname: {
    width: 30,
    height: 30,
    lineHeight: 30,
    backgroundColor: '#007BF6',
    color: "#fff",
    borderRadius: 4,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  name: {
    fontSize: 16,
    color: '#000',
    marginLeft: 10
  },
  editButton: {
    width: 80,
    height: 30,
    lineHeight: 30,
    verticalAlign: 'middle',
    borderWidth: 1,
    borderColor: '#007FFF',
    color: '#007FFF',
    textAlign: 'center',
    borderRadius: 4
  },
  flagBox: {
    paddingHorizontal: 15,
    paddingVertical: 7,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexWrap: 'wrap'
  },
  flagItem: {
    paddingTop: 7,
    paddingBottom: 7,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  flagIcon: {
    fontFamily: "iconfont",
    color: "#007EFF",
    fontSize: 20,
  },
  flagTitle: {
    fontSize: 16,
    marginLeft: 5,
    color: '#000'
  },
  detailBox: {
    marginVertical: 15
  },
  detailItemBox: {
    backgroundColor: '#fff',
    minHeight: 53,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  // picker
  pickItemBox: {
    backgroundColor: '#fff',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 15,
    minHeight: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  pickTitle: {
    width: 80,
    fontSize: 16
  },
  pick: {
    // width: '100%',
    fontSize: 16,
    flex: 1,
    with: Dimensions.get('window').width - 80
  },
  // 操作按钮
  controlBox: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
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
