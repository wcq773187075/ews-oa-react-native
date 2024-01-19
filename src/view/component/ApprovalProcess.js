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
import {Badge, Icon} from 'react-native-paper';
import {useState, useRef} from 'react';

function AddButton() {
  return (
    <TouchableOpacity activeOpacity={0.5} style={stylesAddButton.container}>
      <Icon source="plus" color="#0079F6" size={20} />
    </TouchableOpacity>
  );
}

function PeopleItem(props) {


  const {processDefRecord} = props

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
        <Text style={stylesPeopleItem.iconContent}>{'\ue70b'}</Text>
      </View>
      <Text
        style={stylesPeopleItem.name}
        numberOfLines={1}
        ellipsizeMode="tail">
        {props.name}
      </Text>
      {/* 关闭按钮 */}
      {deleteUserVisible(props.nodeKey)?(<TouchableOpacity style={stylesPeopleItem.close}>
        <Icon source="close" color="#666666" size={16} />
      </TouchableOpacity>):''}
      
    </View>
  );
}

export default function ApprovalProcess(props) {
  const {processDefRecord} = props
  console.log('传过来的数据',processDefRecord);
  const [processData, setProcessData] = useState([{}, {}, {}]);

  const getselectUsers = (nodeKey) => {
    console.log('nodeKey',nodeKey);
    const defRecord = processDefRecord.find(item => item.nodeKey == nodeKey)
    console.log('defRecord',defRecord);
    return defRecord.selectUsers
}



  return (
    <View style={stylesApprovalProcess.container}>
      <Text style={stylesApprovalProcess.processTitle}>审批流程</Text>
      <Text style={stylesApprovalProcess.processDesc}>
        已由管理员预设的不可更改删除
      </Text>
      <View style={stylesApprovalProcess.processContain}>
        {processDefRecord.map(item => {
          return (
            <View style={stylesApprovalProcess.processItem} key={item.level}>
              {/* 顶部 */}
              <View style={stylesApprovalProcess.itemTop}>
                <Text style={stylesApprovalProcess.itemTopIcon}>
                  {'\ue70b'}
                </Text>
                <Text style={stylesApprovalProcess.itemTopName}>{item.name}</Text>
                {item.multiType?(<Text style={stylesApprovalProcess.itemTopApprove}>{item.multiType}</Text>):''}
                
              </View>
              {/* 底部 */}
              <View style={stylesApprovalProcess.itemButtom}>
                {getselectUsers(item.nodeKey)? getselectUsers(item.nodeKey).map(element=>{
                  return (
                    <PeopleItem processDefRecord={processDefRecord} name={element.user.name}  nodeKey={item.nodeKey} id={element.id}/>
                  )
                }):''}
                {/* <PeopleItem />
                <PeopleItem />
                <PeopleItem />
                <PeopleItem />
                <PeopleItem />
                <PeopleItem />
                <PeopleItem />
                <PeopleItem />
                <PeopleItem /> */}
                {/* <AddButton /> */}
              </View>
            </View>
          );
        })}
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
  },
});

const stylesPeopleItem = StyleSheet.create({
  container: {
    maxWidth:200,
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
    overflow:'hidden'
  },
  icon: {
    marginLeft:4,
    height: 24,
    lineHeight: 24,
    width: 24,
    backgroundColor: '#0079f6',
    borderRadius: 3,
    flexShrink:0,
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
    maxWidth:120,
  },
  close: {
    height: 30,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink:0,

  },
});
const stylesApprovalProcess = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    paddingLeft: 20,
    paddingRight: 20,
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
    paddingTop:10,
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
