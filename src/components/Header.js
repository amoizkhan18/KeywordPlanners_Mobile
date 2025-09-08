import React from 'react'
import {StyleSheet, View, StatusBar} from 'react-native'
import {Text} from 'react-native-paper'
import {LinearGradient} from 'expo-linear-gradient';
import Logo from "./Logo";

const Header = (props) => {
    return (
        <View style={[styles.container, props.style]}>
            <LinearGradient
                start={[0, 1]}
                end={[1, 0]}
                colors={['rgb(230 90 53)', 'hsla(39,100%,68%,1)']}
                style={styles.background}
            />
            {/*style={styles.dbHeaderStack(StatusBar.currentHeight)}*/}
            <View style={styles.headerMessageSection}>
                <View style={styles.headerMessageSectionInner}>
                    <View>
                        <Text style={styles.createAnAccount}>Create an Account</Text>
                    </View>
                    <View>
                        <Text style={styles.headerMessage1}>
                            Please fill the details below to create an account
                        </Text>
                    </View>
                </View>

            </View>
            <View style={styles.headerLogoSection}>
                <View>
                    <Logo styles={styles.image}/>
                </View>
                <View>
                    <Text style={styles.keyword}>Keyword</Text>
                </View>
                <View>
                    <Text style={styles.planners}>Planners</Text>
                </View>
            </View>
        </View>
    );
}
export default Header;

const styles = StyleSheet.create({
    container: {
        display: "flex",
        width: "100%",
        height: 240,
        padding: "32px"
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        height: 240,
        width: "100%"
    },
    dbHeaderStack: (margin) => ({
        width: "100%",
        height: 350,
        marginTop: margin
    }),
    headerMessageSection: {
        width: "100%",
        // height: 42,
        display: "flex",
        flexDirection: "row",

    },
    headerMessageSectionInner: {
        width: "100%",
        // height: 42,
        display: "flex",
        flexDirection: "column",

    },
    createAnAccount: {
        color: "white",
        fontSize: 12,
    },
    headerMessage1: {
        color: "white",
        fontSize: 12,
    },
    headerLogoSection: {
        width: "100%",
        height: 120,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
    },
    image: {
        top: 0,
        left: 0,
        width: 149,
        height: 120,
        position: "absolute"
    },
    keyword: {
        color: "rgba(255,255,255,1)",
        fontSize: 27,
        marginRight: 5
    },
    imageStack: {
        width: 204,
        height: 120
    },
    planners: {
        color: "#121212",
        fontSize: 27,
    },
    imageStackRow: {
        height: 120,
        flexDirection: "row",
        flex: 1,
        marginRight: 82,
        marginLeft: -25
    }
})
