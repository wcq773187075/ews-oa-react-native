import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  Modal as ReactModal,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormSelectItem from '../component/formDesigner/components/FormSelectItem';
import SpliteLine from '../component/SpliteLine';
import DatePicker from 'react-native-date-picker';
import Modal from 'react-native-modal';
import { format, parse, isAfter, set } from 'date-fns';
import {
  getMyContract,
  addHours,
  getHourDetail,
  updateHours,
  getWorkTime,
} from '../../request/api/workHour';
import { useNavigation, validatePathConfig } from '@react-navigation/native';
import Toast, { useToast } from 'react-native-toast-hybrid';
import Storage from '../../Storage';

const { width, height } = Dimensions.get('window');

let a = 1;
let formDatas = {};
let formLists = [];
let pageIsCompleted = false; //当点击提交后，设为true。触发离开页面不做缓存
export default function HourReport({ navigation, route }) {
  // 把数据存起来

  const handleCache = async (isComplate) => {
    let cacheHour = {
      formData: formDatas,
      formList: formLists,
    };
    let cacheHourReport = await Storage.get('cacheHourReport');

    console.log(1, cacheHour)
    if (!isComplate) {
      if (!cacheHourReport) {
        cacheHourReport = []
        cacheHourReport.push(cacheHour)
        console.log(2)
      } else {
        console.log(22222)
        if (!Array.isArray(cacheHourReport)) {
          let old ={...cacheHourReport}
          cacheHourReport = [];
          cacheHourReport.push(old);
        }
        console.log(cacheHourReport)
        cacheHourReport = cacheHourReport.filter(e=>e!=null).map(e => {
          if (e.formData.workDate == formDatas.workDate) {
            e = cacheHour;
          }
          return e;
        })
         console.log(cacheHourReport)
        let filters = cacheHourReport.filter(e=>e.formData.workDate == formDatas.workDate);
        if(filters.length==0){
          cacheHourReport.push(cacheHour)
        }

        console.log(3)
      }
    } else {
      if (cacheHourReport) {
        cacheHourReport = cacheHourReport.filter(e => e.formData.workDate != formDatas.workDate)
      }
      console.log(4)
    }
    console.log("========set cache=========", cacheHourReport, "======== set cache=========")
    await Storage.set('cacheHourReport', cacheHourReport);
  };

  const [formData, setTheFormData] = useState({
    workDate: format(new Date(), 'yyyy-MM-dd'),
    auditorId: '',
    auditorName: '',
    workHours: [],
  });

  const [workTime, setWorkTime] = useState({
    startTime: '',
    endTime: '',
  });

  useEffect(() => {
    formDatas = formData;
  }, [formData]);
  // 每一条工时的数据
  const [formList, setFormList] = useState([{ id: Math.random() }]);
  useEffect(() => {
    formLists = formList;
  }, [formList]);
  const [pageState, setPageState] = useState('add'); //add edit

  const [myProjects, setMyProjects] = useState([]);

  // 修改调用详情接口
  const getDetail = async id => {
    let res = await getHourDetail(id);
    if (res.data.success) {
      setTheFormData(res.data.data);
      setFormList(pre => {
        return res.data.data.workHours;
      });
    } else {
      Alert.alert('提示', res.data.msg);
    }
  };

  useEffect(() => {
    if (
      route.params &&
      (route.params.from == 'SelectPersonnelCommon' ||
        route.params.from == 'SelectPersonnelCommonSearch')
    ) {
      if (route.params.data.userList.length) {
        let person = route.params.data.userList[0];
        setTheFormData(pre => {
          return {
            ...pre,
            auditorId: person.id,
            auditorName: person.title,
          };
        });
      }
    }

    if (route.params && route.params.hourId) {
      pageIsCompleted = true; //从编辑页面进来，离开页面时，数据不保存
      // 设置页面状态为编辑
      setPageState('edit');
      getDetail(route.params.hourId);
    }
    // 补写工时
    if (route.params && route.params.type == 'rewriteWorkingHours') {

      setTheFormData({ ...formData, workDate: route.params.date });
      getCache(route.params.date);
    }
  }, [route.params]);

  const ReportItem = ({
    handleDelete = () => { },
    item,
    handleUpdate = () => { },
  }) => {
    const [form, setForm] = useState({
      startTime: '',
      endTime: '',
      projectId: '',
      projectName: '',
      jobContent: '',
      ...item,
    });
    useEffect(() => {
      handleUpdate(form, item.id);
    }, [form]);
    const [seletType, setSeletType] = useState(null); //当前正在给哪个时间选择（startTime，endTime）
    const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
    const [selectedDate, setSelectedDate] = useState();
    const hideDatePicker = () => {
      setIsDatePickerVisible(false);
    };
    const confirm = () => {
      // setTimeout(() => {
        console.log("xxxxx")
        setIsDatePickerVisible(false);
        onDateChange();
      // }, 500);

    };

    // 记录暂时的选择时间
    const handleTempDate = date => {
      console.log(date)
      setSelectedDate(date);
      // onDateChange(date);
    };

    // 点击确定操作
    const onDateChange = () => {
      // setSelectedDate(newDate);

      if (seletType == 'startTime') {
        // 判断开始时间是否大于结束时间 也不能等于结束时间
        // 先判断有没有结束时间
        if (form.endTime) {
          const parsedStartTime = parse(
            format(selectedDate, 'HH:mm'),
            'HH:mm',
            new Date(),
          );
          const parsedEndTime = parse(form.endTime, 'HH:mm', new Date());
          if (isAfter(parsedStartTime, parsedEndTime)) {
            Toast.info('开始时间不能晚于结束时间');
            return false;
          }

          if (
            JSON.stringify(parsedStartTime) == JSON.stringify(parsedEndTime)
          ) {
            Toast.info('开始时间不能等于结束时间');
            return false;
          }
        }

        setForm(pre => {
          return {
            ...pre,
            startTime: format(selectedDate, 'HH:mm'),
          };
        });
      } else {
        if (form.startTime) {
          const parsedStartTime = parse(form.startTime, 'HH:mm', new Date());
          const parsedEndTime = parse(
            format(selectedDate, 'HH:mm'),
            'HH:mm',
            new Date(),
          );
          if (isAfter(parsedStartTime, parsedEndTime)) {
            Toast.info('结束时间不能早于开始时间');
            return false;
          }

          if (
            JSON.stringify(parsedStartTime) == JSON.stringify(parsedEndTime)
          ) {
            Toast.info('结束时间不能等于开始时间');
            return false;
          }
        }

        setForm(pre => {
          return {
            ...pre,
            endTime: format(selectedDate, 'HH:mm'),
          };
        });
      }
    };

    const convertTimeToDateTimeString = timeString => {
      // Assume today's date for demonstration
      const today = new Date();

      // Parse HH:mm time string to get hours and minutes
      const [hours, minutes] = timeString.split(':').map(Number);

      // Set hours and minutes to current date
      let dateTime = parse(
        `${today.getFullYear()}-${today.getMonth() + 1
        }-${today.getDate()} ${hours}:${minutes}`,
        'yyyy-MM-dd HH:mm',
        new Date(),
      );

      // Format the date time to the desired format
      const formattedDateTime = format(dateTime, 'yyyy-MM-dd HH:mm');

      return formattedDateTime;
    };

    const handleStartTime = newDate => {
      console.log("form:"+form)
      if (!form.startTime) {
        const now = new Date(); // 设置时间为上午08:00
        now.setHours(8, 0, 0, 0);
        setSelectedDate(now);
      } else {
        const dateTimeString = convertTimeToDateTimeString(form.startTime);
        setSelectedDate(new Date(dateTimeString));
      }

      setSeletType('startTime');
      setIsDatePickerVisible(true);
    };

    const handleEndTime = newDate => {

      // 如果有结束时间则展示结束时间
      if (form.endTime) {
        const dateTimeString = convertTimeToDateTimeString(form.endTime);
        console.log("handleEndTime" + dateTimeString)
        setSelectedDate(new Date(dateTimeString));
      } else {
        // 如果没有结束时间，则把结束之间置为当天打卡的结束时间
        if (workTime.endTime) {
          const dateTimeString = convertTimeToDateTimeString(workTime.endTime);
          console.log("handleEndTime" + dateTimeString)
          setSelectedDate(new Date(dateTimeString));

        }

        // 如果没有结束时间，有开始时间，则展示开始时间
        // if (form.startTime) {
        //   const dateTimeString = convertTimeToDateTimeString(form.startTime);
        //   setSelectedDate(new Date(dateTimeString));
        // }
      }

      setSeletType('endTime');
      setIsDatePickerVisible(true);
    };
    // 选择关联项目
    const [pickerShow, setPickerShow] = useState(false);
    // 关联项目名称回显
    const getMyProjects = value => {
      let myProjectsArr = JSON.parse(JSON.stringify(myProjects));
      let findProject = myProjectsArr.find(item => {
        return item.contractId == value;
      });
      if (findProject) {
        return findProject.contractName;
      } else {
        return value;
      }
    };
    const handleSelectProject = () => {
      setPickerShow(true);
    };
    const renderItemPicker = ({ item, index }) => (
      <TouchableOpacity
        onPress={() => {
          setPickerShow(false);
          setForm(pre => {
            return {
              ...pre,
              projectId: item.contractId,
              projectName: item.contractName,
            };
          });
        }}>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'left',
            paddingLeft: 10,
            borderBottomWidth:
              myProjects.length > 0 && index == myProjects.length - 1 ? 0 : 1,
            marginHorizontal: 20,
            borderBottomColor: '#EAEAEA',
          }}>
          <Text style={{ fontSize: 16, paddingVertical: 15, color: '#101010' }}>
            {item.contractName}
          </Text>
        </View>
      </TouchableOpacity>
    );

    useEffect(() => {
      const now = new Date(); // 设置时间为上午08:00
      now.setHours(8, 0, 0, 0);
      setSelectedDate(now);
    }, []);

    return (
      <View>
        <View style={[styles.label]}>
          <View style={{ marginRight: 30, flexDirection: 'row' }}>
            <Text style={styles.lableFont}>关联项目</Text>
            <Text style={{ color: 'red', width: 8 }}>{'*'}</Text>
          </View>
          <View style={styles.picker} onPress={() => { }}>
            <Text
              style={{
                padding: Platform.OS == 'ios' ? 15 : 10,
                paddingLeft: 56,
                flex: 1,
                fontSize: 16,
                color: '#ccc',
              }}></Text>
            {formList.length > 1 ? (
              <TouchableOpacity
                onPress={() => {
                  handleDelete(item);
                }}
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 9,
                  backgroundColor: 'white',
                  marginRight: 8,
                  borderWidth: 1,
                  borderColor: '#FF5C5C',
                }}>
                <Text
                  style={{
                    textAlign: 'center',
                    color: '#FF5C5C',
                    lineHeight: 16,
                  }}>
                  -
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
        <TouchableOpacity
          style={styles.addButtonView}
          onPress={() => {
            handleSelectProject();
          }}>
          {form.projectId ? (
            <Text
              style={{
                paddingHorizontal: 16,
                textAlign: 'left',
                flex: 1,
                color: '#101010',
              }}>
              {getMyProjects(form.projectId)}
            </Text>
          ) : (
            <View style={styles.addButtonContent}>
              <Text style={styles.addButton}>+ 点击选择所属项目</Text>
            </View>
          )}
        </TouchableOpacity>
        <SpliteLine style={styles.line}></SpliteLine>
        {/* 工作时长 */}
        <View style={[styles.label]}>
          <View style={{ marginRight: 10, flexDirection: 'row' }}>
            <Text style={styles.lableFont}>工作时长</Text>
            <Text style={{ color: 'red', width: 8 }}>{'*'}</Text>
          </View>
          <View style={styles.picker} onPress={() => { }}>
            <View
              style={{
                flex: 1,
                flexDirection: 'row',
              }}>
              <TouchableOpacity
                style={{
                  alignItems: 'flex-end',
                  paddingRight: 20,
                  paddingLeft: 10,
                }}
                onPress={() => {
                  handleStartTime();
                }}>
                <Text
                  style={{
                    fontSize: 16,
                    color: form.startTime ? '#101010' : '#ccc',
                  }}>
                  {form.startTime ? form.startTime : '请选择'}
                </Text>
              </TouchableOpacity>

              <Text style={{}}>到</Text>
              <TouchableOpacity
                style={{ alignItems: 'flex-start', paddingLeft: 20 }}
                onPress={() => {
                  handleEndTime();
                }}>
                <Text
                  style={{
                    fontSize: 16,
                    color: form.endTime ? '#101010' : '#ccc',
                  }}>
                  {form.endTime ? form.endTime : '请选择'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <SpliteLine style={styles.line}></SpliteLine>
        {/* 工作内容 */}

        <FormSelectItem
          itemData={{}}
          data={form['jobContent']}
          disabled={false}
          hasMultiple={false}
          items={[]}
          label={'工作内容'}
          placeholder={'请输入详细的工作内容'}
          rightLabel={''}
          type={'TextArea'}
          require={true}
          spliteLine={false}
          onChangeText={text => {
            setForm({ ...form, jobContent: text });
          }}
        />

        {/* 使用Modal包裹日期选择器 */}
        <Modal
          isVisible={isDatePickerVisible}
          onBackdropPress={() => { }}
          style={{ margin: 0 }}>
          <View
            style={{
              backgroundColor: '#fff',
              padding: 0,
              position: 'absolute',
              bottom: 0,
              right: 0,
              left: 0,
            }}>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <TouchableOpacity onPress={hideDatePicker} style={{ padding: 15 }}>
                <Text style={{ color: '#999', fontSize: 15 }}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={confirm} style={{ padding: 15 }}>
                <Text style={{ color: '#007EFF', fontSize: 15 }}>确定</Text>
              </TouchableOpacity>
            </View>
            <View style={{ alignItems: 'center' }}>
              <DatePicker
                style={{
                  height: 260,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                mode={'time'}
                date={selectedDate}
                locale="zh-CN"
                androidVariant="nativeAndroid"
                theme="light"
                is24hourSource="device"
                onDateChange={handleTempDate}
                // onConfirm={handleTempDate}
                minuteInterval={30} // 设置分钟间隔为30，只显示00和30
              />
            </View>
          </View>
        </Modal>

        {/* 所属项目选择 */}
        <Modal
          animationType="none"
          transparent={true}
          visible={pickerShow}
          onRequestClose={() => {
            setPickerShow(!pickerShow);
          }}>
          <TouchableOpacity
            onPress={() => {
              setPickerShow(false);
            }}>
            <View
              style={{ width, height, position: 'relative', marginLeft: -20 }}>
              <View
                style={{
                  position: 'absolute',
                  width,
                  height,
                  backgroundColor: 'rgba(0,0,0,.5)',
                }}
              />
              <View style={[pickerStyles.centeredView]}>
                <View style={pickerStyles.modalView}>
                  <View
                    style={{
                      borderBottomWidth: 1,
                      borderBottomColor: '#EAEAEA',
                    }}>
                    <TouchableOpacity
                      style={{
                        paddingTop: 20,
                        paddingLeft: 30,
                        borderTopLeftRadius: 15,
                        borderTopRightRadius: 15,
                      }}
                      onPress={() => {
                        setPickerShow(false);
                      }}>
                      <Text
                        style={{ fontSize: 18, marginBottom: 10, color: '#ccc' }}>
                        请选择
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <FlatList
                    data={myProjects}
                    keyExtractor={item => item.id}
                    renderItem={renderItemPicker}
                  />
                </View>
              </View>
            </View>
          </TouchableOpacity>
        </Modal>
      </View>
    );
  };

  // 新增工时
  const addNewHour = () => {
    setFormList(pre => {
      return [
        ...pre,
        {
          id: Math.random(),
          startTime: pre[pre.length - 1].endTime
            ? pre[pre.length - 1].endTime
            : '',
        },
      ];
    });
  };

  // 删除工时
  const handleDeleteHour = item => {
    if (formList.length == 1) {
      return;
    }
    setFormList(pre => {
      return pre.filter(itemC => {
        return itemC.id != item.id;
      });
    });
  };

  // 更新工时
  const handleUpdateHour = (data, id) => {
    let newArr = JSON.parse(JSON.stringify(formList));
    let findIndex;
    newArr.forEach((item, index) => {
      if (item.id == id) {
        findIndex = index;
      }
    });
    if (String(findIndex)) {
      newArr[findIndex] = { ...newArr[findIndex], ...data };
    }
    if (
      JSON.stringify(formList[findIndex]) !=
      JSON.stringify({ ...newArr[findIndex], ...data })
    ) {
      setFormList(pre => {
        pre[findIndex] = { ...newArr[findIndex], ...data };

        return pre;
      });
    }
  };

  // 获取工作时间
  const handleGetWorkTime = async () => {
    let res = await getWorkTime();
    if (res.data.success) {
      let start = res.data.data.start;
      let end = res.data.data.end;
      setWorkTime({
        startTime: start,
        endTime: end,
      });
    } else {
      Alert.alert('提示', res.data.msg);
    }
  };

  // 获取工作时间，默认给第一个工时设置
  const handleWorkTime = async () => {
    let res = await getWorkTime();
    if (res.data.success) {
      let start = res.data.data.start;
      let end = res.data.data.end;
      setFormList([
        {
          id: Math.random(),
          startTime: start,
          endTime: end,
        },
      ]);
    } else {
      Alert.alert('提示', res.data.msg);
    }
  };

  // 获取我的项目
  const getMyProjects = async () => {
    const userInfoDetail = await Storage.get('userInfo');
    const userId = userInfoDetail.id;
    let params = {
      page: 1,
      size: 999,
      query: [
        {
          fieldName: 'userId',
          value: userId,
          operator: 'EQ',
        },
      ],
    };
    let res = await getMyContract(params);
    if (res.data.success) {
      setMyProjects(res.data.data.result);
    } else {
      Alert.alert('提示', res.data.msg);
    }
  };

  const init = async () => {
    getMyProjects(); // 新增和编辑的时候审批人是一样的

    // 如果有缓存，则做缓存;缓存进来，一定没有传参；传参进来，一定没有缓存。
    if (!route.params) {
      // 查看有没有缓存
      getCache(formData.workDate);
    }

    const auditor = await Storage.get('auditor');
    if (auditor) {
      let auditorParse = JSON.parse(auditor);
      formData.auditorId = auditorParse.auditorId;
      formData.auditorName = auditorParse.auditorName;
    }
  };

  // 审批人

  function AddButton(props) {
    const navigation = useNavigation();
    const toSelectPersonnel = () => {
      // props.handleAddUser(props.nodeKey)
      navigation.navigate('SelectPersonnelCommon', {
        from: 'HourReport',
        to: 'HourReport',
      });
    };

    return (
      <TouchableOpacity
        activeOpacity={0.5}
        style={stylesAddButton.container}
        onPress={() => {
          toSelectPersonnel();
        }}>
        {/* <Icon source="plus" color="#0079F6" size={20} /> */}
        <Text
          style={{
            fontFamily: 'iconfont',
            color: '#0079F6',
            fontSize: 20,
            textAlign: 'center',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          {'\ue664'}
        </Text>
      </TouchableOpacity>
    );
  }

  function PeopleItem(props) {
    return (
      <View style={stylesPeopleItem.container}>
        <View style={stylesPeopleItem.icon}>
          {props.avatar ? (
            <Image
              source={{ uri: props.avatar }}
              style={{ width: 24, height: 24, borderRadius: 3 }}
            />
          ) : (
            <Text style={stylesPeopleItem.iconContent}>
              {props.name.substring(0, 1)}
            </Text>
          )}
        </View>
        <Text
          style={stylesPeopleItem.name}
          numberOfLines={1}
          ellipsizeMode="tail">
          {props.name}
        </Text>

        {/* 关闭按钮 */}
        <TouchableOpacity
          style={stylesPeopleItem.close}
          onPress={() => props.handleDeleteUser(props.nodeKey, props.id)}>
          <Text
            style={{
              fontFamily: 'iconfont',
              color: '#666666',
              fontSize: 16,
              textAlign: 'center',
              justifyContent: 'center',
              alignItems: 'center',
              padding: 5,
            }}>
            {'\ue678'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }
  const ApprovalPerson = ({
    auditorId,
    auditorName,
    deletePerson = () => { },
  }) => {
    return (
      <View style={{ backgroundColor: 'white', paddingLeft: 16, paddingTop: 16 }}>
        <View style={stylesApprovalProcess.processItem}>
          {/* 顶部 */}
          <View style={stylesApprovalProcess.itemTop}>
            <Text style={stylesApprovalProcess.itemTopIcon}>{'\ue72d'}</Text>
            <Text style={stylesApprovalProcess.itemTopName}>
              审批人<Text style={{ color: 'red', width: 8 }}>{'*'}</Text>
            </Text>
          </View>
          {/* 底部 */}
          <View
            style={[stylesApprovalProcess.itemButtom, { borderLeftWidth: 0 }]}>
            {auditorId ? (
              <PeopleItem
                key={1}
                handleDeleteUser={() => {
                  deletePerson();
                }}
                processDefRecord={{}}
                name={auditorName}
                avatar={null}
                nodeKey={null}
                id={48}
              />
            ) : null}
            {auditorId ? null : (
              <AddButton from={{}} nodeKey={9} handleAddUser={() => { }} />
            )}
          </View>
        </View>
      </View>
    );
  };

  // 提交
  const toast = useToast();

  // 校验
  const validateParams = () => {
    let isPass = true;
    // 工作日期和审批人必填
    if (!formData.workDate) {
      Toast.info('请选择工时日期');
      return false;
    }
    if (!formData.auditorId) {
      Toast.info('请选择审批人');
      return false;
    }
    // 每一个项目里的所有字段都是必填的
    for (let i = 0; i < formList.length; i++) {
      if (!formList[i].projectId) {
        Toast.info('请选择关联项目');
        return false;
      }
      if (!formList[i].startTime || !formList[i].endTime) {
        Toast.info('请选择工作时长');
        return false;
      }
      // 工作时长的开始时间不能大于结束时间
      // 将时间字符串解析为 Date 对象，假设时间格式为 HH:mm
      const parsedStartTime = parse(formList[i].startTime, 'HH:mm', new Date());
      const parsedEndTime = parse(formList[i].endTime, 'HH:mm', new Date());

      if (isAfter(parsedStartTime, parsedEndTime)) {
        Toast.info('开始时间不能晚于结束时间');
        return false;
      }

      if (JSON.stringify(parsedStartTime) == JSON.stringify(parsedEndTime)) {
        Toast.info('开始时间不能等于结束时间');
        return false;
      }

      // 每一条的开始时间，不能小于上一条的结束时间
      if (i > 0) {
        const preParsedEndTime = parse(
          formList[i - 1].endTime,
          'HH:mm',
          new Date(),
        );
        if (isAfter(preParsedEndTime, parsedStartTime)) {
          Toast.info('开始时间不能早于上一条的结束时间');
          return false;
        }
      }

      if (!formList[i].jobContent) {
        Toast.info('请填写工作内容');
        return false;
      }
    }

    return isPass;
  };

  // 二次校验，日期不是今天的 弹出个弹窗确认下
  const handleIsTodaySubmit = () => {

    let currentDate = format(new Date(), 'yyyy-MM-dd')
    let submitDate = format(new Date(formData.workDate), 'yyyy-MM-dd')
    if (currentDate != submitDate) {
      setModalVisible(true)
    } else {
      handleSubmitForm()
    }

  };

  // 表单真正的提交逻辑
  const handleSubmitForm = async () => {
    // 提交前先把审批人存起来
    await Storage.set(
      'auditor',
      JSON.stringify({
        auditorId: formData.auditorId,
        auditorName: formData.auditorName,
      }),
    );
    const params = {
      ...formData,
      workHours: JSON.parse(JSON.stringify(formList)),
    };
    toast.loading('提交中');
    let res;
    if (pageState == 'add') {
      params.workHours.forEach(item => {
        item.id = undefined;
      });
      res = await addHours(params);
    } else {
      // 如果是驳回状态status=1，改为0
      if (params.status == '1') {
        params.status = '0';
      }
      res = await updateHours(params);
    }
    toast.hide();
    if (res.data.success) {
      setModalVisible(false)
      pageIsCompleted = true;
      toast.info(res.data.data);
      navigation.replace('HourMyInit');

      // 
    } else {
      Toast.error(res.data.msg);
    }
  };

  const handleSubmit = async () => {
    // 校验
    let isPass = validateParams();
    if (!isPass) {
      return;
    }
    // 二次校验，日期不是今天的 弹出个弹窗确认下
    handleIsTodaySubmit();
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', () => {
      console.log("first1")
      // if (pageIsCompleted == false) {
      handleCache(pageIsCompleted);
      // } else {
      //   // 提交成功后离开页面时,清空数据
      //   console.log("first2")

      //   await Storage.set('cacheHourReport', null);
      // }
    });

    return unsubscribe;
  }, [navigation]);

  const getCache = async (workDate) => {
    const cacheHourReportList = await Storage.get('cacheHourReport');
    console.log("========cache=========", cacheHourReportList, "========cache=========")
    let cacheHourReport = null;
    if (cacheHourReportList) {

      let filters = cacheHourReportList.filter(e => e!=null&&e.formData.workDate == workDate)
      if (filters.length > 0) {
        cacheHourReport = filters[0];
      }

    }
    console.log(cacheHourReport,workDate,"===========")
    // 如果有缓存，就设置缓存
    if (
      cacheHourReport &&
      cacheHourReport.formData &&
      cacheHourReport.formList
    ) {
      setTheFormData(cacheHourReport.formData);

      // 如果缓存里没数据，则设置第一个项目的开始时间和结束时间
      if (
        cacheHourReport.formList.length == 0 ||
        (!cacheHourReport.formList[0].startTime &&
          !cacheHourReport.formList[0].endTime)
      ) {
        handleWorkTime();
      } else {
        setFormList(pre => {
          return cacheHourReport.formList;
        });
      }
    } else {
      // 如果缓存里没数据，则设置第一个项目的开始时间和结束时间
      handleWorkTime();
    }
  };

  useEffect(() => {
    pageIsCompleted = false;
    //从编辑页面进来，离开页面时，数据不保存
    if (route.params && route.params.hourId) {
      pageIsCompleted = true;
    }
    init();
    handleGetWorkTime();
  }, []);

  // const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  // let keyboardHeight=0;

  useEffect(() => {
    const showSubscription = Keyboard.addListener(
      'keyboardWillShow',
      handleKeyboardWillShow,
    );
    const hideSubscription = Keyboard.addListener(
      'keyboardWillHide',
      handleKeyboardWillHide,
    );
    // 清理订阅
    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const handleKeyboardWillShow = event => {
    // keyboardHeight = event.endCoordinates.height;
    //  setKeyboardHeight()
  };

  const handleKeyboardWillHide = () => {
    // keyboardHeight = 0;
    // setKeyboardHeight(0)
  };
  const btnStyles = StyleSheet.create({
    buttonContainer: {
      backgroundColor: 'white',
      paddingBottom: keyboardHeight,
    },
  });

  // 提示弹窗start
  const [isModalVisible, setModalVisible] = useState(false);

  /**
   * 关闭弹窗
   */
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  // 提示弹窗end

  return (
    <View onPress={() => { Keyboard.dismiss() }} activeOpacity={1} style={{ flex: 1, activeOpacity: 1 }}>
      {/* <TouchableOpacity onPress={()=>{
        console.log('pageIsCompleted',pageIsCompleted);
      }}><Text>测试</Text></TouchableOpacity>  */}
      <KeyboardAvoidingView
        behavior="position"

        keyboardVerticalOffset={formList.length == 0 ? 20 : 60}
        style={{ flex: 1 }}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          style={styles.contentBody}>
          <View style={{ flex: 1 }}>
            <FormSelectItem
              itemData={{}}
              data={formData['workDate']}
              disabled={false}
              hasMultiple={false}
              items={[]}
              label={'工时日期'}
              placeholder={'请选择'}
              rightLabel={''}
              type={'DatePicker'}
              require={true}
              spliteLine={false}
              maximumDate={new Date()} // 设置最大日期为今天
              onChangeText={text => {
                handleCache()

                setTheFormData({ ...formData, ['workDate']: text });
                getCache(text)
              }}
            />
            <Text
              style={{
                paddingHorizontal: 16,
                paddingVertical: 10,
                fontSize: 12,
                color: '#939594',
              }}>
              注：默认扣除午休时间，如中午加班，请自行后延时间。
            </Text>

            {formList.length ? (
              <View>
                {formList.map((item, index) => {
                  return (
                    <View
                      key={index}
                      style={{
                        marginVertical: 10,
                        marginTop: index == 0 ? 0 : 10,
                      }}>
                      <ReportItem
                        item={item}
                        handleDelete={handleDeleteHour}
                        handleUpdate={handleUpdateHour}
                      />
                    </View>
                  );
                })}
              </View>
            ) : null}
          </View>

          {/* 审批人 */}
          <ApprovalPerson
            auditorId={formData.auditorId}
            auditorName={formData.auditorName}
            deletePerson={() => {
              setTheFormData(pre => {
                return {
                  ...pre,
                  auditorId: null,
                  auditorName: null,
                };
              });
            }}
          />
        </ScrollView>
      </KeyboardAvoidingView>
      {/* 添加新项目 */}
       <KeyboardAvoidingView
        behavior={Platform.OS == 'ios' ? 'position' : 'height'}
        keyboardVerticalOffset={Platform.OS == 'ios' ? 150 : 0}>
      <SafeAreaView
        edges={['bottom']}
        style={{
           position: 'absolute',
           right: 0,
           bottom: Platform.OS=='ios'?0:50,
          // backgroundColor:'red'
        }}>
        <TouchableOpacity
          onPress={() => {
            addNewHour();
          }}
          style={{
            width: 48,
            height: 48,
            backgroundColor: '#007EFF',
            borderRadius: 24,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 20
          }}>
          <Text
            style={{
              fontSize: 38,
              color: 'white',
              textAlign: 'center',
              alignItems: 'center',
              marginTop: -4,
            }}>
            +
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
      </KeyboardAvoidingView>
      {/* 提交按钮 */}
      <KeyboardAvoidingView
        behavior={Platform.OS == 'ios' ? 'position' : 'height'}
        keyboardVerticalOffset={Platform.OS == 'ios' ? 60 : 0}
        style={btnStyles.buttonContainer}>
        {pageState == 'add' ? (
          <SafeAreaView edges={['bottom']} style={styleSubmitButton.container}>
            <TouchableOpacity
              style={styleSubmitButton.button}
              onPress={() => {
                handleSubmit();
              }}>
              <Text style={styleSubmitButton.buttonText}>提交</Text>
            </TouchableOpacity>
          </SafeAreaView>
        ) : (
          <SafeAreaView
            edges={['bottom']}
            style={styleSubmitButton.containerEdit}>
            <TouchableOpacity
              style={styleSubmitButton.cancelButton}
              onPress={() => {
                navigation.goBack();
              }}>
              <Text style={styleSubmitButton.cancelButtonText}>取消</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styleSubmitButton.saveButton}
              onPress={() => {
                handleSubmit();
              }}>
              <Text style={styleSubmitButton.saveButtonText}>保存</Text>
            </TouchableOpacity>
          </SafeAreaView>
        )}
        {/* 新增的样式 */}

        {/* 编辑时的样式 */}
      </KeyboardAvoidingView>

      {/* 提交日期不是今天的展示提示框 */}
      <ReactModal
        // animationType="slide"
        visible={isModalVisible}
        onRequestClose={toggleModal}
        transparent={true}>
        <View style={stylesModal.modalContainer}>
          <View style={stylesModal.modalContent}>
            <View style={stylesModal.modalContentTop}><Text style={{ fontSize: 18, color: '#000', lineHeight: 21, fontWeight: 'bold' }}>提示</Text></View>
            <View style={stylesModal.modalContentMiddle}>
              <Text style={{ fontSize: 16, color: '#555', lineHeight: 21 }}>
                工时日期并非当前日期
              </Text>

              <Text style={{ fontSize: 16, color: '#555', lineHeight: 21 }}>确认提交吗？</Text>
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
                <Text style={{ color: '#777', fontSize: 15 }}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[stylesModal.closeButton]} onPress={() => { handleSubmitForm() }}>
                <Text style={{ color: '#1882f1', fontSize: 15 }}>确认</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ReactModal>
    </View>
  );
}
const styles = StyleSheet.create({
  line: {
    paddingLeft: 16,
    paddingRight: 16,
  },
  label: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    flex: 1,
    height: 50,
    backgroundColor: 'white',
  },
  picker: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minHeight: 20,
  },
  background: {
    backgroundColor: 'white',
  },
  lableFont: {
    color: '#000000',
    fontSize: 16,
  },
  contentBody: {
    // position: 'relative',
    //  flex: 1,
    flexGrow: 1,
    // backgroundColor:'red',
    marginBottom: 10,
  },
  // 操作按钮
  controlBox: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowOffset: -1,
    shadowOpacity: 0.1,
  },
  control: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
  },
  cancel: {
    color: '#333',
    fontSize: 15,
  },
  save: {
    color: '#007BF6',
    fontSize: 15,
  },
  addButtonView: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 10,
    backgroundColor: 'white',
  },
  addButton: {
    color: '#007BF6',
    textAlignVertical: 'center',
  },
  addButtonContent: {
    height: 36,
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',

    width: 335,
    borderWidth: 1,
    borderColor: '#007EFF',
    borderRadius: 4,
  },
});
const styleSubmitButton = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    shadowOpacity: 0.1,
    elevation: 5,
  },
  button: {
    backgroundColor: '#047eff',
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  // 编辑时的样式(取消,保存)
  containerEdit: {
    paddingVertical: 10,
    paddingHorizontal: 33,
    backgroundColor: 'white',
    shadowOpacity: 0.1,
    elevation: 5,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    width: 140,
    height: 40,
    borderWidth: 1,
    borderColor: '#BBBBBB',
    borderRadius: 4,
    justifyContent: 'center',
  },
  cancelButtonText: {
    color: '#888888',
    textAlign: 'center',
    fontSize: 16,
  },
  saveButton: {
    width: 140,
    height: 40,
    borderWidth: 1,
    borderColor: '#007EFF',
    borderRadius: 4,
    justifyContent: 'center',
    backgroundColor: '#007EFF',
  },
  saveButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
  },
});
const pickerStyles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    width: width * 0.8,
    minHeight: height * 0.15,
    maxHeight: height * 0.8,
    margin: 1,
    backgroundColor: 'white',
    borderRadius: 15,
    paddingTop: 0,
    paddingBottom: 20,
    //   alignItems: 'flex-start',
    //   shadowColor: "#000",
    //   shadowOffset: {
    //     width: 0,
    //     height: 2
    //   },
    //   shadowOpacity: 0.25,
    //   shadowRadius: 3.84,
    //   elevation: 5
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
    textAlign: 'center',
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
    overflow: 'hidden',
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
    height: 150,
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
    flex: 1,
    marginBottom: 5
  },
  modalContentButtom: {
    height: 60,
    width: width * 0.8,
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
