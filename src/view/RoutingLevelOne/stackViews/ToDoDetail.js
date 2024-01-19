// 代办事项-详情
import React, { useState } from 'react'
import { StyleSheet, Text, View, Button, ScrollView, TouchableOpacity, Modal, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DetailItem from '../../component/DetailItem';
import ApplyFlowDetail from '../../component/ApplyFlowDetail';

export const getSurname = (str) => {
  let surname = str.substring(0, 1)
  return surname
}





export default function ToDoDetail({ navigation }) {

  const [applyInfo, setApplyInfo] = useState({
    name: '张可欣',

  })
  const [nameTip, setNameTip] = useState('')

  const [detailList, setDetailList] = useState([
    { title: '事项编号', detail: '测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试' },
    { title: '提交时间', detail: '' },
    { title: '所在部门', detail: '' },
    { title: '请假类型', detail: '' },
    { title: '开始时间', detail: '' },
    { title: '结束时间', detail: '' },
    { title: '请假时长', detail: '' },
    { title: '请假事由', detail: '' }
  ])

  const [modalOkVisible, setModalOkVisible] = useState(false);
  const [modalCancelVisible, setModalCancelVisible] = useState(false);
  const MaskBox = () => {
    return (
      modalOkVisible || modalCancelVisible ? <View style={styles.mask}></View> : ''
    )
  }
  const [cancelOpinion, setCancelOpinion] = useState('');


  const closeModal = () => {
    setModalOkVisible(false)
    setModalCancelVisible(false)
  }
  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <ScrollView style={[styles.contentBox]}>
        < View style={styles.topBox}>
          <Text style={styles.surname}>{getSurname('张可欣')}</Text>
          <View style={styles.tipBox}>
            <Text style={styles.applyTitle} >张可欣发起的请假申请张可欣发起的请假申请张可欣发起的请假申请张可欣发起的请假申请</Text>
            <Text style={styles.progessState}>待审批</Text>
          </View>
        </View>
        <View style={styles.detailBox}>
          {
            detailList ? detailList.map((item, index) => {
              return (<DetailItem title={item.title} detail={item.detail} key={index}></DetailItem>)
            }) : ''
          }
          <View style={styles.detailItem}>
            <Text style={styles.detailTitle}>说明附件</Text>
            <Text style={styles.detailContent}></Text>
          </View>
        </View>

        <View style={styles.applyFlow}>
          <Text style={styles.applyFlowTitle}>审批流程</Text>

          <ApplyFlowDetail></ApplyFlowDetail>
          <ApplyFlowDetail></ApplyFlowDetail>
          <ApplyFlowDetail></ApplyFlowDetail>
          <ApplyFlowDetail isLast='false'></ApplyFlowDetail>

        </View>
      </ScrollView>
      <View style={styles.editBtnTouch}>
        <TouchableOpacity onPress={() => { setModalOkVisible(false); setModalCancelVisible(true) }}>
          <Text style={styles.editBtnFontNo}>拒绝</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => { setModalOkVisible(true); setModalCancelVisible(false) }}>
          <Text style={styles.editBtnFont}>同意</Text>
        </TouchableOpacity>
      </View>

      {/*拒绝  */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalCancelVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setModalOkVisible(!modalCancelVisible);
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.modalTitleBox}>
              <TouchableOpacity onPress={() => closeModal()} style={styles.modalCloseBox}>
                <Text style={styles.modalClose} >{'\ue70b'}</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>确认拒绝</Text>
            </View>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'yellow' }}>
              <TextInput
                multiline={true}
                onChangeText={text => setCancelOpinion(text)}
                value={cancelOpinion}
                // style={{ minHeight: 200 }}
                placeholder="请输入意见"
              />
            </View>

            {/* <Text style={styles.modalText}>Cancel!</Text> */}
          </View>
        </View>
      </Modal>
      {/* 同意 */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalOkVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setModalOkVisible(!modalOkVisible);
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>Hello World!</Text>
          </View>
        </View>
      </Modal>

      {/* 遮罩 */}
      <MaskBox></MaskBox>




    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contentBox: {
    paddingVertical: 10,
    marginBottom: 60
  },
  topBox: {
    minHeight: 80,
    paddingVertical: 12,
    paddingHorizontal: 23,
    backgroundColor: '#fff',
    display: 'flex',
    // flex:1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start'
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
  tipBox: {
    marginLeft: 10,
    flex: 1,
    justifyContent: 'space-between'
  },
  applyTitle: {
    flex: 1,
    color: '#000000',
    fontSize: 16,
  },
  progessState: {
    fontSize: 14,
    color: '#ff7e00',
    marginTop: 10
  },
  detailBox: {
    backgroundColor: '#fff',
    minHeight: 375,
    marginVertical: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  detailItem: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginVertical: 10,
  },
  detailTitle: {
    fontSize: 14,
    color: '#333333',
    marginRight: 24
  },
  detailContent: {
    flex: 1,
    fontSize: 14,
    color: '#000'
  },
  applyFlow: {
    minHeight: 200,
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 15,
    // marginBottom:80
  },
  applyFlowTitle: {
    fontSize: 14,
    color: '#000',
    marginBottom: 24
  },
  // 底部按钮
  editBtnTouch: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 49,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#aaaaaa'
  },
  editBtn: {

  },
  editBtnFontNo: {
    color: '#FF7E00',
    fontSize: 16
  },
  editBtnFont: {
    color: '#007EFF',
    fontSize: 16
  },
  // modal---------
  mask: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 1
  },
  centeredView: {
    position: 'absolute',
    bottom: 0,
    left: 2,
    right: 2,
    zIndex: 2,
    flex: 1,
  },
  modalView: {
    position: 'relative',
    minHeight: 200,
    flex: 1,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: '#eeeeee',
    borderRadius: 20,
    // padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 12
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5
  },
  modalTitleBox: {
    position: 'relative',
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 49,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc'
  },
  modalCloseBox: {
    position: 'absolute',
    left: 20,
    top: 15,
   
  },
  modalClose:{
    fontFamily: "iconfont",
    color: "#000",
    fontSize: 20
  },
  modalTitle: {
    fontSize: 16,
    color: '#000'
  },





})
