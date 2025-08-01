import React from 'react';
import { TextInput, StyleSheet, View } from 'react-native';

const RNInput = ({ value, onChangeText, placeholder }) => {
  return (
    <View style={styles.inputWrapper}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        style={styles.input}
        placeholderTextColor="#999"
      />
    </View>
  );
};

export default RNInput;

const styles = StyleSheet.create({
  inputWrapper: {
    marginBottom: 16,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 25,
    paddingHorizontal: 16,
    backgroundColor: '#f9f9f9',
    fontSize: 16,
    color: '#333',
  },
});
