import { getDictName } from "./dict"


/**
   * 获取当前位置经纬度
   */
export function getColor(title, dictList){
    let degreeTip = ''
    let degreeColor = ''
    let degreeBgColor = ''
    let stateColor = '#FF7E00'
    degreeTip = getDictName(dictList['urgencyDegree'], title.urgencyDegree)
    if (title.urgencyDegree === '0') {
      degreeColor = ' rgba(255,32,32,1)'
      degreeBgColor = 'rgba(255,234,234,1)'
    } else if (title.degree === '1') {
      degreeColor = 'rgba(255,126,0,1)'
      degreeBgColor = 'rgba(255,244,224,1)'
    } else {
      degreeColor = '#48ADFD'
      degreeBgColor = '#E0E8FC'
    }
    if (title.instanceStatus === '0') {
        // 已退回
        stateColor = '#007FFF'
      } else if (title.instanceStatus === '1') {
        // 审批中
        stateColor = '#FF7E00'
      } else if (title.instanceStatus === '2') {
        // 已完成
        stateColor = '#08B023'
      } else if (title.instanceStatus === '3') {
        // 已取消
        stateColor = '#666666'
      } else if (title.instanceStatus === '4') {
        // 已拒绝
        stateColor = '#FF2525'
      } else {
        stateColor = '#FF7E00'
      }
      let obj = {degreeTip:'',degreeColor:'',degreeBgColor:'',stateColor:''}
      obj.degreeTip = degreeTip
      obj.degreeColor = degreeColor
      obj.degreeBgColor = degreeBgColor
      obj.stateColor = stateColor
      return obj;
};
