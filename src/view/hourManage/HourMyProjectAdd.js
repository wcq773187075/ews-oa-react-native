// 添加项目
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {handleAddProject} from '../../request/api/workHour';
import SearchInput from '../component/SearchInput';
import Toast, {useToast} from 'react-native-toast-hybrid';
import MyListView from './MyListViewHour';
import Storage from '../../Storage';

export default function HourMyProjectAdd({navigation, route}) {
  const toast = useToast();

  const [name, setName] = useState('');
  const [param, setParam] = useState({
    page: 1,
    size: 10,
    query: [],
  });

  // 输入框查询
  const getListByName = async name => {
    setParam({
      ...param,
      query: [
        {
          fieldName: 'contractName',
          value: name,
          operator: 'LIKE',
        },
        {
          fieldName: 'contractCode',
          value: name,
          operator: 'LIKE',
        },
      ],
    });
  };

  useEffect(() => {
    getListByName(name);
  }, [name]);

  // 返回到哪个页面
  const [pageTo, setPageTo] = useState('');
  // 页面有两个状态，展示和编辑 show  edit
  const [pageState, setPageState] = useState('edit');

  // 初始化页面
  const init = async () => {
    if (route.params.to) {
      setPageTo(route.params.to);
    }
  };

  // 进入页面时，初始化页面
  useEffect(() => {
    // init();
  }, []);

  // 提交
  const toSubmit = async () => {
    if (selecteds.length) {
      const params = JSON.parse(JSON.stringify(selecteds));
      const userInfoDetail = await Storage.get('userInfo');
      const userId = userInfoDetail.id;
      params.forEach(item => {
        item.userId = userId;
        item.contractId = item.id;
      });
      console.log('params', JSON.stringify(params));
      toast.loading('添加中');
      const res = await handleAddProject(params);
      toast.hide();
      if (res.data.success) {
        Toast.info(res.data.data);

        navigation.replace('HourMyProject', {});
      } else {
        Toast.error(res.data.msg);
      }
    } else {
      Toast.info('请选择项目');
    }

    // navigation.navigate(pageTo, {
    //   from: 'SelectDepartmentCommonSearch', //从哪里来
    //   data: {
    //     deptList: [selectedDept],
    //   },
    // });
  };

  const handleTouchItem = () => {
    // navigation.navigate('HourMyProjectAdd', {});
  };

  const childRef = useRef();

  const touchProjectItem = id => {
    childRef.current.selectProject(id);
  };

  const renderItem = ({item}) => (
    <TouchableOpacity onPress={() => {}} style={{backgroundColor:'white'}}>
      <View style={styles.itemBox} key={item.id}>
        <View style={{display: 'flex', flexDirection: 'row'}}>
          <TouchableOpacity
            style={{paddingTop: 8}}
            onPress={() => {
              touchProjectItem(item.id);
            }}>
            {item.isSelected ? (
              <Text style={styles.actived}>{'\ue6cc'}</Text>
            ) : (
              <View style={styles.notActive}></View>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              touchProjectItem(item.id);
            }}
            style={{flex: 1}}>
            <Text
              style={{fontSize: 15, color: '#101010', lineHeight: 30}}
              numberOfLines={1}
              ellipsizeMode="tail">
              {item.contractName}
            </Text>
            <Text style={{fontSize: 14, color: '#7B7B7B', lineHeight: 28}}>
              {item.contractCode != 'null' ? item.contractCode : '---'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  // 已选中的数据
  const [selecteds, setSelecteds] = useState([]);
  const computeSeleted = data => {
    const selectedsArr = data.filter(item => {
      return item.isSelected == true;
    });

    setSelecteds(selectedsArr);
  };
  function BottomButton(props) {
    return (
      <SafeAreaView edges={['bottom']} style={styleSubmitButton.container}>
        <View style={styleSubmitButton.containerEdit}>
          <Text>选中{selecteds.length}个项目</Text>

          <TouchableOpacity
            style={styleSubmitButton.buttonEdit}
            onPress={() => {
              toSubmit();
            }}>
            <Text style={styleSubmitButton.buttonText}>添加</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['bottom']} style={{flex: 1}}>
      <SearchInput
        placeholder={'搜索项目名称或编号'}
        // onSubmitEditing={() => {
        //   console.log(2);
        //   getListByName();
        // }}
        onChangeText={name => {
          setName(name);
        }}></SearchInput>

      <MyListView
        ref={childRef}
        requsetUrl={'oa/workhour/project/contracts'}
        renderItem={renderItem}
        style={styles.flatListBox}
        separatorStyle={styles.separator}
        param={param}
        onListChange={data => {
          computeSeleted(data);
        }}
        setParam={setParam}></MyListView>

      <BottomButton
        toSubmit={() => {
          toSubmit();
        }}
      />
    </SafeAreaView>
  );
}

const styleSubmitButton = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'pink',
    backgroundColor: 'white',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.7,
    shadowRadius: 10,
    elevation: 10,
  },
  button: {
    backgroundColor: '#007eff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  // 编辑样式
  containerEdit: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  buttonEdit: {
    backgroundColor: '#007eff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    width: 100,
  },
});

const styles = StyleSheet.create({
  flatListBox: {
    height: Dimensions.get('window').height - 270,
  },
  separator: {
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
  },
  contentBox: {
    paddingVertical: 10,
    backgroundColor: '#fff',
    padding: 8,
  },
  notActive: {
    width: 16,
    height: 16,
    backgroundColor: '#f9f9f9',
    borderWidth: 2,
    borderColor: '#E2E2E2',
    marginRight: 10,
  },
  actived: {
    width: 16,
    height: 16,
    backgroundColor: '#007cfd',
    marginRight: 10,
    fontFamily: 'iconfont',
    color: 'white',
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  // 修改
  searchBox: {
    minHeight: 56,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginVertical: 10,
  },
  input: {
    height: 36,
    borderColor: '#F0F0F0',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 10,
  },
  crumbBox: {
    fontSize: 14,
    marginTop: 10,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  curmbItem: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  crumb: {
    color: '#007FFF',
  },
  crumbIcon: {
    marginHorizontal: 5,
  },
  cellItem: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 63,
  },
  surname: {
    width: 30,
    height: 30,
    lineHeight: 30,
    backgroundColor: '#007BF6',
    color: '#fff',
    borderRadius: 4,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  nameBox: {
    marginLeft: 10,
    fontSize: 16,
    color: '#000',
  },
  folder: {
    fontFamily: 'iconfont',
    color: '#007EFF',
    fontSize: 20,
    backgroundColor: '#E3F1FF',
    height: 30,
    width: 30,
    lineHeight: 30,
    borderRadius: 4,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  itemBox: {
    marginHorizontal: 10,
    height: 80,
    borderBottomWidth: 0,
    borderColor: '#EAEAEA',
    paddingVertical: 10,
    paddingHorizontal: 2,
    backgroundColor: 'white',
  },
  checkBox: {
    height: 63,
    // backgroundColor:'yellow',
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 20,
  },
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
  leftEmpty: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
});
