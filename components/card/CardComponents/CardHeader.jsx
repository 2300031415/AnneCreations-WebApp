import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Backbtn from '../../Backbtn';
import { Feather } from '@expo/vector-icons';

import PropTypes from 'prop-types';
import { SPACING, FONT_SIZES } from '../../../styles/globals';

const CardHeader = ({ item, onShare }) => {
  return (
    <View style={styles.header}>
      <Backbtn />
      <Text style={styles.title}>{item.model}</Text>
      <TouchableOpacity onPress={onShare} style={styles.shareButton}>
        <Feather name="share" size={24} color="black" />
      </TouchableOpacity>
    </View>
  );
};

CardHeader.propTypes = {
  item: PropTypes.shape({
    model: PropTypes.string.isRequired,
  }).isRequired,
  onShare: PropTypes.func.isRequired,
};

const styles = {
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shareButton: {
    padding: SPACING.xl,
  },
  title: {
    fontSize: FONT_SIZES.medium,
    fontWeight: 'bold',
  },
};

export default CardHeader;
