import { Dimensions, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import SpliteLine from '../../component/SpliteLine'
import Surname from '../../component/Surname';
import MyDatePicker from '../../component/MyDatePicker';
import { addMinutes, format } from 'date-fns';
import MyMultiPicker from '../../component/MyMultiPicker';
import { SafeAreaView } from 'react-native-safe-area-context';

const NoteAdd = ({ navigation, route }) => {

  const [form, setForm] = useState({
    users: [], type: '1', date: format(addMinutes(new Date(), 15), 'yyyy-MM-dd HH:mm:ss')
  });
  const [weekDate, setWeekDate] = useState([
    {
      label: '周一',
      value: '1',
    },
    {
      label: '周二',
      value: '2',
    },
    {
      label: '周三',
      value: '3',
    },
    {
      label: '周四',
      value: '4',
    },
    {
      label: '周五',
      value: '5',
    },
    {
      label: '周六',
      value: '6',
    },
    {
      label: '周日',
      value: '7',
    },
  ]);
  const [monthDate, setMonthDate] = useState([
  ]);

  useEffect(() => {
    let months = [];

    for (let i = 1; i <= 31; i++) {
      months.push({ label: i + '号', value: i + "" });
    }
    setMonthDate(months);
  }, []);

  useEffect(() => {

    if (route.params && route.params.from == 'SelectPersonnelCommonMultiple') {
      console.log(route.params.data.userList)

      if (route.params.data.userList.length > 0) {
        handleSelectUser(route.params.data.userList);
      }

    }
  }, [route.params]);

  const handleSelectUser = (users) => {

    setForm({ ...form, users: users });
  }

  return (
    <SafeAreaView edges={['bottom']} style={{flex:1}}>
      <ScrollView style={{flex:1}}>
        <TextInput placeholder='请输入提醒事项标题' style={[styles.input, { marginVertical: 10 }]}></TextInput>
        <TextInput multiline={true} placeholder='开始书写' style={[styles.input, { minHeight: 200, alignItems: 'flex-start', justifyContent: 'flex-start' }]}></TextInput>
        <SpliteLine></SpliteLine>
        <View style={styles.item}>
          <Text style={styles.label}>是否紧急</Text>
          <Switch color="#007BF6" onValueChange={() => { }} value={0} />
        </View>
        <SpliteLine></SpliteLine>
        <View style={styles.item}>
          <Text style={styles.label}>是否使用默认密钥</Text>
          <Switch color="#007BF6" onValueChange={() => { }} value={0} />
        </View>
        <View style={[styles.itemView, { flexDirection: "row", alignItems: 'center' }]}>
          <Text style={styles.label}>设置提醒时间
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginLeft: 10 }} >
            <TouchableOpacity onPress={() => {
              setForm({ ...form, type: '1' })
            }}>
              <Text style={[styles.timeBtn, { backgroundColor: form.type == '1' ? '#007BF6' : '#f3f3f6', color: form.type == '1' ? 'white' : '#101010' }]} >一次</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
              setForm({ ...form, type: '2' })
            }}>
              <Text style={[styles.timeBtn, { backgroundColor: form.type == '2' ? '#007BF6' : '#f3f3f6', color: form.type == '2' ? 'white' : '#101010' }]} >每天</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
              setForm({ ...form, type: '3' })
            }}>
              <Text style={[styles.timeBtn, { backgroundColor: form.type == '3' ? '#007BF6' : '#f3f3f6', color: form.type == '3' ? 'white' : '#101010' }]} >周</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
              setForm({ ...form, type: '4' })
            }}>
              <Text style={[styles.timeBtn, { backgroundColor: form.type == '4' ? '#007BF6' : '#f3f3f6', color: form.type == '4' ? 'white' : '#101010' }]} >月</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* 一次 */}
        {
          form.type == '1' && <View style={{ backgroundColor: 'white' }}>
            <View style={{ height: 40, backgroundColor: "#f3f3f6", borderRadius: 6, width: Dimensions.get('screen').width * 0.5, marginLeft: 20, flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontFamily: "iconfont", fontSize: 20, paddingLeft: 10, color: '#101010' }} >{'\ue6b4'}</Text>
              <MyDatePicker placeholder="请选择" value={form.date} onConfirm={(date) => {
                console.log("选中ss：" + date)
              }} style={{ flex: 1 }} fontStyle={{ fontSize: 15, paddingTop: 10, marginLeft: -15 }} />
            </View>
          </View>
        }
        {/* 每天 */}
        {
          form.type == '2' && <View style={{ backgroundColor: 'white', }}>
            <View style={{ height: 40, backgroundColor: "#f3f3f6", borderRadius: 6, width: Dimensions.get('screen').width * 0.3, marginLeft: 20, flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontFamily: "iconfont", fontSize: 20, paddingLeft: 10, color: '#101010' }} >{'\ue6b4'}</Text>
              <MyDatePicker placeholder="请选择" value={form.date} mode={'time'} formatt={'HH:mm'} onConfirm={(date) => {
                console.log("选中ss：" + date)
              }} style={{ flex: 1 }} fontStyle={{ fontSize: 15, paddingTop: 10, marginLeft: -15 }} />
            </View>
          </View>
        }
        {/* 每周 */}
        {
          form.type == '3' && <View style={{ backgroundColor: 'white' }}>
            <View style={{ flexDirection: 'row', marginBottom: 10, backgroundColor: '#f3f3f6', width: Dimensions.get('screen').width * 0.85, borderRadius: 6, paddingVertical: 10, marginLeft: 20 }}>
              <Text style={{ fontFamily: "iconfont", fontSize: 20, paddingLeft: 10, color: '#101010' }} >{'\ue6b4'}</Text>

              <MyMultiPicker placeholder={"请选择周几"} style={{ marginLeft: 6 }} placeholderColor='#101010' items={weekDate} onConfirm={(values) => {

              }}></MyMultiPicker>

            </View>
            <View style={{ height: 40, backgroundColor: "#f3f3f6", borderRadius: 6, width: Dimensions.get('screen').width * 0.3, marginLeft: 20, flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontFamily: "iconfont", fontSize: 20, paddingLeft: 10, color: '#101010' }} >{'\ue6b4'}</Text>
              <MyDatePicker placeholder="请选择" value={form.date} mode={'time'} formatt={'HH:mm'} onConfirm={(date) => {
                console.log("选中ss：" + date)
              }} style={{ flex: 1 }} fontStyle={{ fontSize: 15, paddingTop: 10, marginLeft: -15 }} />
            </View>
          </View>
        }
        {/* 每月 */}
        {
          form.type == '4' && <View style={{ backgroundColor: 'white' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10, backgroundColor: '#f3f3f6', width: Dimensions.get('screen').width * 0.85, borderRadius: 6, marginLeft: 20 }}>
              <Text style={{ fontFamily: "iconfont", fontSize: 20, paddingLeft: 10, color: '#101010' }} >{'\ue6b4'}</Text>

              <MyMultiPicker placeholder={"请选择日期"} style={{ marginLeft: 0, padding: 5 }} placeholderColor='#101010' items={monthDate} onConfirm={(values) => {

              }}></MyMultiPicker>

            </View>
            <View style={{ height: 40, backgroundColor: "#f3f3f6", borderRadius: 6, width: Dimensions.get('screen').width * 0.3, marginLeft: 20, flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontFamily: "iconfont", fontSize: 20, paddingLeft: 10, color: '#101010' }} >{'\ue6b4'}</Text>
              <MyDatePicker placeholder="请选择" value={form.date} mode={'time'} formatt={'HH:mm'} onConfirm={(date) => {
                console.log("选中ss：" + date)
              }} style={{ flex: 1 }} fontStyle={{ fontSize: 15, paddingTop: 10, marginLeft: -15 }} />
            </View>
          </View>
        }
        <View style={styles.itemView}>
          <Text style={styles.label}>添加被提醒人</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', }}>
            {form.users && form.users.map(item => (
              <View
                style={{
                  flexDirection: 'row',
                  backgroundColor: '#dfefff',
                  borderRadius: 1,
                  marginTop: 5,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 5,
                  padding: 3,
                }}>
                <Surname
                  width={29}
                  borderRadius={4}
                  height={29}
                  fontSize={16}
                  type={'first'}
                  name={item.userName}
                  avatarUrl={item.userAvatar}></Surname>
                <Text style={{ color: '#101010', paddingLeft: 5 }}>
                  {item.userName}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    // setModalSwitchForm({
                    //   ...switchForm,
                    //   userId: '',
                    //   userName: '',
                    // });
                  }}>
                  <Text
                    style={{
                      fontFamily: 'iconfont',
                      color: '#666666',
                      fontSize: 14,
                      textAlign: 'center',
                      justifyContent: 'center',
                      alignItems: 'center',
                      padding: 5,
                    }}>
                    {'\ue678'}
                  </Text>
                </TouchableOpacity>
              </View>
            ))
            }
            <TouchableOpacity
              activeOpacity={0.5}
              style={stylesAddButton.container}
              onPress={() => {
                // toSelectPersonnel();
                navigation.navigate("SelectPersonnelCommonMultiple", { from: 'NoteAdd', title: "选择被提醒人", selects: [] })
              }}>
              <Text
                style={{
                  fontFamily: 'iconfont',
                  color: '#0079F6',
                  fontSize: 22,
                  textAlign: 'center',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                {'\ue664'}
              </Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>
      <View style={styleSubmitButton.container}>
          <TouchableOpacity
            style={styleSubmitButton.button}
            onPress={() => {
              //提交表单
              }}>
            <Text style={styleSubmitButton.buttonText}>提交</Text>
          </TouchableOpacity>
        </View>
    </SafeAreaView>

  )
}

export default NoteAdd

const styles = StyleSheet.create({
  timeBtn: {
    backgroundColor: "#f3f3f6",
    fontSize: 14,
    color: '#101010',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginHorizontal: 5,
    textAlign: 'center'
  }
  ,
  itemView: {
    backgroundColor: 'white', paddingHorizontal: 20,
    paddingVertical: 15,
  },
  label: { color: '#101010', fontSize: 16 },
  input: {
    backgroundColor: 'white',
    paddingLeft: 20,
    color: '#101010'
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
  },
})
const stylesAddButton = StyleSheet.create({
  container: {
    height: 34,
    lineHeight: 34,
    width: 34,
    backgroundColor: '#dfefff',
    marginTop: 6,
    marginLeft: 6,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
});
const styleSubmitButton = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    shadowOpacity: 0.1,
    elevation: 5,
  },
  button: {
    backgroundColor: '#007eff',
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
