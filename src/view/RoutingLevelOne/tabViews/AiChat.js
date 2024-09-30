import { View } from 'react-native'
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
        apiGet(Api.my.chatInfo).then(res=>{

            if(res.data.success){

            }
            setChatUrl(res.data.data);
        })
    },[]);

    const INJECTED_JAVASCRIPT = `
    const meta = document.createElement('meta');
    meta.setAttribute('content', 'initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    meta.setAttribute('name', 'viewport');
    document.getElementsByTagName('head')[0].appendChild(meta);
    `;
        return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
             {chatUrl&&<WebView scalesPageToFit={false}  source={{uri:chatUrl}}></WebView>}
        </SafeAreaView>
    )
}
