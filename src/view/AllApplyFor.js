// 发起申请
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {apiGet, apiPost} from '../request/http';
import Api from '../request/api/Api';
import Toast from 'react-native-toast-hybrid';
import {useToast} from 'react-native-toast-hybrid';
import {getProcess} from '../request/api/approvalProcess';

const AllApplyFor = ({navigation}) => {
  const toast = useToast();
  const [allList, setAllList] = useState([]);
  const getAllApplication = () => {
    apiPost(Api.allApply.list).then(res => {
      if (res.data.success) {
        const colors = ['#61CB57', '#488DF8', '#EB574D', '#F4B841', '#705FF6'];
        if (res.data.data) {
          res.data.data[0].children.forEach((item, index) => {
            if (item) {
              item.children.forEach((subItem, subIndex) => {
                subItem.backgroundColor = colors[subIndex % colors.length];
              });
            }
          });
        }
        console.log(JSON.stringify(res.data.data[0].children));
        //隐藏财务入口
        // res.data.data[0].children=res.data.data[0].children.filter(e=>e.category!='cw');
        setAllList(res.data.data[0].children);
      } else {
        Alert.alert('提示', res.data.msg);
      }
    });
  };

  // 点击后，判断是动态表单跳转，还是财务跳转
  const handleNavTo = async subItem => {
    toast.loading('数据加载中');
    let res = await await getProcess(subItem.category);
    toast.hide();
    if (res.data.success) {
      console.log('结果', JSON.stringify(res.data.data));
      if (res.data.data.processType == 'finance') {
        navigation.navigate('ApplyAddFinance', {
          category: subItem.category,
          title: subItem.title,
          backPath: 'AllApplyFor',
        });
      } else {
        navigation.navigate('ApplyAdd', {
          category: subItem.category,
          title: subItem.title,
          backPath: 'AllApplyFor',
        });
      }
    } else {
      Toast.error(res.data.msg);
    }
  };

  useEffect(() => {
    getAllApplication();
  }, []);
  return (
    <ScrollView>
      <View style={[styles.allListBox]}>
        {allList
          ? allList.map((item, index) => {
              return (
                <View key={index}>
                  <Text style={styles.stagTitle}>{item.title}</Text>
                  <View style={styles.content}>
                    <View style={styles.commonUseContent}>
                      {item.children
                        ? item.children.map((subItem, subIndex) => {
                            return (
                              <View
                                style={styles.commonUseItem}
                                key={subIndex + index * subIndex}>
                                <TouchableOpacity
                                  onPress={() => {
                                    handleNavTo(subItem);
                                  }}
                                  style={{
                                    width: '100%',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                  }}>
                                  <View
                                    style={[
                                      styles.appModuleLogo,
                                      {
                                        backgroundColor:
                                          subItem.backgroundColor,
                                      },
                                    ]}>
                                    <Text style={styles.appModuleImg}>
                                      {String.fromCharCode(
                                        parseInt(subItem.mobileIcon, 16),
                                      )}
                                    </Text>
                                  </View>
                                  <View>
                                    <Text
                                      style={styles.appModuleTitle}
                                      ellipsizeMode="tail"
                                      numberOfLines={2}
                                      >
                                      {subItem.title}
                                    </Text>
                                  </View>
                                </TouchableOpacity>
                              </View>
                            );
                          })
                        : ''}
                    </View>
                  </View>
                </View>
              );
            })
          : ''}
      </View>
    </ScrollView>
  );
};

export default AllApplyFor;

const styles = StyleSheet.create({
  allListBox: {
    backgroundColor: '#ffffff',
    borderRadius: 5,
    paddingVertical: 20,
    marginBottom: 10,
    flex: 1,
  },
  content: {
    paddingBottom: 0,
    // backgroundColor:'red'
  },
  commonUseContent: {
    paddingLeft: 10,
    paddingRight: 10,
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  commonUseItem: {
    width: '25%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    marginBottom: 16,
    position: 'relative',
    flexWrap: 'wrap',
  },
  stagTitle: {
    paddingLeft: 20,
    fontSize: 14,
    color: '#000000',
    fontWeight: 'bold',
  },
  appModuleLogo: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(0,122,246,1)',
    borderRadius: 10,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  appModuleImg: {
    fontFamily: 'iconfont',
    color: '#ffffff',
    fontSize: 20,
  },
  appModuleTitle: {
    // width: '100%',
    width: 60,
    height:32,
    fontSize: 13,
    color: '#000000',
    marginTop: 5,
    textAlign:'center'
  },
});
