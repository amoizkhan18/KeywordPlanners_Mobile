import React from 'react'
import {Provider} from 'react-native-paper'
import {NavigationContainer} from '@react-navigation/native'
import {createStackNavigator} from '@react-navigation/stack'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {theme} from './src/core/theme'
import {useFonts} from "expo-font";
import {Image, TouchableOpacity} from "react-native";
import EntypoIcon from "react-native-vector-icons/Entypo";
import MaterialIconsIcon from "react-native-vector-icons/MaterialIcons";
import FontAwesomeIcon from "react-native-vector-icons/FontAwesome";

import {
    StartScreen,
    LoginScreen,
    RegisterScreen,
    ResetPasswordScreen,
    Dashboard,
    CustomerSupport,
    KpPro,
    CompetitorAnalysis,
    SearchVolume
} from './src/screens';

const Stack = createStackNavigator()
const Tab = createBottomTabNavigator()

const ScreenHeaderBtn = ({iconUrl, dimension, handlePress}) => {
    return (
        <TouchableOpacity style={styles.btnContainer} onPress={handlePress}>
            <Image
                source={iconUrl}
                resizeMode='cover'
                style={styles.btnImg(dimension)}
            />
        </TouchableOpacity>
    );
};

const DashboardTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={({route}) => ({
                headerMode: 'screen',
                headerShown: false,
                tabBarIcon: ({color, size}) => {
                    let iconName;
                    if (route.name === 'Home') {
                        iconName = 'home';
                        return <EntypoIcon name={iconName} size={40} color={color}/>;
                    } else if (route.name === 'Home') {
                        iconName = 'user';
                        return <MaterialIconsIcon name={iconName} size={40} color={color}/>
                    } else if (route.name === 'Customer-Support') {
                        iconName = 'user';
                        return <EntypoIcon name={iconName} size={40} color={color}/>;
                    } else if (route.name === 'KP-Pro') {
                        iconName = 'user';
                        return <EntypoIcon name={iconName} size={40} color={color}/>;
                    } else if (route.name === 'Competitor-Analysis') {
                        iconName = 'user';
                        return <EntypoIcon name={iconName} size={40} color={color}/>;
                    } else if (route.name === 'Search-Volume') {
                        iconName = 'user';
                        return <FontAwesomeIcon name={iconName} size={40} color={color}/>
                    }
                },
                tabBarStyle: {
                    backgroundColor: "rgba(89,88,185,1)",
                    height: 60
                },
                tabBarActiveTintColor: "rgb(255,255,255)",
                tabBarInactiveTintColor: "rgb(208,208,208)",
                tabBarLabelStyle: {
                    display: "none"
                }
            })}
        >
            <Tab.Screen name="Home" component={Dashboard}/>
            <Tab.Screen name="Customer-Support" component={CustomerSupport}/>
            <Tab.Screen name="KP-Pro" component={KpPro}/>
            <Tab.Screen name="Competitor-Analysis" component={CompetitorAnalysis}/>
            <Tab.Screen name="Search-Volume" component={SearchVolume}/>

        </Tab.Navigator>
    );
};

export default function App() {
    const [fontsLoaded, fontError] = useFonts({
        RobotoBold: require("./src/assets/fonts/Roboto-Bold.ttf"),
        RobotoMedium: require("./src/assets/fonts/Roboto-Medium.ttf"),
        RobotoRegular: require("./src/assets/fonts/Roboto-Regular.ttf"),
        AcuminVariableConcept: require("./src/assets/fonts/Acumin Variable Concept.ttf"),
        Helvetica: require("./src/assets/fonts/Helvetica.ttf"),
        HelveticaRegular: require("./src/assets/fonts/Helvetica Regular.ttf"),
        MSGothic: require("./src/assets/fonts/MS Gothic.ttf"),
        RobotoBlack: require("./src/assets/fonts/Roboto-Black.ttf"),
        RobotoBlackItalic: require("./src/assets/fonts/Roboto-BlackItalic.ttf"),
        RobotoBoldItalic: require("./src/assets/fonts/Roboto-BoldItalic.ttf"),
        RobotoItalic: require("./src/assets/fonts/Roboto-Italic.ttf"),
        RobotoLight: require("./src/assets/fonts/Roboto-Light.ttf"),
        RobotoLightItalic: require("./src/assets/fonts/Roboto-LightItalic.ttf"),
        RobotoMediumItalic: require("./src/assets/fonts/Roboto-MediumItalic.ttf"),
        RobotoThin: require("./src/assets/fonts/Roboto-Thin.ttf"),
        RobotoThinItalic: require("./src/assets/fonts/Roboto-ThinItalic.ttf")
    });

    if (!fontsLoaded && !fontError) {
        return null;
    }

    return (
        <Provider theme={theme}>
            <NavigationContainer>
                <Stack.Navigator
                    initialRouteName="StartScreen"
                    screenOptions={{
                        headerMode: 'screen',
                        headerShown: false,
                    }}
                >
                    <Stack.Screen name="StartScreen" component={StartScreen}/>
                    <Stack.Screen name="LoginScreen" component={LoginScreen}/>
                    <Stack.Screen name="RegisterScreen" component={RegisterScreen}/>
                    <Stack.Screen name="Dashboard" component={DashboardTabs}/>
                    <Stack.Screen
                        name="ResetPasswordScreen"
                        component={ResetPasswordScreen}
                    />
                </Stack.Navigator>
            </NavigationContainer>
        </Provider>
    )
}
