// 代办事项-列表-已处理
import React, {useContext, useEffect, useState, useRef} from 'react';
import {
  View,
  SafeAreaView,
  FlatList,
  StyleSheet,
  Text,
  StatusBar,
  Alert,
  TextInput,
  Dimensions,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import {
  dictWithLabel,
  getDictName,
  getDictValueList,
} from '../../../../../request/api/dict';
import {apiGet, apiPost} from '../../../../../request/http';
import {useFocusEffect, useNavigation} from '@react-navigation/native';

import MyListView from './MyListViewPaymentInformation';
import {PaymentInformatiCononentPageContext} from '../PaymentInformatiComponentPage';
import {useRoute} from '@react-navigation/native';

const PaymentInformationList = ({navigation}) => {
  const Item = ({title}) => {
    return (
      <View style={styles.item}>
        <View style={styles.titleBox}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
            {title.accountName}
          </Text>
          {title.selected ? (
            <View style={styles.radioOnActive}>
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 20,
                  paddingRight: 2,
                  paddingLeft: 2,
                  color: 'white',
                }}>
                {'\ue6cc'}
              </Text>
            </View>
          ) : (
            <View style={styles.radioNoActive}></View>
          )}
        </View>
        <View style={styles.view}>
          <Text numberOfLines={1} style={{color: '#888'}} ellipsizeMode="tail">
            所属银行：{title.accountForm}
          </Text>

          <View style={styles.content}>
            <Text style={{color: '#888'}}>卡号：{title.account}</Text>
           
          </View>
          <View style={styles.content}>
            <Text style={{color: '#888'}}>账号类型：{title.accountType=='person'?'个人':'对公账户'}</Text>
            <Text style={{color: 'skyblue', fontSize: 14}}>所有者：{title.creator}</Text>
          </View>
          
        </View>
      </View>
    );
  };

  const [dictList, setDictList] = useState([]);

  const paramObj ={
   query:[ {
      "type": "aggregation",
      "relation": "OR",
      "filterList": [
        {
          "fieldName": "accountName",
          "operator": "LIKE",
          "value": ""
        },
        {
          "fieldName": "account",
          "operator": "LIKE",
          "value": ""
        }
      ]
    }
  ],
  page:1,
  size:999
  }

  const [param, setParam] = useState(paramObj);
  const paramsRef = useRef(paramObj);

  const {inputStr} = useContext(PaymentInformatiCononentPageContext);
  useEffect(() => {
    let params = {
      query:[ { "type": "aggregation",
      "relation": "OR",
      "filterList": [
        {
          "fieldName": "accountName",
          "operator": "LIKE",
          "value": inputStr
        },
        {
          "fieldName": "account",
          "operator": "LIKE",
          "value": inputStr
        }
      ]
    }
  ],
  page:1,
  size:999
};
    setParam(params);
    paramsRef.current = params;
  }, [inputStr]);

  const getDict = async () => {
    const dicts = await getDictValueList(['accountType']);
    const filterType = await apiGet('flow/group/findAllCategory');
    if (filterType.data.success) {
      dicts.flowType = filterType.data.data.map(item => {
        return {
          name: item.title,
          value: item.groupCode,
          id: item.id,
        };
      });
    }
    setDictList(dicts);
  };

  useEffect(() => {
    getDict();
  }, []);

  const reloadData = () => {
    setParam({
      ...paramsRef.current,
    });
  };

  useFocusEffect(
    React.useCallback(() => {
      reloadData();
    }, []),
  );

  // 选中
  const handleTouchItem = item => {
    myComponentRef.current.handleSelectItem(item);
  };

  const renderItem = ({item}) => (
    <TouchableOpacity
      onPress={() => {
        console.log(JSON.stringify(item));
        handleTouchItem(item);
      }}>
      <Item title={item} />
    </TouchableOpacity>
  );

  // 调用子组件方法
  const myComponentRef = useRef(null);
  const route = useRoute();
  const toSubmit = () => {
    console.log(route);
    myComponentRef.current.toSubmit(
      route.params.fieldsName,
      route.params.backPath,
    );
    // myComponentRef.current.toSubmit(route.params.route.params.fieldsName);
  };

  function BottomButton(props) {
    return (
      <SafeAreaView edges={['bottom']} style={styleSubmitButton.container}>
        <TouchableOpacity
          style={styleSubmitButton.button}
          onPress={() => {
            props.toSubmit();
          }}>
          <Text style={styleSubmitButton.buttonText}>确定</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <View style={{flex:1}}>
      <MyListView
        ref={myComponentRef}
        requsetUrl={'oa/finance/receive_account/findAll'}
        renderItem={renderItem}
        style={styles.flatListBox}
        separatorStyle={styles.separator}
        param={param}
        apiType={'post'}
        setParam={setParam}></MyListView>
      <BottomButton
        toSubmit={() => {
          toSubmit();
        }}
      />
    </View>
  );
  // -----------
};

export default PaymentInformationList;

const styleSubmitButton = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'red',
    backgroundColor: 'white',
    shadowColor: 'black',
  },
  button: {
    backgroundColor: '#007eff',
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

const styles = StyleSheet.create({
  flatListBox: {

    flex:1,
    // height: Dimensions.get('window').height - 130,
  },
  item: {
    backgroundColor: 'white',
    padding: 20,
  },
  titleBox: {
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: '#101010',
  },
  degree: {
    width: 38,
    height: 19,
    fontSize: 12,
    borderRadius: 12,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  view: {
    marginTop: 15,
  },
  content: {
    marginTop: 8,
    fontSize: 15,
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  state: {
    textAlign: 'right',
    color: 'red',
  },
  urgency: {},
  priority: {},

  separator: {
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
  },
  pick: {
    width: Dimensions.get('window').width / 4,
    fontSize: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    marginBottom: 5,
    marginTop: 5,
  },
  word: {
    fontSize: 14,
    color: '#7B7B7B',
  },
  // 选择
  radioNoActive: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderColor: '#BBBBBB',
    borderRadius: 12,
    marginRight: 10,
  },
  radioOnActive: {
    width: 24,
    height: 24,
    borderColor: '#BBBBBB',
    borderRadius: 12,
    marginRight: 10,
    backgroundColor: '#287eee',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
