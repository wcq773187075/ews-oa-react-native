// 流程申请通用
import Toast from 'react-native-toast-hybrid';
import {
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Keyboard 
} from 'react-native';
import { useState, useRef, useEffect, forwardRef, useImperativeHandle, lazy } from 'react';

import {
  getProcessDefRecord,
  getProcess,
  initiateProcess,
  getStartForm,
  formLink,
  getProcessBusListener,
  dynamicFromInfo,
} from '../../../request/api/approvalProcess';
import { getDictValueList } from '../../../request/api/dict'
// 动态表单
import DynamicComponentLoader from '../../component/flowApplyForm/index';
import FormUse from '../../component/formDesigner/components/FormUse';
// 审批流程
import ApprovalProcess from '../../component/ApprovalProcess';


import FormSelectItem from '../../component/FormSelectItem';
import { SafeAreaView } from 'react-native-safe-area-context';
import UploadFileView from '../../component/UploadFileView';
import { format } from 'date-fns';

const formData = {
  "id": null,
  "sort": null,
  "created": null,
  "updated": null,
  "creator": null,
  "updater": null,
  "version": null,
  "formDefId": "2516502f-3831-4ea6-84bd-cf9787c2bb41",
  "author": null,
  "fields": [
      {
          "id": null,
          "sort": 0,
          "created": null,
          "updated": null,
          "creator": null,
          "updater": null,
          "version": null,
          "formId": null,
          "fieldDef": {
              "id": "0e9da656-be42-495c-8884-99ecde8be793",
              "sort": 0,
              "created": "2024-03-12 19:46:07",
              "updated": "2024-03-13 17:32:38",
              "creator": "test2",
              "updater": "test2",
              "version": 1,
              "formDefId": "2516502f-3831-4ea6-84bd-cf9787c2bb41",
              "fieldType": {
                  "id": "09cc463a-4dcb-4bb3-bd9b-4d0c0e87dc51",
                  "sort": 0,
                  "created": "2024-02-29 16:36:52",
                  "updated": "2024-02-29 16:36:52",
                  "creator": null,
                  "updater": null,
                  "version": 0,
                  "type": "Select",
                  "icon": "",
                  "name": "选择框组",
                  "convertClass": null,
                  "convertMethod": null,
                  "clzName": null
              },
              "code": "Select5026743585514",
              "title": "紧急程度",
              "name": "urgencyDegree",
              "formOrder": 0,
              "remark": "",
              "placeholder": "选择紧急程度",
              "cssClass": null,
              "attributes": "{\"disabled\":false,\"required\":true,\"showTitle\":true}",
              "customAttributes": "{\"optionsType\":\"Dict\",\"optionsParam\":\"urgencyDegree\",\"options\":[{\"name\":\"紧急\",\"value\":\"0\"},{\"name\":\"优先\",\"value\":\"1\"},{\"name\":\"正常\",\"value\":\"2\"}]}",
              "childrenIdSet": [],
              "children": null
          },
          "value": null,
          "childrenIdSet": null,
          "children": []
      },
      {
          "id": null,
          "sort": 1,
          "created": null,
          "updated": null,
          "creator": null,
          "updater": null,
          "version": null,
          "formId": null,
          "fieldDef": {
              "id": "23b22670-c5e4-41f4-9863-50bed0fe9954",
              "sort": 0,
              "created": "2024-03-12 19:46:07",
              "updated": "2024-03-12 19:46:07",
              "creator": "test2",
              "updater": "test2",
              "version": 0,
              "formDefId": "2516502f-3831-4ea6-84bd-cf9787c2bb41",
              "fieldType": {
                  "id": "09cc463a-4dcb-4bb3-bd9b-4d0c0e87dc51",
                  "sort": 0,
                  "created": "2024-02-29 16:36:52",
                  "updated": "2024-02-29 16:36:52",
                  "creator": null,
                  "updater": null,
                  "version": 0,
                  "type": "Select",
                  "icon": "",
                  "name": "选择框组",
                  "convertClass": null,
                  "convertMethod": null,
                  "clzName": null
              },
              "code": "Select6773243638287",
              "title": "请假类型",
              "name": "Select6773243638287",
              "formOrder": 1,
              "remark": "",
              "placeholder": "选择请假类型",
              "cssClass": null,
              "attributes": "{\"disabled\":false,\"required\":true,\"showTitle\":true}",
              "customAttributes": "{\"optionsType\":\"Dict\",\"optionsParam\":\"leaveType\",\"options\":[{\"name\":\"事假\",\"value\":\"1\"},{\"name\":\"病假\",\"value\":\"2\"},{\"name\":\"婚假\",\"value\":\"3\"}]}",
              "childrenIdSet": [],
              "children": null
          },
          "value": null,
          "childrenIdSet": null,
          "children": []
      },
      {
          "id": null,
          "sort": 2,
          "created": null,
          "updated": null,
          "creator": null,
          "updater": null,
          "version": null,
          "formId": null,
          "fieldDef": {
              "id": "58587e2b-912b-46ad-8ca6-924736f00c32",
              "sort": 0,
              "created": "2024-03-12 19:46:07",
              "updated": "2024-03-12 19:46:07",
              "creator": "test2",
              "updater": "test2",
              "version": 1,
              "formDefId": "2516502f-3831-4ea6-84bd-cf9787c2bb41",
              "fieldType": {
                  "id": "4b49ddfa-1ff6-4840-8cd6-cc5076850340",
                  "sort": 0,
                  "created": "2024-03-08 10:44:59",
                  "updated": "2024-03-08 10:44:59",
                  "creator": null,
                  "updater": null,
                  "version": 0,
                  "type": "ColumnLayout",
                  "icon": "",
                  "name": "分栏布局",
                  "convertClass": null,
                  "convertMethod": null,
                  "clzName": null
              },
              "code": "ColumnLayout7694543677146",
              "title": "开始时间分栏",
              "name": "ColumnLayout7694543677146",
              "formOrder": 2,
              "remark": "",
              "placeholder": "",
              "cssClass": null,
              "attributes": "{\"disabled\":false,\"required\":false,\"showTitle\":true,\"columnNumber\":2}",
              "customAttributes": "",
              "childrenIdSet": [
                  "64a374d9-07eb-47d8-ada6-252e59f91760",
                  "e1660c5e-d6b1-419d-a198-9589fc184e20"
              ],
              "children": [
                  {
                      "id": "e1660c5e-d6b1-419d-a198-9589fc184e20",
                      "sort": 0,
                      "created": "2024-03-12 19:46:07",
                      "updated": "2024-03-12 19:46:07",
                      "creator": "test2",
                      "updater": "test2",
                      "version": 0,
                      "formDefId": null,
                      "fieldType": {
                          "id": "0b0ed4b8-b256-48b6-8803-82b923052b18",
                          "sort": 0,
                          "created": "2024-02-29 16:36:52",
                          "updated": "2024-02-29 16:36:52",
                          "creator": null,
                          "updater": null,
                          "version": 0,
                          "type": "DatePicker",
                          "icon": "",
                          "name": "日期选择器",
                          "convertClass": null,
                          "convertMethod": null,
                          "clzName": null
                      },
                      "code": "DatePicker5605343688528",
                      "title": "开始时间",
                      "name": "DatePicker5605343688528",
                      "formOrder": 0,
                      "remark": "",
                      "placeholder": "选择开始时间",
                      "cssClass": null,
                      "attributes": "{\"disabled\":false,\"required\":true,\"showTitle\":true}",
                      "customAttributes": "",
                      "childrenIdSet": [],
                      "children": null
                  },
                  {
                      "id": "64a374d9-07eb-47d8-ada6-252e59f91760",
                      "sort": 0,
                      "created": "2024-03-12 19:46:07",
                      "updated": "2024-03-14 13:39:06",
                      "creator": "test2",
                      "updater": "test2",
                      "version": 1,
                      "formDefId": null,
                      "fieldType": {
                          "id": "09cc463a-4dcb-4bb3-bd9b-4d0c0e87dc51",
                          "sort": 0,
                          "created": "2024-02-29 16:36:52",
                          "updated": "2024-02-29 16:36:52",
                          "creator": null,
                          "updater": null,
                          "version": 0,
                          "type": "Select",
                          "icon": "",
                          "name": "选择框组",
                          "convertClass": null,
                          "convertMethod": null,
                          "clzName": null
                      },
                      "code": "Select6836743694471",
                      "title": "开始时段",
                      "name": "Select6836743694471",
                      "formOrder": 1,
                      "remark": "",
                      "placeholder": "",
                      "cssClass": null,
                      "attributes": "{\"disabled\":false,\"required\":true,\"showTitle\":false}",
                      "customAttributes": "{\"optionsType\":\"Static\",\"options\":[{\"label\":\"上午\",\"_value\":\"1\",\"id\":\"0\"},{\"label\":\"下午\",\"_value\":\"2\",\"id\":\"1\"}]}",
                      "childrenIdSet": [],
                      "children": null
                  }
              ]
          },
          "value": null,
          "childrenIdSet": null,
          "children": [
              {
                  "id": null,
                  "sort": 0,
                  "created": null,
                  "updated": null,
                  "creator": null,
                  "updater": null,
                  "version": null,
                  "formId": null,
                  "fieldDef": {
                      "id": "e1660c5e-d6b1-419d-a198-9589fc184e20",
                      "sort": 0,
                      "created": "2024-03-12 19:46:07",
                      "updated": "2024-03-12 19:46:07",
                      "creator": "test2",
                      "updater": "test2",
                      "version": 0,
                      "formDefId": null,
                      "fieldType": {
                          "id": "0b0ed4b8-b256-48b6-8803-82b923052b18",
                          "sort": 0,
                          "created": "2024-02-29 16:36:52",
                          "updated": "2024-02-29 16:36:52",
                          "creator": null,
                          "updater": null,
                          "version": 0,
                          "type": "DatePicker",
                          "icon": "",
                          "name": "日期选择器",
                          "convertClass": null,
                          "convertMethod": null,
                          "clzName": null
                      },
                      "code": "DatePicker5605343688528",
                      "title": "开始时间",
                      "name": "DatePicker5605343688528",
                      "formOrder": 0,
                      "remark": "",
                      "placeholder": "选择开始时间",
                      "cssClass": null,
                      "attributes": "{\"disabled\":false,\"required\":true,\"showTitle\":true}",
                      "customAttributes": "",
                      "childrenIdSet": [],
                      "children": null
                  },
                  "value": null,
                  "childrenIdSet": null,
                  "children": []
              },
              {
                  "id": null,
                  "sort": 1,
                  "created": null,
                  "updated": null,
                  "creator": null,
                  "updater": null,
                  "version": null,
                  "formId": null,
                  "fieldDef": {
                      "id": "64a374d9-07eb-47d8-ada6-252e59f91760",
                      "sort": 0,
                      "created": "2024-03-12 19:46:07",
                      "updated": "2024-03-14 13:39:06",
                      "creator": "test2",
                      "updater": "test2",
                      "version": 1,
                      "formDefId": null,
                      "fieldType": {
                          "id": "09cc463a-4dcb-4bb3-bd9b-4d0c0e87dc51",
                          "sort": 0,
                          "created": "2024-02-29 16:36:52",
                          "updated": "2024-02-29 16:36:52",
                          "creator": null,
                          "updater": null,
                          "version": 0,
                          "type": "Select",
                          "icon": "",
                          "name": "选择框组",
                          "convertClass": null,
                          "convertMethod": null,
                          "clzName": null
                      },
                      "code": "Select6836743694471",
                      "title": "开始时段",
                      "name": "Select6836743694471",
                      "formOrder": 1,
                      "remark": "",
                      "placeholder": "",
                      "cssClass": null,
                      "attributes": "{\"disabled\":false,\"required\":true,\"showTitle\":false}",
                      "customAttributes": "{\"optionsType\":\"Static\",\"options\":[{\"label\":\"上午\",\"_value\":\"1\",\"id\":\"0\"},{\"label\":\"下午\",\"_value\":\"2\",\"id\":\"1\"}]}",
                      "childrenIdSet": [],
                      "children": null
                  },
                  "value": null,
                  "childrenIdSet": null,
                  "children": []
              }
          ]
      },
      {
          "id": null,
          "sort": 3,
          "created": null,
          "updated": null,
          "creator": null,
          "updater": null,
          "version": null,
          "formId": null,
          "fieldDef": {
              "id": "3b442973-8d49-4ae8-a936-8453f798053b",
              "sort": 0,
              "created": "2024-03-12 19:46:07",
              "updated": "2024-03-12 19:46:08",
              "creator": "test2",
              "updater": "test2",
              "version": 1,
              "formDefId": "2516502f-3831-4ea6-84bd-cf9787c2bb41",
              "fieldType": {
                  "id": "4b49ddfa-1ff6-4840-8cd6-cc5076850340",
                  "sort": 0,
                  "created": "2024-03-08 10:44:59",
                  "updated": "2024-03-08 10:44:59",
                  "creator": null,
                  "updater": null,
                  "version": 0,
                  "type": "ColumnLayout",
                  "icon": "",
                  "name": "分栏布局",
                  "convertClass": null,
                  "convertMethod": null,
                  "clzName": null
              },
              "code": "ColumnLayout4888343768615",
              "title": "结束时间分栏",
              "name": "ColumnLayout4888343768615",
              "formOrder": 3,
              "remark": "",
              "placeholder": "",
              "cssClass": null,
              "attributes": "{\"disabled\":false,\"required\":false,\"showTitle\":true,\"columnNumber\":2}",
              "customAttributes": "",
              "childrenIdSet": [
                  "caae1019-35f1-4767-9121-316983117a38",
                  "186b9b2c-461a-428b-80a0-cfe35c2f4231"
              ],
              "children": [
                  {
                      "id": "caae1019-35f1-4767-9121-316983117a38",
                      "sort": 0,
                      "created": "2024-03-12 19:46:07",
                      "updated": "2024-03-12 19:46:07",
                      "creator": "test2",
                      "updater": "test2",
                      "version": 0,
                      "formDefId": null,
                      "fieldType": {
                          "id": "0b0ed4b8-b256-48b6-8803-82b923052b18",
                          "sort": 0,
                          "created": "2024-02-29 16:36:52",
                          "updated": "2024-02-29 16:36:52",
                          "creator": null,
                          "updater": null,
                          "version": 0,
                          "type": "DatePicker",
                          "icon": "",
                          "name": "日期选择器",
                          "convertClass": null,
                          "convertMethod": null,
                          "clzName": null
                      },
                      "code": "DatePicker8844943792088",
                      "title": "结束时间",
                      "name": "DatePicker8844943792088",
                      "formOrder": 0,
                      "remark": "",
                      "placeholder": "选择结束时间",
                      "cssClass": null,
                      "attributes": "{\"disabled\":false,\"required\":true,\"showTitle\":true}",
                      "customAttributes": "",
                      "childrenIdSet": [],
                      "children": null
                  },
                  {
                      "id": "186b9b2c-461a-428b-80a0-cfe35c2f4231",
                      "sort": 0,
                      "created": "2024-03-12 19:46:07",
                      "updated": "2024-03-14 13:39:06",
                      "creator": "test2",
                      "updater": "test2",
                      "version": 1,
                      "formDefId": null,
                      "fieldType": {
                          "id": "09cc463a-4dcb-4bb3-bd9b-4d0c0e87dc51",
                          "sort": 0,
                          "created": "2024-02-29 16:36:52",
                          "updated": "2024-02-29 16:36:52",
                          "creator": null,
                          "updater": null,
                          "version": 0,
                          "type": "Select",
                          "icon": "",
                          "name": "选择框组",
                          "convertClass": null,
                          "convertMethod": null,
                          "clzName": null
                      },
                      "code": "Select9494043795152",
                      "title": "结束时段",
                      "name": "Select9494043795152",
                      "formOrder": 1,
                      "remark": "",
                      "placeholder": "",
                      "cssClass": null,
                      "attributes": "{\"disabled\":false,\"required\":true,\"showTitle\":false}",
                      "customAttributes": "{\"optionsType\":\"Static\",\"options\":[{\"label\":\"上午\",\"_value\":\"1\",\"id\":\"0\"},{\"label\":\"下午\",\"_value\":\"2\",\"id\":\"1\"}]}",
                      "childrenIdSet": [],
                      "children": null
                  }
              ]
          },
          "value": null,
          "childrenIdSet": null,
          "children": [
              {
                  "id": null,
                  "sort": 0,
                  "created": null,
                  "updated": null,
                  "creator": null,
                  "updater": null,
                  "version": null,
                  "formId": null,
                  "fieldDef": {
                      "id": "caae1019-35f1-4767-9121-316983117a38",
                      "sort": 0,
                      "created": "2024-03-12 19:46:07",
                      "updated": "2024-03-12 19:46:07",
                      "creator": "test2",
                      "updater": "test2",
                      "version": 0,
                      "formDefId": null,
                      "fieldType": {
                          "id": "0b0ed4b8-b256-48b6-8803-82b923052b18",
                          "sort": 0,
                          "created": "2024-02-29 16:36:52",
                          "updated": "2024-02-29 16:36:52",
                          "creator": null,
                          "updater": null,
                          "version": 0,
                          "type": "DatePicker",
                          "icon": "",
                          "name": "日期选择器",
                          "convertClass": null,
                          "convertMethod": null,
                          "clzName": null
                      },
                      "code": "DatePicker8844943792088",
                      "title": "结束时间",
                      "name": "DatePicker8844943792088",
                      "formOrder": 0,
                      "remark": "",
                      "placeholder": "选择结束时间",
                      "cssClass": null,
                      "attributes": "{\"disabled\":false,\"required\":true,\"showTitle\":true}",
                      "customAttributes": "",
                      "childrenIdSet": [],
                      "children": null
                  },
                  "value": null,
                  "childrenIdSet": null,
                  "children": []
              },
              {
                  "id": null,
                  "sort": 1,
                  "created": null,
                  "updated": null,
                  "creator": null,
                  "updater": null,
                  "version": null,
                  "formId": null,
                  "fieldDef": {
                      "id": "186b9b2c-461a-428b-80a0-cfe35c2f4231",
                      "sort": 0,
                      "created": "2024-03-12 19:46:07",
                      "updated": "2024-03-14 13:39:06",
                      "creator": "test2",
                      "updater": "test2",
                      "version": 1,
                      "formDefId": null,
                      "fieldType": {
                          "id": "09cc463a-4dcb-4bb3-bd9b-4d0c0e87dc51",
                          "sort": 0,
                          "created": "2024-02-29 16:36:52",
                          "updated": "2024-02-29 16:36:52",
                          "creator": null,
                          "updater": null,
                          "version": 0,
                          "type": "Select",
                          "icon": "",
                          "name": "选择框组",
                          "convertClass": null,
                          "convertMethod": null,
                          "clzName": null
                      },
                      "code": "Select9494043795152",
                      "title": "结束时段",
                      "name": "Select9494043795152",
                      "formOrder": 1,
                      "remark": "",
                      "placeholder": "",
                      "cssClass": null,
                      "attributes": "{\"disabled\":false,\"required\":true,\"showTitle\":false}",
                      "customAttributes": "{\"optionsType\":\"Static\",\"options\":[{\"label\":\"上午\",\"_value\":\"1\",\"id\":\"0\"},{\"label\":\"下午\",\"_value\":\"2\",\"id\":\"1\"}]}",
                      "childrenIdSet": [],
                      "children": null
                  },
                  "value": null,
                  "childrenIdSet": null,
                  "children": []
              }
          ]
      },
      {
          "id": null,
          "sort": 4,
          "created": null,
          "updated": null,
          "creator": null,
          "updater": null,
          "version": null,
          "formId": null,
          "fieldDef": {
              "id": "543cba3a-8f55-453c-84bc-863d85c75252",
              "sort": 0,
              "created": "2024-03-12 19:46:08",
              "updated": "2024-03-12 19:46:08",
              "creator": "test2",
              "updater": "test2",
              "version": 0,
              "formDefId": "2516502f-3831-4ea6-84bd-cf9787c2bb41",
              "fieldType": {
                  "id": "82b464d8-d628-482a-9ac3-444224f579bf",
                  "sort": 0,
                  "created": "2024-02-29 16:36:52",
                  "updated": "2024-02-29 16:36:52",
                  "creator": null,
                  "updater": null,
                  "version": 0,
                  "type": "Number",
                  "icon": "",
                  "name": "数字",
                  "convertClass": null,
                  "convertMethod": null,
                  "clzName": null
              },
              "code": "Number1434643833362",
              "title": "请假时长",
              "name": "Number1434643833362",
              "formOrder": 4,
              "remark": "",
              "placeholder": "输入请假时长",
              "cssClass": null,
              "attributes": "{\"disabled\":false,\"required\":true,\"showTitle\":true}",
              "customAttributes": "",
              "childrenIdSet": [],
              "children": null
          },
          "value": null,
          "childrenIdSet": null,
          "children": []
      },
      {
          "id": null,
          "sort": 5,
          "created": null,
          "updated": null,
          "creator": null,
          "updater": null,
          "version": null,
          "formId": null,
          "fieldDef": {
              "id": "f0343bd7-234a-42d7-9c63-3e084db759ef",
              "sort": 0,
              "created": "2024-03-12 19:46:08",
              "updated": "2024-03-12 19:46:08",
              "creator": "test2",
              "updater": "test2",
              "version": 0,
              "formDefId": "2516502f-3831-4ea6-84bd-cf9787c2bb41",
              "fieldType": {
                  "id": "d238c6c2-80a0-46a5-94fa-3d5b0386a5e1",
                  "sort": 0,
                  "created": "2024-02-29 16:36:52",
                  "updated": "2024-02-29 16:36:52",
                  "creator": null,
                  "updater": null,
                  "version": 0,
                  "type": "TextArea",
                  "icon": "",
                  "name": "多行文本",
                  "convertClass": null,
                  "convertMethod": null,
                  "clzName": null
              },
              "code": "TextArea3538443857118",
              "title": "请假事由",
              "name": "TextArea3538443857118",
              "formOrder": 5,
              "remark": "",
              "placeholder": "请输入",
              "cssClass": null,
              "attributes": "{\"disabled\":false,\"required\":true,\"showTitle\":true}",
              "customAttributes": "",
              "childrenIdSet": [],
              "children": null
          },
          "value": null,
          "childrenIdSet": null,
          "children": []
      },
      {
          "id": null,
          "sort": 6,
          "created": null,
          "updated": null,
          "creator": null,
          "updater": null,
          "version": null,
          "formId": null,
          "fieldDef": {
              "id": "d904970d-b20c-4126-9974-07d7301bd908",
              "sort": 0,
              "created": "2024-03-12 19:46:08",
              "updated": "2024-03-12 19:46:08",
              "creator": "test2",
              "updater": "test2",
              "version": 0,
              "formDefId": "2516502f-3831-4ea6-84bd-cf9787c2bb41",
              "fieldType": {
                  "id": "022a83ee-10e6-46ed-993c-0aab18893e90",
                  "sort": 0,
                  "created": "2024-03-01 09:28:11",
                  "updated": "2024-03-01 09:28:11",
                  "creator": null,
                  "updater": null,
                  "version": 0,
                  "type": "Uploader",
                  "icon": "",
                  "name": "上传组件",
                  "convertClass": null,
                  "convertMethod": null,
                  "clzName": null
              },
              "code": "Uploader4433143866810",
              "title": "说明附件",
              "name": "Uploader4433143866810",
              "formOrder": 6,
              "remark": "",
              "placeholder": "",
              "cssClass": null,
              "attributes": "{\"disabled\":false,\"required\":false,\"showTitle\":true}",
              "customAttributes": "",
              "childrenIdSet": [],
              "children": null
          },
          "value": null,
          "childrenIdSet": null,
          "children": []
      }
  ],
  "formDef": null
}


// 页面主体
export default function ApplyAdd({ navigation, route }) {
  const [formData,setFormData] = useState({})
  // 完成递交后返回的路由名称
  const [backPath, setBackPath] = useState('');

  /**
   * 动态表单start
   */
  const DynamicComponentRef = useRef(null);
  const [componentUrl, setComponentUrl] = useState(null); //动态表单名称


  const [processDetail, setProcessDetail] = useState({}); //表单详情
  const [processDefRecord, setProcessDefRecord] = useState([]); //审批流
  const [pageState, setPageState] = useState({
    title: '新增申请',
    backPath: '-1',
    draftVisible: false,
    draftId: '',
    loading: false,
    spinning: false,
    itemTitleVisible: true,
  }); //进入页面时的数据

  // 提交表单数据
  const [formState, setFormState] = useState({
    form: {
      processId: '',
      processDefKey: '',
      deployId: '',
      itemTitle: '',
      category: '',
      urgencyDegree: undefined,
      processDefId: '',
      processVars: {},
      files: '',//附件
    },
    defRecord: [],
  });

  /**
   * 删除审批用户
   */
  const handleDeleteUser = (nodeKey, id) => {
    let processData = JSON.parse(JSON.stringify(processDefRecord));

    const defRecord = processData.find(item => item.nodeKey == nodeKey);
    defRecord.selectUsers = defRecord.selectUsers.filter(
      item => item.id !== id,
    );

    setProcessDefRecord([...processData]);
  };

// 根据processFormDefId获取form相关数据
  const fetchFormData = async(processFormDefId)=>{
    const res = await dynamicFromInfo(processFormDefId,undefined);

    if(res && res.data.data){
      setFormData(res.data.data)
    }else{
      Toast.error('请求动态表单数据出错')
    }
   
  }

  /**
   * 请求流程数据
   */
  const fetchProcess = async category => {
    const process = await getProcess(category);
    if (process.data.success) {
      setProcessDetail(process.data.data);
      const { id, processDefKey, deployId, category, processDefId } =
        process.data.data;
      let formStateForm = {
        ...formState.form,
        processId: id,
        processDefKey,
        deployId,
        category,
        processDefId,
      };
      setFormState({
        ...formState,
        form: { ...formStateForm },
      });

      // 获取异步组件名称
      // getStartForm(process.data.data.id).then(res => {
      //   if (res.data.success) {
      //     setComponentUrl(res.data.data.mobileComponentPath)
      //   } else {
      //     Toast.error(res.data.msg)
      //   }
      // })

      // 获取审批流
      console.log(JSON.stringify(process.data.data));
      if (process.data.data.id) {
        
        fetchFormData(process.data.data.processFormDefId)
        fetchProcessDefRecord(process.data.data.id);
        fetchProcessListeners(process.data.data.id);

      }
    } else {
      Toast.error(process.data.msg)
    }
  };

  /**
   * 拿到流程时处理数据
   */
  const handleProcess = () => {
    processDefRecord.forEach(item => {
      if (item.assigneeKey && item.selectUsers && item.selectUsers.length > 0) {
        // 如果有assigneeKey，则需要放到流程变量里（不需要动态渲染，所以不用setFormState）
        if (item.multiApprovals) {
          formState.form.processVars[item.assigneeKey] = item.selectUsers.map(
            user => user.id,
          );
        } else {
          formState.form.processVars[item.assigneeKey] =
            item.selectUsers.map(user => user.id)[0] || '';
        }
      }
    });
  };

  /**
   * 请求审批流程
   */
  const fetchProcessDefRecord = async id => {
    const processDefRecordRes = await getProcessDefRecord(id);
    if (processDefRecordRes.data.success) {
      // console.log('流程数据：',JSON.stringify([...processDefRecordRes.data.data]))
      if(processDefRecordRes.data.data.length){
        processDefRecordRes.data.data.forEach(item=>{
          item.selectUsers =item.selectUsers || []
        })
      }
      setProcessDefRecord([...processDefRecordRes.data.data]);
      // 处理审批流程初始化数据
      handleProcess();
    } else {
      Toast.error(processDefRecordRes.data.msg)
    }
  };

  const [processBusListenerMap,setProcessBusListenerMap]=useState({})
  /**
   * 获得流程监听数据
   * @param id
   */
  const fetchProcessListeners = async (id) => {
    console.log('传参id',id);
    const res = await getProcessBusListener(id);
    if (res.data.success) {
      setProcessBusListenerMap(res.data.data)
    }
  };

  /**
   * 校验流程审批
   */
  const validateProcess = () => {
    processDefRecord.forEach(item => {

      if (!item.needChange && formState.assignNull) {
        return
      }
      if (!item.selectUsers || item.selectUsers.length === 0) {
          throw new Error(`请选择${item.name}的审批用户`);
      }
    });
  };

  /**
   * 提交整个表单
   */
  const handleSubmit = async () => {

    // 隐藏键盘
    Keyboard.dismiss(); 
    // 如果不需要填写itemTitle且有returnTitle方法
    handleProcess();
    // 处理异步数据
    let dynamicComponentForm =  DynamicComponentRef.current.returnData()
    // 如果返回的是false
    if (dynamicComponentForm == false) {
      return false
    }


    let form =  DynamicComponentRef.current.returnForm()

    // 先调取formLink接口拿到formId
  let processFormId;
  console.log('提交前的请求参数',JSON.stringify(form));
  const formLinkData = await formLink(form);
  if (formLinkData.data.success) {
    processFormId = formLinkData.data.data.id;
  } else {
    Toast.error(formLinkData.data.msg)
    return false;
  }

    // 校验审批流程
    let pass = true;
    try {
      validateProcess();
    } catch (e) {
      Toast.error(e.message || '请检查数据！')

      pass = false;
    }

    // 紧急程度必填
    const { category, urgencyDegree } = formState.form;
    // if(!urgencyDegree){
    //   Toast.error('请选择紧急程度！')

    //   pass = false;
    // }

    if (!pass) {
      pageState.loading = false;
      return;
    }

    const req = {
      ...formState.form,
      processVars: {
        ...formState.form.processVars,
        ...dynamicComponentForm,//动态组件数据
        processFormId,
        category,
        files: formState.form.files,
        ...processBusListenerMap,
      },
      defRecord: processDefRecord,
      urgencyDegree:dynamicComponentForm.urgencyDegree,
    };
    console.log('请求的数据',JSON.stringify(req));
    let res = await initiateProcess(req);

    if (res.data.success) {
      Toast.info('操作成功');
      navigation.navigate('ApplyInfo', {
        id: res.data.data.id,
        taskId: res.data.data.taskId,
        backPath: 'Home',
        showBtns: ['refuse', 'agree','revoke','urging','initiateAgain'],
        pageType:'detail',
      })
    } else {
      Alert.alert('提示', res.data.msg, [
        {
          text: '确定',
          onPress: () => { },
          style: 'default',
        },
      ]);
    }
  };



  // 当前点击新增用户时，这一级的nodeKey，用于选择用户回来方便查找
  const [nodeKey, setNodeKey] = useState('');
  /**
   * 点击新增用户按钮时，设置当前的nodeKey
   */
  const handleAddUser = nodeKey => {
    setNodeKey(nodeKey);
  };

  /**
   * 选择回来的人员数据进行处理
   */
  const handleSelectUser = userList => {
    const defRecord = processDefRecord.find(item => item.nodeKey == nodeKey);
    userList.forEach(user => {
      // 可能不是数组
      if (!defRecord.selectUsers) {
        defRecord.selectUsers = []
      }
      // 去重
      if (
        !defRecord.selectUsers.find(item => {
          return item.id == user.id;
        })
      ) {
        defRecord.selectUsers.push({
          id: user.id,
          user: {
            name: user.title,
            id: user.id,
            avatar: user.avatar
          },
        });
      }
    });
    // 动态更新上选择的用户
    setProcessDefRecord([
      ...processDefRecord.map(item => {
        if (item.nodeKey == nodeKey) {
          return {
            ...defRecord,
          };
        } else {
          return item;
        }
      }),
    ]);

    // 如果有assigneeKey，则需要放到流程变量里
    if (defRecord.assigneeKey) {
      if (defRecord.multiApprovals) {
        formState.form.processVars[defRecord.assigneeKey] =
          defRecord.selectUsers.map(user => user.id);
      } else {
        formState.form.processVars[defRecord.assigneeKey] =
          defRecord.selectUsers.map(user => user.id)[0] || '';
      }
    }
  };

  // 字典
  const [DictOptions, setDictOptions] = useState({
    urgencyDegreeDict: [

    ],
  });

  /**
* 初始化页面，根据路由参数请求处理数据
*/
  const initDict = async () => {
    const dictValueList = await getDictValueList(['urgencyDegree'])
    dictValueList['urgencyDegree'].forEach(item => {
      item.label = item.name
    })
    setDictOptions({
      ...DictOptions,
      urgencyDegreeDict: dictValueList['urgencyDegree']
    })
  }

  /**
 * 初始化页面，根据路由参数请求处理数据
 */
  const init = async () => {
    setBackPath(route.params.backPath)
    let title = route.params.title || '新增申请';
    let backPath = route.params.backPath || '-1';

    setPageState({
      ...pageState,
      title,
      backPath,
    });
    // 动态的设置一下title的展示
    navigation.setOptions({ title });
    if (route.params.category) {
      // 获取详情
      await fetchProcess(route.params.category);
      // 获取字典
      initDict()
    }
  };


  useEffect(() => {
    // const timerId = setInterval(() => {
    //   let result;
    //   if (
    //     DynamicComponentRef.current &&
    //     DynamicComponentRef.current.toInitData
    //   ) {
    //     result = DynamicComponentRef.current.toInitData(
    //       processDetail.processVars ? processDetail.processVars : { createTime: new Date().getTime(), duration: 0 },
    //       'add',
    //     );

    //     if (result) {
    //       clearInterval(timerId);
    //     }
    //   }
    // }, 10);
    // return () => {
    //   clearInterval(timerId);
    // };
  }, [componentUrl]);

  /**
   * 选择人员返回页面时，获取人员数据
   */
  useEffect(() => {
    // 如果是从选择人员页面返回
    if (route.params.from == 'SelectPersonnelCommon' || route.params.from == 'SelectPersonnelCommonSearch') {
      handleSelectUser(route.params.data.userList);
    }
  }, [route.params]);

  useEffect(() => {
    // 页面初始化
    init();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={(flex = 1)}>
        {/* 表单start */}
        {/* <KeyboardAvoidingView behavior='padding'  style={{ flex: 1 }}> */}

        <View style={{ paddingBottom: 100, minHeight: Dimensions.get('window').height * 0.8 }}>
          {/* 紧急程度 */}
          {/* <FormSelectItem
            data={formState.form.urgencyDegree}
            items={DictOptions.urgencyDegreeDict}
            label="紧急程度"
            type="select"
            require={true}
            spliteLine={true}
            onChangeText={(text) => { setFormState({ ...formState, form: { ...formState.form, urgencyDegree: text } }) }}

          /> */}
          {/* 动态组件 */}
          {/* <LeaveApplication/> */}
          <FormUse ref={DynamicComponentRef} processVars={processDetail.processVars || {}} formConfig={formData} route={route} address={componentUrl} />
          {/* <DynamicComponentLoader ref={DynamicComponentRef} formConfig={formData} route={route} address={componentUrl} /> */}


          {/* 说明附件 */}

          {/* <UploadFileView onSuccess={(val) => {
            let files = val.map(e => { return e.file });

            setFormState({ ...formState, form: { ...formState.form, files: JSON.stringify(files) } })
          }}></UploadFileView> */}

          {/* 审批流 */}
          <ApprovalProcess
            from={'ApplyAdd'}
            handleAddUser={handleAddUser}
            handleDeleteUser={handleDeleteUser}
            processDefRecord={processDefRecord}></ApprovalProcess>
        </View>
        {/* </KeyboardAvoidingView> */}


        {/* 表单end */}
      </ScrollView>
      {/* 提交按钮 */}
      <SafeAreaView style={{ backgroundColor: 'white' }} edges={['bottom']}>


        <View style={styleSubmitButton.container}>
          <TouchableOpacity
            style={styleSubmitButton.button}
            onPress={() => handleSubmit()}>
            <Text style={styleSubmitButton.buttonText}>提交</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styleSubmitButton = StyleSheet.create({
  container: {
    // position: 'absolute',
    // bottom: 0,
    // left: 0,
    // right: 0,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    // shadowColor: 'black',
    // shadowOffset: {
    //   width: 0,
    //   height: 6,
    // },
    shadowOpacity: 0.1,
    // shadowRadius: 5,
    elevation: 5,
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
});
