import React from "react";
import {View, Text, StyleSheet, StatusBar} from "react-native";

const Profile = () => {
    return (
        <View style={styles.container(StatusBar.currentHeight)}>
            <Text>Profile Page</Text>
        </View>
    )
}
const styles = StyleSheet.create({
    container: (margin) => ({
        flex: 1,
        backgroundColor: "rgba(255,255,255,1)",
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        marginTop: margin
    })
});

export default Profile;