import React, { useEffect, useState, useRef } from 'react';
import { View, TextInput, Animated, Easing, Text, StyleSheet } from 'react-native';
import { COLORS } from '../styles/globals';
import PropTypes from 'prop-types';

const FloatingLabelInput = ({
  label,
  value,
  onChangeText,
  onBlur,
  onFocus,
  secureTextEntry = false,
  keyboardType = 'default',
  height,
  multiline = false,
  showError = false,
  errorMessage = '',
  containerStyle = {},
  inputStyle = {},
  rightIcon = null,
  editable = true,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const animatedIsFocused = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animatedIsFocused, {
      toValue: isFocused || value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
      easing: Easing.out(Easing.ease),
    }).start();
  }, [isFocused, value]);

  const labelStyle = {
    position: 'absolute',
    left: 12,
    top: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: [8, -8],
    }),
    fontSize: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 12],
    }),
    color: showError
      ? 'red'
      : animatedIsFocused.interpolate({
          inputRange: [0, 1],
          outputRange: ['#999', '#FFB729'],
        }),
    backgroundColor: '#fff',
    paddingHorizontal: 4,
    zIndex: 2,
  };

  return (
    <View style={[styles.wrapper, containerStyle]}>
      <View
        style={[
          styles.inputContainer,
          showError && { borderColor: 'red' },
          !editable && { backgroundColor: '#f0f0f0' },
        ]}
      >
        {editable && <Animated.Text style={labelStyle}>{label}</Animated.Text>}

        <TextInput
          style={[
            styles.input,
            { height },
            rightIcon ? { paddingRight: 40 } : null,
            !editable && { color: '#999' },
            inputStyle,
          ]}
          onFocus={(e) => {
            if (!editable) return;
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          onChangeText={onChangeText}
          value={value}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize="none"
          multiline={multiline || height > 40}
          editable={editable}
        />
        {rightIcon && <View style={styles.rightIconContainer}>{rightIcon}</View>}
      </View>

      {/* Error Message */}
      {showError && !!errorMessage && (
        <Text style={styles.errorText}>{errorMessage}</Text>
      )}
    </View>
  );
};

FloatingLabelInput.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChangeText: PropTypes.func.isRequired,
  onBlur: PropTypes.func,
  onFocus: PropTypes.func,
  secureTextEntry: PropTypes.bool,
  keyboardType: PropTypes.string,
  height: PropTypes.number,
  multiline: PropTypes.bool,
  showError: PropTypes.bool,
  errorMessage: PropTypes.string,
  containerStyle: PropTypes.object,
  inputStyle: PropTypes.object,
  rightIcon: PropTypes.element,
  editable: PropTypes.bool,
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginTop: 5,
  },
  inputContainer: {
    width: '100%',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingHorizontal: 6,
    marginVertical:5
  },
  input: {
    position: 'relative',
    width: '100%',
    fontSize: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    
    color: '#333',
  },
  rightIconContainer: {
    position: 'absolute',
    right: 10,
    top: 4,
    zIndex: 3,
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 4,
    marginTop: 4,
    flexShrink: 1,
    flexWrap: 'wrap',
    width: '100%',
  },
});

export default FloatingLabelInput;
