import { Alert, ScrollView, StyleSheet, Text, View, TouchableOpacity, Keyboard, Dimensions, Modal } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import SpliteLine from '../../../component/SpliteLine'
import Surname from '../../../component/Surname'
import Api from '../../../../request/api/Api';
import { apiPost, apiGet } from '../../../../request/http';
import { dictWithLabel, getDictName, getDictValueList } from '../../../../request/api/dict';
import UploadFileView from '../../../component/UploadFileView';
import { SafeAreaView } from 'react-native-safe-area-context'
import Toast from 'react-native-toast-hybrid';
import MyReportHtml from '../../../component/MyReportHtml';
import { format } from 'date-fns';


const windowWidth = Dimensions.get('window').width;

export default function ReportDetail({ route, navigation }) {
  const [dictList, setDictList] = useState([])
  // 获取字典
  const getDict = async () => {
    const dicts = await getDictValueList(["reportWay", "reportTemplate"])
    setDictList(dicts);
  }

  useEffect(() => {
    getDict()
    getDetail()
  }, [])

  const getHtmlContent = (paramText) => {
    return `<!DOCTYPE html><html><head>
          <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
          <meta charset="UTF-8">
          <style>
            *{
            font-size:14px;
            overflow-y:auto;
            margin:0;
            padding:0;
          
          }          
          </style>
          </head><body>`+
      paramText +
      `</body></html>`
  }

  const createLinks = (text) => {
    // 正则表达式匹配不含中文字符的URL
    const regex = /((?![\u4e00-\u9fa5])https?:\/\/[^\s]+)/g; // 注意排除中文字符
    let match;
    let modifiedText = text;

    // 匹配所有的URL并替换为带有<a>标签的HTML片段
    while ((match = regex.exec(text)) !== null) {
      const url = match[0];
      const linkHtml = `<a href="${url}" target="_blank" class="clickable-link">${url}</a>`;
      // 替换原始文本中的URL为HTML链接
      modifiedText = modifiedText.replace(url, linkHtml);
    }
    return modifiedText;
  }


  const [workSummary, setWorkSummary] = useState('')
  const [workPlan, setWorkPlan] = useState('')
  const [otherItem, setOtherItem] = useState('')

  const markMatchedIdsAsChecked = (arrayA, arrayB) => {
    // 创建一个Set来存储数组B中所有对象的id  
    const idsSet = new Set(arrayB.map(obj => obj.id));

    // 遍历数组A，检查每个对象的id是否在idsSet中  
    arrayA.forEach(objA => {
      if (idsSet.has(objA.id)) {
        // 如果id匹配，给对象添加isChecked属性并设置为true  
        objA.isChecked = true;
      } else {
        objA.isChecked = false;
      }
    });

    // 返回修改后的数组A（实际上，arrayA已经被原地修改了）  
    return arrayA;
  }
  // 获取详情
  const getDetail = () => {
    apiGet(Api.report.reportDetail + route.params.id).then(res => {
      if (res.data.success) {
        
        let data = res.data.data
        let receiverList = [...data.receiverList]
        let checkIds = []
        if(data.checkIds){
          checkIds = [...JSON.parse(data.checkIds)]
        }
       

        let checkDatas = []

        console.log('receiverList--------:',receiverList)
        console.log('checkIds--------:',checkIds)
        if (receiverList && receiverList.length > 0) {
          if(checkIds){
            checkDatas =  markMatchedIdsAsChecked(receiverList,checkIds)
          }
        }

        setData({ ...res.data.data,receiverList:checkDatas })

        // 使用函数处理文本
        let workSummaryText = res.data.data.workSummary
        let transLinkText = createLinks(workSummaryText)
        let breakText = transLinkText.replace(/\n/g, '<br>')
        setWorkSummary(breakText)

        let workPlanText = res.data.data.workPlan
        if (workPlanText) {
          let transLinkText = createLinks(workPlanText)
          let breakText = transLinkText.replace(/\n/g, '<br>')
          setWorkPlan(breakText)
        }

        let otherItemText = res.data.data.otherItem
        if (otherItemText) {
          let transLinkText = createLinks(otherItemText)
          let breakText = transLinkText.replace(/\n/g, '<br>')
          setOtherItem(breakText)
        }

      } else {
        Alert.alert('提示', res.data.msg, [
          {
            text: '确定',
            onPress: () => {
              navigation.navigate("ReportNoticeList")
            },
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
  const [isModalVisible, setIsModalVisible] = useState(false)
  const toggleModal = () => {
    setIsModalVisible(!isModalVisible)
  }
  const deleteReport = async () => {
    apiPost(Api.report.reportDelete, [route.params.id]).then(res => {
      if (res.data.success) {
        Toast.info('操作成功')
        // navigation.navigate('Home')
        navigation.navigate('ReportWorkTabs', { screen: 'ReportList' });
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
  const editReport = () => {
    navigation.navigate('ReportWrite', { reportTemplate: data.reportTemplate, from: 'ReportDetail', reportData: JSON.stringify(data) })
  }
  // 删除和修改end
  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      {data.reporterName && <ScrollView style={{ flex: 1 }}>
        <Text style={styles.dateBox}>
          {data.created}
        </Text>
        <SpliteLine color='#eee'></SpliteLine>
        <View style={styles.contentBox}>
          <View style={styles.topBox}>
            <View style={styles.reportUserBox}>
              {/* {data.reporterName && <Surname name={data.reporterName} type={'last'}></Surname>} */}
              {data.reporterName && <Surname name={data.reporterName} type='last' width={30} height={30} avatarUrl={data.reporterAvator}></Surname>}
              {/*data.reportWay === '0' ? '个人' : '部门'*/}
              <Text style={styles.nameDesc}>{data.reporterName}{data.reportDate?format(data.reportDate,'MM月dd日'):''}的{data.reportWay === '0' ? '' : '部门'}{data.reportTemplate === '0' ? '日报' : data.reportTemplate === '1' ? '周报' : '月报'}</Text>
            </View>
            <Text>{data.time}</Text>
          </View>
          <View style={styles.descItemBox}>
            <Text style={styles.title}>{data.reportTemplate === '0' ? '今日' : data.reportTemplate === '1' ? '本周' : '本月'}工作总结：</Text>
            {/* <Text style={styles.detail}>
                            {data.workSummary}
                        </Text> */}
            <MyReportHtml data={workSummary} height={0}></MyReportHtml>
          </View>
          <View style={styles.descItemBox}>
            <Text style={styles.title}>{data.reportTemplate === '0' ? '明日' : data.reportTemplate === '1' ? '下周' : '下月'}工作计划：</Text>
            {/* <Text style={styles.detail}>
              {data.workPlan}
            </Text> */}
            {workPlan&&<MyReportHtml data={workPlan} height={0}></MyReportHtml>}
          </View>
          <View style={styles.descItemBox}>
            <Text style={styles.title}>其它事项：</Text>
            {/* <Text style={styles.detail}>
              {data.otherItem}
            </Text> */}
            {otherItem&&<MyReportHtml data={otherItem} height={0}></MyReportHtml>}
          </View>

          <View style={styles.descItemBox}>
            <Text style={[styles.title, { marginBottom: 0 }]}>说明附件：</Text>
            {data.attachments && <UploadFileView type='detail' data={data.attachments} detailTitle=''></UploadFileView>}
          </View>
        </View>

        {/* 汇报给 */}
        <View style={[styles.background]}>
          <View style={[styles.label]}><Text style={styles.lableFont}>汇报给</Text></View>
          <View style={styles.userList}>
            {data.receiverList && data.receiverList.map((item, index) => {
              return <View style={stylesPeopleItem.container} key={index}>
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
                <Text style={{ fontFamily: 'iconfont',color:'#999',fontSize:18}}>{item.isChecked?'\ue6ce':""}</Text>
              </View>
            })
            }
          </View>

        </View>
      </ScrollView>
      }

      {route.params.type == 'send' && <View style={styles.controlBoxx}>

        <TouchableOpacity style={{ backgroundColor: 'white', width: 140, height: 40, borderColor: '#BBBBBB', borderWidth: 1, borderRadius: 4, marginLeft: 20, justifyContent: 'center' }}
          onPress={() => { toggleModal(); }}>
          <Text style={{ color: '#999999', fontSize: 16, textAlign: 'center' }}>删除</Text></TouchableOpacity>
        <TouchableOpacity style={{ backgroundColor: '#007EFF', width: 140, height: 40, borderRadius: 4, marginRight: 20, justifyContent: 'center' }} onPress={() => { editReport() }}>
          <Text style={{ color: 'white', fontSize: 16, textAlign: 'center' }}>修改</Text></TouchableOpacity>
      </View>}
      <Modal
        visible={isModalVisible}
        onRequestClose={toggleModal}
        transparent={true}>
        <View style={stylesModal.modalContainer}>
          <View style={stylesModal.modalContent}>
            <View style={stylesModal.modalContentTop}>
              <Text style={{ fontSize: 16, lineHeight: 21, color: '#101010' }}>
                删除提交结果

              </Text>
            </View>
            <View style={stylesModal.modalContentMiddle}>

              <Text style={{ fontSize: 14, lineHeight: 21, width: 200, color: '#101010' }}>删除后，此提交结果不再计入统计，也无法再次访问。</Text>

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
                onPress={() => { deleteReport() }}>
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
