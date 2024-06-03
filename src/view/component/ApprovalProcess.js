import {
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import { Badge, Icon } from 'react-native-paper';
import { useState, useRef, useEffect } from 'react';
import { getDictValueList, getDictLabel } from "../../request/api/dict"
import { useNavigation } from '@react-navigation/native';

function AddButton(props) {
  const navigation = useNavigation();
  const toSelectPersonnel = () => {
    props.handleAddUser(props.nodeKey)
    navigation.navigate('SelectPersonnelCommon', {
      from: props.from,
    });
  }
  return (
    <TouchableOpacity activeOpacity={0.5} style={stylesAddButton.container} onPress={() => { toSelectPersonnel() }}>
      {/* <Icon source="plus" color="#0079F6" size={20} /> */}
      <Text style={{ fontFamily: "iconfont", color: "#0079F6", fontSize: 20, textAlign: 'center', justifyContent: 'center', alignItems: 'center' }} >{'\ue664'}</Text>
    </TouchableOpacity>
  );
}


function PeopleItem(props) {
  const { processDefRecord } = props

  /**
 * 判断是否展示删除
 */
  const deleteUserVisible = (nodeKey) => {
    const defRecord = processDefRecord.find(item => item.nodeKey === nodeKey);
    if (!defRecord) {
      return false; // 如果未找到对应的defRecord，直接返回false
    }
    return defRecord.needChange;
  }
  return (
    <View style={stylesPeopleItem.container}>
      <View style={stylesPeopleItem.icon}>
        {
          props.avatar ? (<Image source={{ uri: props.avatar }} style={{ width: 24, height: 24, borderRadius: 3 }} />) : (
            <Text style={stylesPeopleItem.iconContent}>{props.name.substring(0, 1)}</Text>
          )
        }
      </View>
      <Text
        style={stylesPeopleItem.name}
        numberOfLines={1}
        ellipsizeMode="tail">
        {props.name}
      </Text>
      {props.staffStatus == 'quit'?(<Text
        style={{color:'red'}}
        numberOfLines={1}
        ellipsizeMode="tail">
        （已离职）
      </Text>):null}
      {/* 关闭按钮 */}
      {deleteUserVisible(props.nodeKey) ? (<TouchableOpacity style={stylesPeopleItem.close} onPress={() => props.handleDeleteUser(props.nodeKey, props.id)}>
        {/* <Icon source="close" color="#666666" size={16} /> */}
        <Text style={{ fontFamily: "iconfont", color: "#666666", fontSize: 16, textAlign: 'center', justifyContent: 'center', alignItems: 'center',padding:5 }} >{'\ue678'}</Text>

      </TouchableOpacity>) : ''}

    </View>
  );
}

export default function ApprovalProcess(props) {
  const { processDefRecord } = props
  // 审批流程的数据
  // const [processDefRecord, setProcessDefRecord] = useState();

  const [dictData, setDictData] = useState(
    {
      flowMultiTypeDict: [],
    }
  );

  const getselectUsers = (nodeKey) => {
    const defRecord = processDefRecord.find(item => item.nodeKey == nodeKey)
    return defRecord.selectUsers
  }

  /**
   * 判断是否可以添加用户（是否展示加号）
   * @param nodeKey 流程节点的唯一标识
   */
  const addUserVisible = (nodeKey) => {
    const defRecord = processDefRecord.find(item => item.nodeKey === nodeKey);
    if (!defRecord) {
      return false; // 如果未找到对应的defRecord，直接返回false
    }

    if (defRecord.needChange) {
      // 可以自定义
      if (defRecord.multiApprovals) {
        // 需要多个审批用户
        return true;
      } else {
        // 不需要多个审批用户
        if (defRecord.selectUsers && defRecord.selectUsers.length === 0) {
          return true;
        } else {
          return false;
        }
      }
    } else {
      // 不可以自定义，返回的assigneeList则全部选择
      return false;
    }
  }



  const init = async () => {
    const dictValueList = await getDictValueList(['flowMultiType'])
    setDictData({
      ...dictData,
      flowMultiTypeDict: dictValueList['flowMultiType']
    })


  }


  useEffect(() => {
    init();
  }, []);


  return (
    <View style={stylesApprovalProcess.container}>
      <Text style={stylesApprovalProcess.processTitle}>审批流程</Text>
      <Text style={stylesApprovalProcess.processDesc}>
        已由管理员预设的不可更改删除
      </Text>
      <View style={stylesApprovalProcess.processContain}>
        {processDefRecord ? processDefRecord.map((item, index) => {
          return (
            <View style={stylesApprovalProcess.processItem} key={item.nodeKey}>
              {/* 顶部 */}
              <View style={stylesApprovalProcess.itemTop}>
                <Text style={stylesApprovalProcess.itemTopIcon}>
                  {'\ue72d'}
                </Text>
                <Text style={stylesApprovalProcess.itemTopName}>{item.name}</Text>
                {item.multiType && item.showMultiStatus ? (<Text style={stylesApprovalProcess.itemTopApprove}>{getDictLabel(
                  item.multiType,
                  dictData.flowMultiTypeDict,
                  "name"
                )}</Text>) : ''}

              </View>
              {/* 底部 */}
              <View style={[stylesApprovalProcess.itemButtom, { borderLeftWidth: (index == processDefRecord.length - 1 ? 0 : 1) }]}>
                {getselectUsers(item.nodeKey) ? getselectUsers(item.nodeKey).map(element => {
                  return (
                    <PeopleItem key={element.id} handleDeleteUser={props.handleDeleteUser} processDefRecord={processDefRecord} name={element.user.name} avatar={element.user.avatar} nodeKey={item.nodeKey} id={element.id} staffStatus={element.staffStatus} />
                  )
                }) : ''}
                {addUserVisible(item.nodeKey) ? (<AddButton from={props.from} nodeKey={item.nodeKey} handleAddUser={() => { props.handleAddUser(item.nodeKey) }} />) : ''}

              </View>
            </View>
          );
        }) : ''}
      </View>
    </View>
  );
}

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
    textAlign: 'center'
  },
});

const stylesPeopleItem = StyleSheet.create({
  container: {
    maxWidth: 200,
    backgroundColor: '#f0f0f0',
    height: 34,
    lineHeight: 34,
    marginTop: 6,
    marginLeft: 6,
    padding: 2,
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
const stylesApprovalProcess = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    paddingLeft: 20,
    paddingRight: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  processTitle: {
    color: '#101010',
    fontSize: 16,
  },
  processDesc: {
    color: '#999999',
    fontSize: 14,
  },
  processContain: {
    marginTop: 20,
  },
  processItem: {},
  itemTop: {
    height: 20,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemTopIcon: {
    width: 16,
    height: 16,
    backgroundColor: '#cccccc',
    borderRadius: 8,
    fontFamily: 'iconfont',
    lineHeight: 16,
    color: 'white',
    fontSize: 12,
    textAlign: 'center',
  },
  itemTopName: {
    color: '#101010',
    fontSize: 14,
    marginLeft: 10,
  },
  itemTopApprove: {
    fontSize: 12,

    borderWidth: 1,
    borderColor: '#0079f6',
    color: '#0079f6',
    marginLeft: 10,
    textAlign: 'center',
    borderRadius: 3,
    paddingLeft: 2,
    paddingRight: 2,
    height: 20,
    lineHeight: 20,
  },
  itemButtom: {
    paddingTop: 10,
    marginLeft: 8,
    minHeight: 60,
    borderLeftColor: '#EDEEF0',
    borderLeftWidth: 1,
    display: 'flex',
    flexDirection: 'row',
    paddingLeft: 12,
    flexWrap: 'wrap',
  },
});
