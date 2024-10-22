import { Alert, ScrollView, StyleSheet, Text, View,TouchableOpacity, Keyboard, Dimensions,Modal } from 'react-native'
import React, { useEffect, useState } from 'react'
import SpliteLine from '../../../component/SpliteLine'
import Surname from '../../../component/Surname'
import Api from '../../../../request/api/Api';
import { apiPost, apiGet } from '../../../../request/http';
import { dictWithLabel, getDictName, getDictValueList } from '../../../../request/api/dict';
import UploadFileView from '../../../component/UploadFileView';
import { SafeAreaView } from 'react-native-safe-area-context'
import Toast from 'react-native-toast-hybrid';

const windowWidth = Dimensions.get('window').width;

export default function ReportDetail({ route,navigation }) {
  const [dictList,setDictList] = useState([])
  // 获取字典
  const getDict = async () => {
    const dicts = await getDictValueList(["reportWay", "reportTemplate"])
    setDictList(dicts);
  }

  useEffect(() => {
    getDict()
    getDetail()
  }, [])

  // 获取详情
  const getDetail = () => {
    apiGet(Api.report.reportDetail + route.params.id).then(res => {
      if (res.data.success) {
        console.log('获取详情:', res.data.data)
        setData({ ...res.data.data })
      } else {
        Alert.alert('提示', '信息获取异常', [
          {
            text: '确定',
            onPress: () => { },
            style: 'default',
          },
        ]);
      }
    })
  }


  const [data, setData] = useState({
    // date: '2024/01/12',
    // time: '09:00',
    // report: {
    //   name: '张可欣',
    //   personType: '个人',
    //   dateType: '日报',
    //   nowDay: '1班、2班都在上课。',
    //   nextDay: '按计划进行上课，全天体育课。',
    //   files: []
    // }
  })

  // 删除和修改start
  const [isModalVisible,setIsModalVisible] = useState(false)
  const toggleModal = ()=>{
    setIsModalVisible(!isModalVisible)
  }
  const deleteReport = async()=>{
    apiPost(Api.report.reportDelete ,[route.params.id]).then(res => {
      if (res.data.success) {
        Toast.info('操作成功')
        navigation.navigate('Home')
      } else {
        Alert.alert('提示', res.data.msg, [
          {
            text: '确定',
            onPress: () => { },
            style: 'default',
          },
        ]);
      }
    })
  }
  const editReport = ()=>{
    navigation.navigate('ReportWrite', { reportTemplate: data.reportTemplate, from: 'ReportDetail' ,reportData:JSON.stringify(data)})
  }
  // 删除和修改end
  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
    <ScrollView style={{ flex: 1 }}>
      <Text style={styles.dateBox}>
        {data.created}
      </Text>
      <SpliteLine color='#eee'></SpliteLine>
      <View style={styles.contentBox}>
        <View style={styles.topBox}>
          <View style={styles.reportUserBox}>
            {/* {data.reporterName && <Surname name={data.reporterName} type={'last'}></Surname>} */}
            {data.reporterName &&  <Surname name={data.reporterName} type='last' width={30} height={30} avatarUrl={data.reporterAvator}></Surname>}
            {/*data.reportWay === '0' ? '个人' : '部门'*/}
            <Text style={styles.nameDesc}>{data.reporterName}的{data.reportWay === '0' ? '' : '部门'}{data.reportTemplate === '0' ? '日报' : data.reportTemplate === '1' ? '周报' : '月报'}</Text>
          </View>
          <Text>{data.time}</Text>
        </View>
        <View style={styles.descItemBox}>
          <Text style={styles.title}>{data.reportTemplate === '0' ? '今日' : data.reportTemplate === '1' ? '本周' : '本月'}工作总结：</Text>
          <Text style={styles.detail}>
            {data.workSummary}
          </Text>
        </View>
        <View style={styles.descItemBox}>
          <Text style={styles.title}>{data.reportTemplate === '0' ? '明日' : data.reportTemplate === '1' ? '下周' : '下月'}工作计划：</Text>
          <Text style={styles.detail}>
            {data.workPlan}
          </Text>
        </View>
        <View style={styles.descItemBox}>
          <Text style={styles.title}>其它事项：</Text>
          <Text style={styles.detail}>
            {data.otherItem}
          </Text>
        </View>

        <View style={styles.descItemBox}>
          <Text style={[styles.title,{marginBottom:0}]}>说明附件：</Text>
          {data.attachments && <UploadFileView type='detail' data={data.attachments} detailTitle=''></UploadFileView>}
        </View>
      </View>

      {/* 汇报给 */}
      <View style={[styles.background]}>
        <View style={[styles.label]}><Text style={styles.lableFont}>汇报给</Text></View>
        <View style={styles.userList}>
          {data.receiverList && data.receiverList.map((item) => {
            return <View style={stylesPeopleItem.container}>
              {/* <View style={stylesPeopleItem.icon}>
                <Text style={stylesPeopleItem.iconContent}>U</Text>
              </View> */}
               <Surname name={item.name} type='last' width={25} height={25} avatarUrl={item.avatar}></Surname>
              <Text
                style={stylesPeopleItem.name}
                numberOfLines={1}
                ellipsizeMode="tail">
                {item.name}
              </Text>
            </View>
          })
          }
        </View>

      </View>


    </ScrollView>
    
    <View style={styles.controlBoxx}>

    <TouchableOpacity style={{ backgroundColor: 'white', width: 140, height: 40, borderColor: '#BBBBBB', borderWidth: 1, borderRadius: 4, marginLeft: 20, justifyContent: 'center' }}
      onPress={() => { toggleModal(); }}>
      <Text style={{ color: '#999999', fontSize: 16, textAlign: 'center' }}>删除</Text></TouchableOpacity>
    <TouchableOpacity style={{ backgroundColor: '#007EFF', width: 140, height: 40, borderRadius: 4, marginRight: 20, justifyContent: 'center' }} onPress={() => { editReport() }}>
      <Text style={{ color: 'white', fontSize: 16, textAlign: 'center' }}>修改</Text></TouchableOpacity>
  </View>
  <Modal
        visible={isModalVisible}
        onRequestClose={toggleModal}
        transparent={true}>
        <View style={stylesModal.modalContainer}>
          <View style={stylesModal.modalContent}>
            <View style={stylesModal.modalContentTop}>
            <Text style={{ fontSize: 16,  lineHeight: 21,color:'#101010' }}>
              删除提交结果

              </Text>
            </View>
            <View style={stylesModal.modalContentMiddle}>
          
              <Text style={{ fontSize: 14,  lineHeight: 21,width:200,color:'#101010' }}>删除后，此提交结果不再计入统计，也无法再次访问。</Text>

            </View>
            <View style={stylesModal.modalContentButtom}>
              <TouchableOpacity
                style={[
                  stylesModal.closeButton,
                  {
                    borderRightWidth: 1,
                    borderColor: '#ECECEC',
                  },
                ]}
                onPress={toggleModal}>
                <Text style={{ color: '#1882f1', fontSize: 15 }}>
                  取消
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[stylesModal.closeButton]}
                onPress={()=>{deleteReport()}}>
                <Text style={{ color: '#1882f1', fontSize: 15 }}>
                  删除
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>

  )
}

const styles = StyleSheet.create({
  dateBox: {
    backgroundColor: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    paddingVertical: 15,
    paddingHorizontal: 15
  },
  contentBox: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginBottom: 10
  },
  topBox: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  reportUserBox: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  nameDesc: {
    marginLeft: 10,
    fontSize: 14,
    color: '#000'
  },
  descItemBox: {
    marginTop: 20
  },
  title: {
    color: '#666',
    marginBottom: 10
  },
  detail: {
    color: '#000'
  },
  background: {
    backgroundColor: 'white',
    paddingHorizontal: 15,
    paddingVertical: 15,
  },

  lableFont: {
    color: '#000000',
    fontSize: 15
  },
  userList: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    paddingBottom: 5,
    marginTop: 10
  },
  controlBoxx: {
    backgroundColor: '#fff',
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center'
  },
})
const stylesPeopleItem = StyleSheet.create({
  container: {
    maxWidth: 200,
    backgroundColor: '#f0f0f0',
    height: 34,
    lineHeight: 34,
    marginTop: 6,
    marginLeft: 6,
    paddingHorizontal: 5,
    paddingVertical: 2,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  },
  icon: {
    marginLeft: 4,
    height: 24,
    lineHeight: 24,
    width: 24,
    backgroundColor: '#0079f6',
    borderRadius: 3,
    flexShrink: 0,
  },
  iconContent: {
    fontFamily: 'iconfont',
    height: 24,
    lineHeight: 24,
    color: 'white',
    width: 24,
    textAlign: 'center',
  },
  name: {
    marginLeft: 10,
    marginRight: 10,
    color: '#101010',
    height: 30,
    lineHeight: 30,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 120,
  },
  close: {
    height: 30,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,

  },
});
const stylesModal = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
  },
  modalContent: {
    height: 200,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalContentTop: {

    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContentMiddle: {
    alignItems: 'center',
    flex: 1
  },
  modalContentButtom: {
    height: 60,
    width: windowWidth * 0.8,
    borderTopColor: '#ECECEC',
    borderTopWidth: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  closeButton: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    height: 60,
  },
});
