import { Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES } from '../styles/globals';
import { SCREEN_WIDTH } from '../styles/responsive';
import PropTypes from 'prop-types';
const Button = ({
  title,
  onPress,
  style,
  textStyle,
  backgroundColor = COLORS.primary,
  textColor = COLORS.secondary,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[styles.button, { backgroundColor }, style]}
      onPress={onPress}
    >
      <Text style={[styles.buttonText, { color: textColor }, textStyle]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};
Button.propTypes = {
  title: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  style: PropTypes.object,
  textStyle: PropTypes.object,
  backgroundColor: PropTypes.string,
  textColor: PropTypes.string,
};
const styles = StyleSheet.create({
  button: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SCREEN_WIDTH * 0.2,
    borderRadius: BORDER_RADIUS.md || 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.lg,

    ...Platform.select({
      ios: {
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 1,
        shadowRadius: 10,
      },
      android: {
        elevation: 10,
        shadowColor: COLORS.primary,
      },
    }),
  },
  buttonText: {
    fontSize: FONT_SIZES.medium,
    fontWeight: 600,
  },
});

export default Button;
