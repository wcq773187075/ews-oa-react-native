import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import PartyTab from './PartyTab';
import MoralEducationTab from './MoralEducationTab';
import TeachTab from './TeachTab';
import TeacherTab from './TeacherTab';
import SecureTab from './SecureTab';
import GeneralAffairsTab from './GeneralAffairsTab';


const Tab = createMaterialTopTabNavigator();

export default function HomeMaterialTabs() {
    return (
        <Tab.Navigator>
            <Tab.Screen name="党务" component={PartyTab} />
            <Tab.Screen name="德育" component={MoralEducationTab} />
            <Tab.Screen name="教学" component={TeachTab} />
            <Tab.Screen name="教师" component={TeacherTab} />
            <Tab.Screen name="安全" component={SecureTab} />
            <Tab.Screen name="总务" component={GeneralAffairsTab} />
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({})