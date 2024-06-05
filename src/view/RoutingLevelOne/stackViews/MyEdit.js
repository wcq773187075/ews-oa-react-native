import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Dimensions, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import MyDatePicker from '../../component/MyDatePicker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { apiGet, apiPost } from '../../../request/http';

import { dictWithLabel, getDictName, getDictValueList } from '../../../request/api/dict';
import Api from '../../../request/api/Api';
import EditInput from '../../component/picker/EditInput';
import EditPicker from '../../component/picker/EditPicker';
import NoEditLine from '../../component/picker/NoEditLine';
import SpliteLine from '../../component/SpliteLine';
import Toast from 'react-native-toast-hybrid';


export default function MyEdit({ navigation, route }) {
  const [form, setForm] = useState({ sex: "", user: {} });


  // 获取用户详情
  const getInfo = async (id) => {
    let url = Api.my.myInfo  + id
    console.log(url)
    let res = await apiGet(url)
    if (res.data.success) {
      console.log('用户信息：', res.data.data)
      let infoData = res.data.data
      setForm(infoData)
    }
  }
  useEffect(() => {
    //  console.log(route.params.id)
    let id = route.params.id
    console.log(id)
    getInfo(id)
  }, [])

  // 所用到的字典
  const [dictList, setDictList] = useState([]);
  const getDict = async () => {
    //职位、人员类型、性别、 民族、党务职位
    const dicts = await getDictValueList(["position", "staffType", "politicalStatus", "sex", "nation", "partyPosition"])
    setDictList(dicts);
  }
  useEffect(() => {
    getDict()
  }, [])

  const validateToPhone = (value)=>{
    let pass = true
    if(value){
      const reg1 = /^\d{3}-\d{7,8}|\d{4}-\d{7,8}$/
      const reg2 = /(^(1[3-9])\d{9}$)/
      if (reg1.test(value) || reg2.test(value)) {
        pass = true
    } else {
        Toast.error('请输入有效的手机或座机号码')
        pass = false

    }
    }
    return pass
  }
  const validateToEmail = (value)=>{
    let pass = true
    if(value){
      const reg = /(^[A-Za-z0-9\u4e00-\u9fa5]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$)/

      if (reg.test(value)) {
        pass = true
    } else {
        Toast.error('请输入有效的邮箱地址')
        pass = false

    }
    }
    return pass
  }
  

  // 更新
  const updateEdit = () => {
    let pass = true
    // 1、手机号校验
    if(form.user.phone){
      pass = validateToPhone(form.user.phone)
      if(!pass){
        return
      }
    }
    // 2、邮箱校验
    if(form.user.email){
      pass = validateToEmail(form.user.email)
      if(!pass){
        return
      }
    }

    apiPost(Api.my.myUpdate, form).then(res => {
      console.log('更新：', res)
      if (res.data.success) {
        let id = route.params.id
        getInfo(id)
        Toast.info("更新成功");
        navigation.navigate('My') 

        // Alert.alert('提示', '更新成功', [
        //   {
        //     text: '确定',
        //     onPress: () => { navigation.navigate('My') },
        //     style: 'default',
        //   },
        // ]);
      } else {
        Alert.alert('提示', '更新失败', [
          {
            text: '确定',
            onPress: () => { },
            style: 'default',
          },
        ]);
      }
    })
  }


  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.contentBody}>
        <EditPicker label="性别" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请选择" list={dictWithLabel(dictList['sex'])} />
        {/* <NoEditLine label="姓名" content={form.user.name}></NoEditLine> */}
        <EditInput label="手机号" content={form.user.phone} onChangeText={(text) => setForm({ ...form, user: { ...form.user, phone: text } })} placeholder="请输入" />
        <EditInput label="地址" content={form.user.address} onChangeText={(text) => setForm({ ...form, user: { ...form.user, address: text } })} placeholder="请输入" />
        <EditInput label="邮箱" content={form.user.email} onChangeText={(text) => setForm({ ...form, user: { ...form.user, email: text } })} placeholder="请输入" />
        {/* <EditPicker list={dictWithLabel(dictList['flowStatus'])} label="角色" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请选择" list={sex} /> */}
        {/* <EditPicker label="部门" content={form.sex} onChangeText={(text) => setForm({ ...form, sex: text })} placeholder="请选择"  /> */}
        <NoEditLine label="部门" content={form.departmentName}></NoEditLine>
                {/* <NoEditLine label="职位" content={getDictName(dictList['position'], form.position)} ></NoEditLine> */}
        {/* <NoEditLine label="人员类型" content={getDictName(dictList['staffType'], form.staffType)} ></NoEditLine> */}
        {/* <EditPicker label="人员类型" content={form.staffType} onChangeText={(text) => setForm({ ...form, staffType: text })} placeholder="请选择" list={dictWithLabel(dictList['staffType'])} /> */}
        {/* <NoEditLine label="政治面貌" content={getDictName(dictList['politicalStatus'], form.politicalStatus)} ></NoEditLine>
        <NoEditLine label="党务部门" content={form.partyDeptName}></NoEditLine>
        <NoEditLine label="党务职位" content={getDictName(dictList['partyPosition'], form.partyPosition)}></NoEditLine> */}
        {/* <EditPicker label="政治面貌" content={form.politicalStatus} onChangeText={(text) => setForm({ ...form, politicalStatus: text })} placeholder="请选择" list={dictWithLabel(dictList['politicalStatus'])} /> */}
        {/* <EditInput label="籍贯" content={form.birthPlace} onChangeText={(text) => setForm({ ...form, birthPlace: text })} placeholder="请输入" /> */}
        <View style={styles.pickItemBox}>
          <Text style={styles.pickTitle}>出生日期</Text>
          <MyDatePicker mode='date'  formatt='yyyy-MM-dd' placeholder="请选择" value={form.birthDate} showRightIcon={true}  isRightIconAndRow={true} onConfirm={(date) => {
            console.log("选中ss：" + date)
            setForm((old) => {
              old.birthDate = date
              return old
            })
          }} style={styles.pick} fontStyle={{ fontSize: 16, padding: 15,paddingLeft:0 }} />
        </View>
        <EditInput label="毕业院校" content={form.graduationSchool} onChangeText={(text) => setForm({ ...form, graduationSchool: text })} placeholder="请输入" />
        <View style={{paddingHorizontal:20,backgroundColor:"white"}}><SpliteLine ></SpliteLine></View>
        {/* <EditInput label="身份证号" content={form.idCard} onChangeText={(text) => setForm({ ...form, idCard: text })} placeholder="请输入" />
        <EditPicker label="民族" content={form.nation} onChangeText={(text) => setForm({ ...form, nation: text })} placeholder="请选择" list={dictWithLabel(dictList['nation'])} />
        <EditInput label="毕业院校" content={form.graduationSchool} onChangeText={(text) => setForm({ ...form, graduationSchool: text })} placeholder="请输入" />
        <EditInput label="专业" content={form.major} onChangeText={(text) => setForm({ ...form, major: text })} placeholder="请输入" />
        <EditInput label="学历" content={form.education} onChangeText={(text) => setForm({ ...form, education: text })} placeholder="请输入" />
        <EditInput label="学位" content={form.degree} onChangeText={(text) => setForm({ ...form, degree: text })} placeholder="请输入" /> */}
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

const styles = StyleSheet.create({
  contentBody: {
    position: 'relative',
    flex: 1,
    marginBottom: 10
  },
  noEdit: {
    paddingHorizontal: 20,
    fontSize: 18,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 55,
    backgroundColor: '#fff',

  },
  noEditTitle: {
    fontSize: 17,
    color: '#666',
    display: 'block',
    width: 80
  },
  noEditInfo: {
    fontSize: 17,
    color: '#101010'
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
    paddingHorizontal: 20,
    minHeight: 50
  },
  pickTitle: {
    width: 80,
    fontSize: 16,
    color: '#666666',
  },
  pick: {
    // width: '100%',
    fontSize: 16,
    flex: 1,
    width: Dimensions.get('window').width - 80
  },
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
