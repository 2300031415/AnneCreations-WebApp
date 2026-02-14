import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import PropTypes from 'prop-types';

// You can customize the props if needed
const Logo = ({ style, containerStyle }) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <Image
        source={require('../assets/images/AnneCreation-mobile-logo.png')}
        style={[styles.image, style]}
        resizeMode="cover"
      />
    </View>
  );
};

Logo.propTypes = {
  style: PropTypes.object,
  containerStyle: PropTypes.object,
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white', // Keep this if you want consistent white bg
    width: '100%',
  },
  image: {
    width: '100%',
    height: 180,
  },
});

export default Logo;
