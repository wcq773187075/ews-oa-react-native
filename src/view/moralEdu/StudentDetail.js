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
import SpliteLine from '../component/SpliteLine'
import { useFocusEffect } from '@react-navigation/native'

const StudentDetail = ({ navigation, route }) => {

  const [data, setData] = useState({});
  const [rewardList, setRewardList] = useState([]);
  const [evaluationList, setEvaluationList] = useState([]);
  const [growthList, setGrowthList] = useState([]);
  const [dictList, setDictList] = useState([]);
  const getDict = async () => {
    const dicts = await getDictValueList(['studentPosition', 'sex','nation'])
    setDictList(dicts);
  }
  // useFocusEffect();

  useFocusEffect(
    React.useCallback(() => {
      // const fetchData = async () => {
      //   const data = await getDataFromAPI();
      //   setItems(data);
      // };
      fetchData();

      // 返回一个清理函数，这里不需要所以返回空函数
      return () => {};
    }, []), // 依赖项数组为空，表示只在聚焦时执行一次
  );
  const fetchData=() => {
    getDict();
    apiGet(Api.moralEdu.studentDetail + route.params.id).then(res => {
      if (res.data.success) {
        setData(res.data.data);
      } else {
        Alert.alert('提示', res.data.msg);
      }
    });
    apiPost(Api.moralEdu.rewardList, { page: 1, size: 99, query: [{ fieldName: 'student.id', value: route.params.id, operator: 'EQ' }] }).then(res => {
      if (res.data.success) {
        setRewardList(res.data.data.result);
      } else {
        Alert.alert('提示', res.data.msg);
      }
    });
    apiPost(Api.moralEdu.evaluationList, { page: 1, size: 99, query: [{ fieldName: 'student.id', value: route.params.id, operator: 'EQ' }] }).then(res => {
      console.log(res.data)
      if (res.data.success) {
        setEvaluationList(res.data.data.result);
      } else {
        Alert.alert('提示', res.data.msg);
      }
    });
    apiPost(Api.moralEdu.growthList, { page: 1, size: 99, query: [{ fieldName: 'studentId', value: route.params.id, operator: 'EQ' }] }).then(res => {
      console.log(res.data)
      if (res.data.success) {
        setGrowthList(res.data.data.result);
      } else {
        Alert.alert('提示', res.data.msg);
      }
    });
  }
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <ScrollView style={styles.container}>
        <ClassFormItem label="学生姓名" content={data.name} />
        <ClassFormItem label="全国学籍号" content={data.countryCode} />
        <ClassFormItem label="省学籍辅号" content={data.code} />
        <ClassFormItem label="性别" content={getDictName(dictList['sex'], data.sex)} />
        <ClassFormItem label="所属班级" content={data.className} />
        <ClassFormItem label="职务" content={getDictName(dictList['studentPosition'], data.position)} />
        <ClassFormItem label="出生日期" content={data.birthDate?format(data.birthDate,'yyyy-MM-dd'):""} />
        <ClassFormItem label="民族" content={getDictName(dictList['nation'], data.nation)} />
        <ClassFormItem label="籍贯" content={data.birthPlace} />
        <ClassFormItem label="家庭住址" content={data.address} />
        <ClassFormItem label="身份证号" content={data.idCard} />
        <ClassFormItem label="家长姓名" content={data.parent} />
        <ClassFormItem label="联系方式" content={data.phone} type={'phone'}/>
        {rewardList.length > 0 && <Text style={[styles.title]}>奖励表彰</Text>}
        {
          rewardList.map((reward, index) => {
            return <View key={index}><RewardsItem date={format(reward.rewardDate, 'yy/MM/dd')} content={reward.content} /></View>
          })
        }
        {evaluationList.length > 0 && <Text style={[styles.title]}>综合素质评价</Text>}

        {
          evaluationList.map((evaluation) => {
            return <View key={evaluation.id}><EvaluateExtents year={evaluation.evalTerm} data={evaluation} /></View>
          })
        }

        {growthList.length > 0 && <Text style={[styles.title]}>获奖记录</Text>}

        {
          growthList.map((growth) => {
            return <View key={growth.id} style={styles.growth}>
               <Text style={{fontSize:16,color:'#000',marginTop:15,marginBottom:10}}>{growth.awardName}</Text>
               <Text style={{fontSize:14,color:'#666',marginBottom:15}}>{format(growth.awardDate, 'yy/MM/dd')}  {growth.awardUnit}</Text>
               <SpliteLine/>
              </View>
          })
        }
        <View style={{height:20}}></View>
      </ScrollView>

      <TouchableOpacity style={styles.editBtnTouch} onPress={() => navigation.navigate('StudentEdit',{data:data,sex:dictList['sex'],position:dictList['studentPosition'],nation:dictList['nation']})}>
        <View style={styles.editBtn}>
          <Text style={styles.editBtnFont}>修改</Text>
        </View>
      </TouchableOpacity>

    </SafeAreaView>
  )

}

export default StudentDetail

const styles = StyleSheet.create({
  growth:{
    backgroundColor:'white',
    paddingHorizontal:20
  },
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
    elevation: 5,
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
