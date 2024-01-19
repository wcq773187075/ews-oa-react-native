import { Text, StyleSheet, View } from 'react-native'
import React, { Component } from 'react'

export const getSurname = (str) => {
  let surname = str.substring(0, 1)
  return surname
}
export default class ApplyFlowDetail extends Component {
  static defaultProps = {
    isLast:false,
  };
  
  render() {
    let lastColor = this.props.isLast?'#ffffff':'#99BBDE'
    return (
      <View style={styles.applyFlowItemBox}>
            <View style={styles.applyItemTitleBox}>
              {/* 动态修改背景色：到谁'#99BBDE' ，未到谁'#C4C4C4',*/}
              <View style={[styles.applyIconBox, { backgroundColor: '#99BBDE' }]}>
                <Text style={{ fontFamily: "iconfont", color: "#fff", fontSize: 18, }} >{'\ue72d'}</Text>
              </View>
              <View style={styles.applyItemTitle}>
                <Text style={styles.applyItemDept}>直接上级 </Text>
                <Text style={styles.applyItemResult}>已同意</Text>
              </View>
            </View>
            {/* 动态修改左边框颜色 到谁'#99BBDE' ，未到谁'#C4C4C4',或者'#fff'(最后一个时设置) */}
            <View style={[styles.applyFlowItem, { borderLeftColor: lastColor }]}>
              <View style={styles.applySignBox}>
                <View style={styles.applySignTopBox}>
                  <View style={styles.applySurnameBox}>
                    <Text style={styles.applySurname}>{getSurname('张可欣')}</Text>
                    {/* 动态修改背景颜色：通过'#17B441'，待审'#C4C4C4', 拒绝'#FF0000',到谁审批'#FF7E00 '*/}
                    <View style={[styles.alppyTipIcon, { backgroundColor: '#17B441' }]} ></View>
                  </View>
                  <Text style={styles.signUser}>张可欣</Text>
                </View>

                <View style={styles.applySignResultBox}>
                  <Text style={styles.applySignResult}>同意</Text>
                  <Text style={styles.applySignTime}>12/24 14:02</Text>
                </View>
              </View>
              <Text style={styles.applyOpinion}>
                意见：已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅已阅
              </Text>
            </View>
          </View>
    )
  }
}

const styles = StyleSheet.create({
  applyFlowItemBox: {
    paddingHorizontal: 14
  },
  applyItemTitleBox: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  applyIconBox: {
    width: 24,
    height: 24,
    borderRadius: 30,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  applyItemTitle: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginLeft: 14,

  },
  applyItemDept: {
    fontSize: 14,
    color: '#000'
  },
  applyItemResult: {
    marginLeft: 17,
    fontSize: 14,
    color: '#000'
  },
  applyFlowItem: {
    marginTop: 3,
    minHeight: 100,
    borderLeftWidth: 1,

    marginLeft: 11,
  },
  applySignBox: {
    marginLeft: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 15,
  },
  applySignTopBox: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  applySurnameBox: {
    width: 24,
    height: 24,
    position: 'relative'
  },
  applySurname: {
    width: 24,
    height: 24,
    lineHeight: 24,
    backgroundColor: '#007BF6',
    color: "#fff",
    borderRadius: 4,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  alppyTipIcon: {
    width: 8,
    height: 8,
    borderRadius: 8,
    position: 'absolute',
    bottom: -2,
    right: -2
  },
  signUser: {
    fontSize: 14,
    color: '#000',
    marginLeft: 7
  },
  applySignResultBox: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  applySignResult: {
    fontSize: 14,
    color: '#666'
  },
  applySignTime: {
    fontSize: 14,
    color: '#666',
    marginLeft: 12
  },
  applyOpinion: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    backgroundColor: '#FAFAFA',
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginLeft: 30,
    marginVertical: 10
  }


})
