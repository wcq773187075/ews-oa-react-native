import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import DetailItem from '../component/DetailItem'
import SpliteLine from '../component/SpliteLine'
import { format } from 'date-fns'
import { getDictName, getDictValueList } from '../../request/api/dict'
import { apiGet } from '../../request/http'
import Api from '../../request/api/Api'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useToast } from 'react-native-toast-hybrid'

const ClassWorkDetail = ({ route }) => {

  const [data, setData] = useState({ checkDate: '',points:'', gradeClass: [] });
  const [dictList, setDictList] = useState([]);
  const toast = useToast();
  const getDict = async () => {
    const dicts = await getDictValueList(['classCheckType'])
    setDictList(dicts['classCheckType']);
  }
  useEffect(() => {
    // console.log('You ddd :', route.params);
    // setData(route.params.item);
toast.loading('数据加载中');
    getDict()

    console.log(Api.moralEdu.classCheckDetail + route.params.id)

    apiGet(Api.moralEdu.classCheckDetail + route.params.id).then((res) => {
      toast.hide();
      if (res.data.success) {
        setData(res.data.data);
      } else {
        Alert.alert("信息获取异常"+res.data.msg)
      }
    }).catch(e=>{
      toast.hide();
    })

  }, []);

  // const dataList = [{ name: '2021级', classes: ['一班', '二班', '三班', '四班', '五班'] }, { name: '2022级', classes: ['一班', '二班', '三班', '四班', '五班', '三班', '四班', '五班'] }]
  return (
    <SafeAreaView edges={['bottom']}>
      <ScrollView >
        <View style={styles.title}>
          <Text style={styles.titleFont}>{data.checkTitle}</Text>
          {/* <Text style={styles.titleName}>张可欣</Text> */}
        </View>

        <View style={styles.items}>
          <DetailItem title='检查类型' detail={getDictName(dictList, data.checkType)} />
          {data.checkDate&&<DetailItem title='检查时间' detail={format(data.checkDate, 'yyyy-MM-dd HH:mm')} />}
          <DetailItem title='检查内容' detail={data.checkContent} />
          <DetailItem title='检查结果' detail={data.checkResult} />
          <DetailItem title='获取积分' detail={data.points + ''} />
        </View>

        <View style={styles.classContainer}>
          <Text style={styles.titleFont}>对应班级</Text>
          <SpliteLine style={{ paddingLeft: 15, paddingRight: 15 }}></SpliteLine>

          {
            data.gradeClass.map((item, index) => {

              return <View style={{ width: "100%" }} key={index}>

                <Text style={styles.classTitle}>{item.gradeName}（{item.classNames.length}个）</Text>
                <View style={styles.className}>
                  {item.classNames.map((classItem, classIndex) => {

                    return <View key={classIndex + index * 100} style={styles.classNameBg}>
                      <View>
                        <Text style={styles.classFont}>{classItem}</Text>
                      </View>
                    </View>

                  })}
                </View>
              </View>

            })
          }
        </View>



      </ScrollView>
    </SafeAreaView>
  )
}

export default ClassWorkDetail

const styles = StyleSheet.create({
  classFont: {
    //  flex:1
    color: '#252626'
  },
  classNameBg: {
    //  flex:1
    backgroundColor: '#e6f3ff',
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginHorizontal: 5,
    marginTop: 15,
    borderRadius: 5

  },
  className: {
    flexDirection: 'row',
    flexWrap: "wrap",
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginHorizontal: 15,
    // marginVertical:10,
    marginBottom: 5,
    // backgroundColor:'red'
  },
  classTitle: {
    paddingLeft: 10,
    paddingTop: 10,
    color: '#101010'
  },
  classContainer: {
    marginTop: 10,
    backgroundColor: 'white'
  },
  items: {
    backgroundColor: 'white',
    marginTop: 10,
    minHeight: 200,
    paddingTop: 10,
    paddingLeft: 10,
    paddingRight: 10
  },
  title: {
    backgroundColor: 'white'
  },
  titleFont: {
    color: '#000',
    paddingLeft: 15,
    paddingTop: 15,
    paddingBottom: 15,
    paddingRight: 15,
    fontSize: 16,
    fontWeight: 'bold'
  },
  titleName: {
    paddingLeft: 15,
    paddingBottom: 10,
    fontSize: 15,
    color: '#8a8a8a'
  }
})
