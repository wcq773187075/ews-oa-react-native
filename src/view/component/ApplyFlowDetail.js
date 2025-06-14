import { Text, StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native'
import React, { Component, useState, useEffect, } from 'react'
import { getDictValueList, getDictName } from '../../request/api/dict'
import { format } from 'date-fns'
import { Image } from 'react-native-animatable'

export const getSurname = (str) => {
  let surname = str.substring(0, 1)
  return surname
}


// 获取审批状态及颜色
const getApprovalStatus = (label, status, taskComment) => {
  let taskCommentType = null
  if (taskComment) {
    taskCommentType = taskComment.type
  }

  // 审批中和取消都不展示
  if (status == '10' || status == '0') {
    return null
  }
  let color
  // "委派"、"待办"替换成"待审批"
  if (['4', '5'].includes(status) && ['4', '5'].includes(taskCommentType)) {
    color = "#ffa145"
    label = "待审批"
  } else if (['4', '1'].includes(status) && ['1', '5'].includes(taskCommentType)) {
    // "委派"、"待办"通过，进行单独判断,显示"通过"
    if (status == 1) {
      color = "#40a30a";//绿色
      label = "通过"
    } else {
      color = "#ffa145"
      label = "待审批"
    }

  } else if (['1', '8', '12', '15'].includes(status)) {
    color = "#40a30a";//绿色
  } else if (status == '14') {
    color = "#ffa145";
  } else if (status == '0') {
    color = "#c4c4c4";//灰色
  } else {
    color = "red"
  }

  // switch (status) {
  //   case "1":
  //     color = "#40a30a";//绿色
  //     break;
  //   case "-1"://待审批-正在审批
  //     color = "#ffa145";//黄色
  //     break;
  //   case "8":
  //     color = "#40a30a";//绿色
  //     break;
  //   case "0"://待审批-未审批
  //     color = "#c4c4c4";//灰色
  //     break;
  //   default:
  //     color = "red";//红色
  //     break;
  // }
  return (
    <Text style={{ color: color }}>{label}</Text>
  );
}

const CommentRender = ({ status, subItem, dictList }) => {
  // 转办
  if (status == '5') {
    return <Text style={styles.signUser}>{subItem.preAssigneeName + '转办给' + subItem.assigneeName + '审批'}</Text>
  }
  // 特殊处理转办通过，状态为1，taskComment?.type=='5'
  if (subItem.status == '1' && subItem.taskComment.type == '5') {
    return <Text style={styles.signUser}>{subItem.assigneeName + '完成' + subItem.preAssigneeName + '的转办审批'}</Text>
  }
  // 委派，被委派人审核未完成
  if (subItem.status == '4' && subItem.taskComment.type == '4') {
    return <Text style={styles.signUser}>{subItem.preDelegateAssigneeName + '委派给' + subItem.assigneeName + '审批'}</Text>
  }
  // 委派，被委派人审核完成
  if (subItem.status == '4' && subItem.taskComment.type == '1') {
    return <Text style={styles.signUser}>{subItem.taskComment.operatorName + '完成委派审批，'}{subItem.preDelegateAssigneeName + '待审批'}</Text>
  }
  // 委派驳回3
  if (subItem.status == '3' && subItem.taskComment.type == '13') {
    return <Text style={styles.signUser}>{subItem.taskComment.operatorName + getDictName(dictList['flowTaskStatus'], subItem.status) + subItem.assigneeName + '的委派审批'}</Text>
  }
  // 转办驳回
  if (subItem.status == '3' && subItem.taskComment.type == '5') {
    return <Text style={styles.signUser}>{subItem.assigneeName + getDictName(dictList['flowTaskStatus'], subItem.status) + subItem.preAssigneeName + '的转办审批'}</Text>
  }
  return <Text style={styles.signUser}>{subItem.assigneeName}</Text>
}

// 审核意见渲染
const CommentBottomRender = ({ status, subItem }) => {

  // if(status == '转办'&&subItem.assignComment){

  //   return <Text style={styles.applyOpinion}>{subItem.assignComment}</Text>
  // }
  // if(status == '委派'&&subItem.delegateComment){

  //   return <Text style={styles.applyOpinion}>{subItem.delegateComment}</Text>
  // }

  // return (subItem.comment && <Text style={styles.applyOpinion}>
  //   {subItem.comment}
  // </Text>)

  if (status == '转办') {
    if (subItem.taskComment.type == '1') {
      if (subItem.comment) {
        return <Text style={styles.applyOpinion}>{subItem.comment}</Text>
      }
      else if (subItem.assignComment) {
        return <Text style={styles.applyOpinion}>{subItem.assignComment}</Text>
      }
    } else {
      if (subItem.assignComment) {
        return <Text style={styles.applyOpinion}>{subItem.assignComment}</Text>
      } else if (subItem.comment) {
        return <Text style={styles.applyOpinion}>{subItem.comment}</Text>
      }
    }
  }

  if (status == '委派') {
    if (subItem.taskComment.type == '1') {
      if (subItem.comment) {
        return <Text style={styles.applyOpinion}>{subItem.comment}</Text>
      }
      else if (subItem.delegateComment) {
        return <Text style={styles.applyOpinion}>{subItem.delegateComment}</Text>
      }
    } else {
      if (subItem.delegateComment) {
        return <Text style={styles.applyOpinion}>{subItem.delegateComment}</Text>
      } else if (subItem.comment) {
        return <Text style={styles.applyOpinion}>{subItem.comment}</Text>
      }
    }
  }


  return (subItem.comment && <Text style={styles.applyOpinion}>
    {subItem.comment}
  </Text>)
  // return <TouchableOpacity onPress={()=>{console.log(JSON.stringify(subItem));
  // }}><Text>测试</Text></TouchableOpacity>
}




export default class ApplyFlowDetail extends Component {
  constructor(props) {
    super(props);
    this.state = {
      dictList: [],
      changeModal: {
        show: false,
      }
    };
    // this.getDict()
  }

  static defaultProps = {
    // isLast: false,
    data: [],
    dictList: []
  };

  // 展示修改记录



  // // 获取字典
  // getDict = async () => {
  //   const dicts = await getDictValueList(["flowMultiType", "flowStatus"])
  //   this.state(()=>{
  //     dictList:dicts
  //   })
  //   console.log('字典：-----------',this.state.dictList)
  // }

  // 渲染委派和转办

  render() {
    // let lastColor = this.props.isLast ? '#ffffff' : '#99BBDE'
    let { data } = this.props
    return (
      <ScrollView>

        {
          data ? data.map((item, index) => {
            return <View style={styles.applyFlowItemBox} key={index}>
              <View style={styles.applyItemTitleBox}>
                {/* 动态修改背景色：到谁'#99BBDE' ，未到谁'#C4C4C4',*/}
                <View style={[styles.applyIconBox, { backgroundColor: '#99BBDE' }]}>
                  <Text style={{ fontFamily: "iconfont", color: "#fff", fontSize: 18, }} >{'\ue72d'}</Text>
                </View>
                <View style={styles.applyItemTitle}>
                  {/*转字典 flowMultiType */}
                  <Text style={styles.applyItemDept}>{item.name}
                    {item.multiType && !item.name.includes('抄送') ? <Text>{getDictName(this.props.dictList['flowMultiType'], item.multiType)}</Text> : null}
                  </Text>
                  {/* 注释掉，不再显示此处状态，会签流程中此处状态有问题 */}
                  {/* 审批中status == '0' 时，不展示 */}
                  {/* <Text style={styles.applyItemResult}> {item.status == '0' ? null : getDictName(this.props.dictList['flowTaskStatus'], item.status)}</Text> */}
                </View>
              </View>

              {
                item.approvalList ? item.approvalList.map((subItem, subIndex) => {
                  {/* 动态修改左边框颜色 到谁'#99BBDE' ，未到谁'#C4C4C4',或者'#fff'(最后一个时设置) */ }
                  let preDelegateHistory = [];
                  if (subItem.preDelegateHistory) {
                    preDelegateHistory = JSON.parse(subItem.preDelegateHistory)
                    console.log(preDelegateHistory, "xxxx")
                  }


                  return <View View key={subIndex} style={[styles.applyFlowItem, { borderLeftColor: index == data.length - 1 ? '#fff' : item.status == -1 ? '#C4C4C4' : '#99BBDE' }]}>
                    {
                      preDelegateHistory.map((history) => {
                        return history.taskStatus != -1 ? <View>

                          <View style={styles.applySignBox}>
                            <View style={styles.applySignTopBox}>
                              <View style={styles.applySurnameBox}>
                                <View style={styles.applySurname}>
                                  <Text style={{ color: 'white' }}>{getSurname(history.assigneeName)}</Text></View>
                                {/* 动态修改背景颜色：通过'#17B441'，待审'#C4C4C4', 拒绝'#FF0000',到谁审批'#FF7E00 '*/}
                                {
                                  (history.taskStatus == -1 || history.taskStatus == 4 || history.taskStatus == 5) &&
                                  <View style={[styles.alppyTipIcon, { backgroundColor: '#FF7E00' }]} ></View>
                                }
                                {
                                  (history.taskStatus == 0 || history.taskStatus == 6 || history.taskStatus == 7 || history.taskStatus == 9 || history.taskStatus == 10) &&
                                  <View style={[styles.alppyTipIcon, { backgroundColor: '#C4C4C4' }]} ></View>
                                }
                                {
                                  (history.taskStatus == 1 || history.taskStatus == 8) &&
                                  <View style={[styles.alppyTipIcon, { backgroundColor: '#17B441' }]} ></View>
                                }
                                {
                                  (history.taskStatus == 2 || history.taskStatus == 3) &&
                                  <View style={[styles.alppyTipIcon, { backgroundColor: '#FF0000' }]} ></View>
                                }
                              </View>
                              <Text style={styles.signUser}>{history.taskDelegatePreAssigneeName}委派给{history.assigneeName}</Text>
                            </View>
                            <View style={styles.applySignResultBox}>

                              <Text style={styles.applySignResult}>{getApprovalStatus(getDictName(this.props.dictList['flowTaskStatus'], history.taskStatus), history.taskStatus, null)}</Text>
                              {history.operatorTime && <Text style={styles.applySignTime}>{format(history.operatorTime, 'MM-dd HH:mm')}</Text>}
                            </View>
                          </View>
                          <View>
                            {history.delegateComment && <Text style={styles.applyOpinion}>{history.comment}</Text>}
                          </View>
                        </View>
                          : <View></View>

                      })
                    }


                    <View style={styles.applySignBox}>
                      <View style={styles.applySignTopBox}>
                        <View style={styles.applySurnameBox}>
                          {subItem.avatar ? (<Image source={{ uri: subItem.avatar }} style={{ width: 24, height: 24, borderRadius: 3 }} />) : (<View style={styles.applySurname}><Text style={{ color: 'white' }}>{getSurname(subItem.assigneeName)}</Text></View>)}

                          {/* 动态修改背景颜色：通过'#17B441'，待审'#C4C4C4', 拒绝'#FF0000',到谁审批'#FF7E00 '*/}
                          {
                            (subItem.status == -1 || subItem.status == 4 || subItem.status == 5) &&
                            <View style={[styles.alppyTipIcon, { backgroundColor: '#FF7E00' }]} ></View>
                          }
                          {
                            (subItem.status == 0 || subItem.status == 6 || subItem.status == 7 || subItem.status == 9 || subItem.status == 10) &&
                            <View style={[styles.alppyTipIcon, { backgroundColor: '#C4C4C4' }]} ></View>
                          }
                          {
                            (subItem.status == 1 || subItem.status == 8) &&
                            <View style={[styles.alppyTipIcon, { backgroundColor: '#17B441' }]} ></View>
                          }
                          {
                            (subItem.status == 2 || subItem.status == 3) &&
                            <View style={[styles.alppyTipIcon, { backgroundColor: '#FF0000' }]} ></View>
                          }

                        </View>
                        {/* <CommentRender subItem={subItem} status={getDictName(this.props.dictList['flowTaskStatus'], subItem.status)} dictList={this.props.dictList}></CommentRender> */}
                        <CommentRender subItem={subItem} status={subItem.status} dictList={this.props.dictList}></CommentRender>


                        {subItem.staffStatus == 'quit' ? (<Text style={{ color: 'red' }}>(已离职)</Text>) : null}
                      </View>

                      <View style={styles.applySignResultBox}>

                        <Text style={styles.applySignResult}>{getApprovalStatus(getDictName(this.props.dictList['flowTaskStatus'], subItem.status), subItem.status, subItem.taskComment)}</Text>
                        {subItem.approvalTime && <Text style={styles.applySignTime}>{format(subItem.approvalTime, 'MM-dd HH:mm')}</Text>}
                      </View>
                    </View>

                    <CommentBottomRender subItem={subItem} status={getDictName(this.props.dictList['flowTaskStatus'], subItem.status)}></CommentBottomRender>

                    {
                      subItem.changeFlag &&
                      <TouchableOpacity onPress={() => { }}>
                        <Text style={[styles.applyOpinion, { color: '#1890ff' }]}>
                          {subItem.changeFormRecord}
                        </Text>
                      </TouchableOpacity>
                    }
                  </View>

                }) : ''
              }



            </View>
          }) : ''
        }

      </ScrollView >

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
    marginVertical: 3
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
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',

  },
  applyItemResult: {
    marginLeft: 17,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000'
  },
  applyFlowItem: {
    // marginTop: 3,
    minHeight: 65,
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
    position: 'relative',
    borderRadius: 3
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
    width: 10,
    height: 10,
    borderRadius: 10,
    borderColor: 'white',
    borderWidth: 1,
    position: 'absolute',
    bottom: -2,
    right: -2
  },
  signUser: {
    fontSize: 14,
    color: '#000',
    marginLeft: 7,
    width: 160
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
    backgroundColor: '#f2f2f2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginLeft: 30,
    marginVertical: 10,
    color: '#666'
  }


})
