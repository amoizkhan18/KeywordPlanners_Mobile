import React from 'react';
import FooterNavbar from "../components/FooterNavbar";
import {View, Text, ScrollView, SafeAreaView, Platform, StatusBar} from "react-native";
import ScreenHeaderBtn from "../components/common/header/ScreenHeaderBtn";

import { COLORS, icons, images, SIZES } from "../constants";


export default function Dashboard({ navigation }) {
  return (
      <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite }}>
          <View style={{flex: 1,paddingTop: StatusBar.currentHeight}}>
              <View>
                  <View>
                      <View>
                          <View><Text>Good morning</Text></View>
                          <View><Text>Hello, Awais mg</Text></View>
                      </View>
                      <View>
                          <ScreenHeaderBtn iconUrl={images.profile} dimension='100%' />
                      </View>
                  </View>
                  <View>
                      <View>
                          <View><Text>Continue your Quiz</Text></View>
                          <View><Text>Mathematics</Text></View>
                      </View>
                      <View></View>
                  </View>
              </View>
              <ScrollView showsVerticalScrollIndicator={false}>

              </ScrollView>

              <FooterNavbar/>
          </View>
      </SafeAreaView>
  )
}
