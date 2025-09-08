import React from 'react';
import Background from '../components/Background';
import Header from '../components/Header';
import { Button } from '@rneui/themed';
import {
    ScrollView,
    StyleSheet,
    View
} from "react-native";
import Icon from 'react-native-vector-icons/FontAwesome';
import {LinearGradient as ExpoLinearGradient} from "expo-linear-gradient";
import {Input} from "@rneui/themed";
import {Avatar} from "@rneui/base";

export default function StartScreen({navigation}) {
    return (
        <Background>
            <ExpoLinearGradient
                start={[0, 1]}
                end={[1, 0]}
                colors={['rgb(230 90 53)', 'hsla(39,100%,68%,1)']}
            />
            <Header/>
            <View style={styles.scrollArea}>
                <ScrollView
                    horizontal={false}
                    contentContainerStyle={styles.scrollArea_contentContainerStyle}
                >

                    <View style={styles.avatarContainer}>
                        <Avatar
                            size={74}
                            rounded
                            source={require("../assets/images/kemal.jpg")}
                        />
                    </View>
                    <Input
                        label="First Name"
                        leftIcon={
                            <Icon
                                name='user'
                                color='black'
                            />
                        }
                        placeholder={"Enter First Name"}
                    />
                    <Input
                        label="Last Name"
                        leftIcon={
                            <Icon
                                name='user'
                                color='black'
                            />
                        }
                        placeholder={"Enter Last Name"}
                    />
                    <Input
                        label="Email"
                        leftIcon={
                            <Icon
                                name='user'
                                color='black'
                            />
                        }
                        placeholder={"Enter Email Address"}
                    />
                    <Input
                        label="Password"
                        leftIcon={
                            <Icon
                                name='user'
                                color='black'
                            />
                        }
                        placeholder={"Enter Password"}
                        secureTextEntry
                    />
                    <Input
                        label="Confirm Password"
                        leftIcon={
                            <Icon
                                name='user'
                                color='black'
                            />
                        }
                        placeholder={"Enter Confirm Password"}
                        secureTextEntry
                    />
                    <View style={styles.submitBtnsContainer}>
                        <Button
                            ViewComponent={ExpoLinearGradient} // Don't forget this!
                            linearGradientProps={{
                                colors: ["#FF9800", "#F44336"],
                                start: { x: 0, y: 0.5 },
                                end: { x: 1, y: 0.5 },
                            }}
                            buttonStyle={{
                                borderColor: 'white',
                                borderRadius: 30,
                                padding: 12,
                                margin: 6,
                                width: 170
                            }}
                        >
                            Sign Up
                        </Button>
                        <Button
                            ViewComponent={ExpoLinearGradient} // Don't forget this!
                            linearGradientProps={{
                                colors: ["#FF9800", "#F44336"],
                                start: { x: 0, y: 0.5 },
                                end: { x: 1, y: 0.5 },
                            }}
                            buttonStyle={{
                                borderColor: 'white',
                                borderRadius: 30,
                                padding: 12,
                                margin: 6
                            }}
                        >
                            Forgot your password?
                        </Button>
                    </View>
                </ScrollView>
            </View>
        </Background>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        borderWidth: 1,
        borderColor: "#000000"
    },
    avatarContainer: {
        display: "flex",
        alignItems: "center",
        margin: 8
    },
    rect: {
        width: 375,
        height: 783,
        backgroundColor: "#E6E6E6",
        marginTop: 29,
        marginLeft: -1
    },
    header: {
        height: 197,
        width: 375,
        marginTop: 2
    },
    scrollArea: {
        position: "absolute",
        top: 190,
        width: "100%",
        height: 430,
        borderTopLeftRadius: 75,
        borderTopRightRadius: 75,
        backgroundColor: "rgba(255,255,255,1)"
    },
    scrollArea_contentContainerStyle: {
        height: 635,
        width: "100%",
        paddingRight: 32,
        paddingLeft: 32,
        paddingTop: 8
    },
    image: {
        width: 106,
        height: 108,
        borderWidth: 0,
        borderColor: "#000000",
        borderRadius: 39,
        marginTop: 19,
        alignSelf: "center"
    },
    firstName: {
        fontFamily: "roboto-regular",
        color: "#121212",
        height: 59,
        width: 252,
        borderWidth: 1,
        borderColor: "#000000",
        marginTop: 76,
        marginLeft: 56
    },
    lastName: {
        fontFamily: "roboto-regular",
        color: "#121212",
        height: 59,
        width: 252,
        borderWidth: 1,
        borderColor: "#000000",
        marginTop: 18,
        marginLeft: 56
    },
    email: {
        fontFamily: "roboto-regular",
        color: "#121212",
        height: 59,
        width: 252,
        borderWidth: 1,
        borderColor: "#000000",
        marginTop: 17,
        marginLeft: 56
    },
    password: {
        fontFamily: "roboto-regular",
        color: "#121212",
        height: 59,
        width: 252,
        borderWidth: 1,
        borderColor: "#000000",
        marginTop: 17,
        marginLeft: 56
    },
    confirmPassword: {
        fontFamily: "roboto-regular",
        color: "#121212",
        height: 59,
        width: 252,
        borderWidth: 1,
        borderColor: "#000000",
        marginTop: 26,
        marginLeft: 56
    },
    submitBtnsContainer: {
        display: "flex",
        flexDirection: "row",
        flexGrow: 1,
        justifyContent: "center"
    },
    submitBtn: {
        padding: 4,
        margin: 4
    }
});
