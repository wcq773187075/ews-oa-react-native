import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import ClassFormItem from './component/ClassFormItem'
import RewardsItem from './component/RewardsItem'
import EvaluateExtents from './component/EvaluateExtents'
import { SafeAreaView } from 'react-native-safe-area-context'
import Api from '../../request/api/Api'
import { apiGet, apiPost } from '../../request/http'
import { getDictName, getDictValueList } from '../../request/api/dict'
import { format } from 'date-fns';

const StudentDetail = ({ navigation, route }) => {

  const [data, setData] = useState({});
  const [dictList, setDictList] = useState([]);
  const [rewardList, setRewardList] = useState([]);
  const getDict = async () => {
    const dicts = await getDictValueList(['studentPosition', 'sex'])
    console.log(dicts)
    setDictList(dicts);
  }
  useEffect(() => {
    getDict();
    apiGet(Api.moralEdu.studentDetail + route.params.id).then(res => {
      if (res.data.success) {
        setData(res.data.data);

      } else {
        Alert.alert('提示', res.data.msg);
      }
    });
    apiPost(Api.moralEdu.rewardList,{page:1,size:99,query:[{fieldName:'student.id',value:route.params.id,operator:'EQ'}]}).then(res=>{
      if (res.data.success) {
        setRewardList(res.data.data.result);
      } else {
        Alert.alert('提示', res.data.msg);
      }
    });
  }, []);
    return (
      <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
        <ScrollView style={styles.container}>
          <ClassFormItem label="学生姓名" content={data.name} />
          <ClassFormItem label="学号" content={data.code} />
          <ClassFormItem label="性别" content={getDictName(dictList['sex'], data.sex)} />
          <ClassFormItem label="所属班级" content={data.className} />
          <ClassFormItem label="职务" content={getDictName(dictList['studentPosition'], data.position)} />
          <ClassFormItem label="家庭住址" content={data.address} />
          <ClassFormItem label="身份证号" content={data.idCard} />
          <ClassFormItem label="家长姓名" content={data.parent} />
          <ClassFormItem label="联系方式" content={data.phone} />
          <Text style={[styles.title]}>奖励表彰</Text>
          {
            rewardList.map((reward,index)=>{
              return <View key={index}><RewardsItem date={format(reward.rewardDate, 'yy/MM/dd')} content={reward.content} /></View>
            })
          }
          <Text style={[styles.title]}>综合素质评价</Text>
          <EvaluateExtents year={'2023-11'} />
          <EvaluateExtents year={'2022-11'} />
          <EvaluateExtents year={'2021-11'} />
        </ScrollView>

        <TouchableOpacity style={styles.editBtnTouch} onPress={() => navigation.navigate('StudentEdit')}>
          <View style={styles.editBtn}>
            <Text style={styles.editBtnFont}>修改</Text>
          </View>
        </TouchableOpacity>

      </SafeAreaView>
    )
  
}

export default StudentDetail

const styles = StyleSheet.create({
  title: {
    paddingLeft: 20,
    paddingBottom: 5,
    paddingTop: 5,
    fontSize: 12,
    color: '#909091'
  },
  container: {
    flex: 1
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
