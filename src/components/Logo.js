import React from 'react'
import { Image, StyleSheet } from 'react-native'

export default function Logo(props) {
  return <Image source={require('../assets/icons/K-01.png')} style={styles.image} />
}

const styles = StyleSheet.create({
  image: {
    width: 100,
    height: 100,
    marginBottom: 0,
  },
})
