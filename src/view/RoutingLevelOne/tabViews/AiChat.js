import { PermissionsAndroid, Platform, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import WebView from 'react-native-webview';
import { SafeAreaView } from 'react-native-safe-area-context';
import { apiGet } from '../../../request/http';
import Api from '../../../request/api/Api';
export default function AiChat({ navigation }) {
    // 字典
    const [chatUrl, setChatUrl] = useState('');
    // const chat =()=>{
    //     console.log("ccc")
    //     const eventSource = new RNEventSource('https://rag.ewsoftware.cn/admin/chat/sse/?json=%7B%22convId%22:%22MzQwNjM3NDUtMjE2Yy00NDdiLWJjZjctOTZhZGE4MTZmNjVi%22,%22question%22:%22%E5%88%98%E7%9A%84%E6%89%8B%E6%9C%BA%E5%8F%B7%22%7D');

    //     eventSource.addEventListener('message', (event) => {
    //         const data =JSON.parse(event.data);
    //                  console.log(JSON.parse(event.data))
    //                 setMsg(msg+data.content)

    //                 if(data.summary){
    //                     eventSource.removeAllListeners();
    //                     eventSource.close();
    //                 }
                   
    //     });
    // }
    useEffect(()=>{
        checkAudio();
        apiGet(Api.my.chatInfo).then((res)=>{

            if(res.data.success){
                setChatUrl(res.data.data);
            }
          
        })

        return ()=>{};
    },[]);
    const checkAudio= async()=>{
        if(Platform.OS=='android'){
            await   requestPermission();
              }
    }
    async function requestPermission() {
        try {
          const result = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
            {
              title: '麦克风权限',
              message:
                '我们需要麦克风权限来录制音频。',
              buttonPositive: '确定',
              buttonNegative: '拒绝',
            },
          );
          if (result === PermissionsAndroid.RESULTS.GRANTED) {
            console.log('麦克风权限已授权');
          } else {
            console.log('麦克风权限被拒绝');
          }
        } catch (err) {
          console.warn(err);
        }
      }

    const INJECTED_JAVASCRIPT = `
    const meta = document.createElement('meta');
    meta.setAttribute('content', 'initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    meta.setAttribute('name', 'viewport');
    document.getElementsByTagName('head')[0].appendChild(meta);
    `;
    const onPermissionRequest = (request) => {  
        // 这里可以检查请求的权限类型，并决定是否授予  
        request.grant(request.getResources()); // 授予所有请求的权限  
      };  
        return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
             {chatUrl&&<WebView scalesPageToFit={false}  source={{uri:chatUrl}} mediaPlaybackRequiresUserAction={false} onPermissionRequest={Platform.OS === 'android' ? onPermissionRequest : undefined}  ></WebView>}
        </SafeAreaView>
    )
}
