import React from 'react';
import { View, StyleSheet, Share, Linking, Alert } from 'react-native';
import PropTypes from 'prop-types';
import CardHeader from './CardHeader';
import CardContent from './CardContent';
import { COLORS, SPACING, BORDER_RADIUS } from '../../../styles/globals';

const Card = ({ item, selectedItems, setSelectedItems }) => {



  

  return (
    <View style={styles.card}>
     
      <CardContent
        item={item}
        selectedItems={selectedItems}
        setSelectedItems={setSelectedItems}
        
      />
    </View>
  );
};

Card.propTypes = {
  item: PropTypes.object.isRequired,
  selectedItems: PropTypes.array,
  setSelectedItems: PropTypes.func,
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    
    paddingBottom: SPACING.lg * 2,
  },
});

export default Card;
