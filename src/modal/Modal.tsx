import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Modal = () => {
  return (
    <View style={styles.container}>
      <Text>Modal</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Modal;