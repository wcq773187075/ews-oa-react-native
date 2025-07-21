import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import SelectPersonnelCommon from '../../../RoutingLevelOne/stackViews/SelectPersonnelCommon';
import Toast from 'react-native-toast-hybrid';
import { apiPostChat } from '../../../../request/http';
import Api from '../../../../request/api/Api';
import GroupList from './GroupList';
const TopTab = createMaterialTopTabNavigator();
/**
 * 转发
 */
const ChatForward = ({ navigation, route }) => {

    useEffect(() => {
        console.log('sdfsdfsdfsdfsdfsdf', route.params)
        // 如果是从选择人员页面返回
        if (route.params) {
            if (
                route.params.from == 'SelectPersonnelCommon' ||
                route.params.from == 'SelectPersonnelCommonSearch'
            ) {
                if (route.params.data.userList.length) {
                    console.log('wwwwwwwwwww', route.params.message)
                    let selectedPerson = route.params.data.userList[0];

                    sendPerson(selectedPerson.id, route.params.message);
                    navigation.goBack();
                }
            }
            //群组
            if (route.params.from == 'GroupList') {
                if (route.params.data) {
                    console.log('id', route.params.message)
                    sendGroup(route.params.data, route.params.message);
                    navigation.goBack();
                }
            }

        }
    }, [route.params]);

    const sendPerson = async (toUserId, message) => {

        let viewId = '';
        const viewIdRs = await apiPostChat(Api.chat.viewGet, { toUserId: toUserId });
        if (viewIdRs.data.success) {
            console.log("rerrrrrrrrrrr", viewIdRs.data.data)
            viewId = viewIdRs.data.data.id;

        }

        const param = { viewId: viewId, content: message.text, toUserId: toUserId, msgType: message.msgType, fileUrl: message.fileUrl, fileName: message.fileName, fileSize: message.fileSize, platform: 'app' };
        console.log(param)
        const res = await apiPostChat(Api.chat.send, param)
        if (!res.data.success) {
            Toast.error(res.data.msg);
        } else {
            Toast.info("转发成功");
        }
    }
    const sendGroup = async (groupId, message) => {

        let viewId = '';
        const viewIdRs = await apiPostChat(Api.chat.viewGet, { groupId: groupId });
        if (viewIdRs.data.success) {
            console.log("rerrrrrrrrrrr", viewIdRs.data.data)
            viewId = viewIdRs.data.data.id;

        }

        const param = { viewId: viewId, content: message.text, groupId: groupId, msgType: message.msgType, fileUrl: message.fileUrl, fileName: message.fileName, fileSize: message.fileSize, platform: 'app' };
        console.log(param)
        const res = await apiPostChat(Api.chat.groupSend, param)
        if (!res.data.success) {
            Toast.error(res.data.msg);
        } else {
            Toast.info("转发成功");
        }
    }


    return (
        <View style={{ flex: 1 }} edges={['bottom']}>
            {/* <SearchInput  onSubmitEditing={(inputStr) => {
            // setInputStr(inputStr)
          }}  onChangeText={(inputStr) => { setInputStr(inputStr) }}></SearchInput> */}
            <TopTab.Navigator screenOptions={{
                tabBarScrollEnabled: false,
                tabBarActiveTintColor: '#007EFF',
                tabBarInactiveTintColor: "#999",
            }}>
                <TopTab.Screen name="待处理" options={{ title: '选人' }} component={SelectPersonnelCommon} initialParams={{ from: 'ChatForward', to: 'ChatForward', message: route.params.message }} />
                <TopTab.Screen name="已处理" options={{ title: '选群' }} component={GroupList} initialParams={{ from: 'ChatForward', to: 'ChatForward', message: route.params.message }} />
            </TopTab.Navigator>
        </View>
    )
}

export default ChatForward

const styles = StyleSheet.create({})