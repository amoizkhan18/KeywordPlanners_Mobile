import React from 'react'
import {
  StyleSheet,
  KeyboardAvoidingView,
  Platform
} from 'react-native'
import { theme } from '../core/theme'

export default function Background({ children }) {
  return (
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        {children}
      </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    backgroundColor: theme.colors.white,
  },
  container: {
    // flex: 1,
    display: "flex",
    padding: 2,
    width: '100%',
    // maxWidth: 340,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
})
