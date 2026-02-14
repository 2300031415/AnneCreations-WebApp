import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { RadioButton } from 'react-native-paper';
import { SPACING } from '../../styles/globals';

const ExistingAddressList = ({
  billingAddresses,
  selectedAddressId,
  setSelectedAddressId,
  onEditAddress,
  onDeleteAddress,
}) => {

  // Automatically select the first valid address if none is selected
  useEffect(() => {
    if (!selectedAddressId && billingAddresses && billingAddresses.length > 0) {
      const firstValid = billingAddresses.find(addr => addr && (addr._id || addr.id));
      if (firstValid) setSelectedAddressId(firstValid._id || firstValid.id);
    }
  }, [billingAddresses, selectedAddressId]);

  if (!billingAddresses || billingAddresses.filter(Boolean).length === 0) {
    return <Text>No saved addresses.</Text>;
  }

  return (
    <RadioButton.Group
      onValueChange={value => setSelectedAddressId(value)}
      value={selectedAddressId}
    >
      {billingAddresses
        .filter(addr => addr && (addr._id || addr.id)) // skip invalid
        .map(address => {
          const addressId = address._id || address.id;

          return (
            <TouchableOpacity
              key={addressId}
              style={styles.addressContainer}
              onPress={() => setSelectedAddressId(addressId)}
              activeOpacity={0.8}
            >
              <RadioButton value={addressId} />
              <View style={styles.addressInfo}>
                <Text>{address.firstName} {address.lastName}, {address.addressLine1}</Text>
                {address.addressLine2 ? <Text>{address.addressLine2}</Text> : null}
                <Text>
                  {address.city}, {address.zone?.name || address.zone?.displayName || 'N/A'}, {' '}
                  {address.country?.name || address.country?.displayName || 'N/A'} - {address.postcode}
                </Text>
              </View>
              <View style={styles.actions}>
                <TouchableOpacity onPress={() => onEditAddress(address)}>
                  <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => onDeleteAddress(addressId)}>
                  <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          );
        })}
    </RadioButton.Group>
  );
};

const styles = StyleSheet.create({
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  addressInfo: {
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    
  },
  editText: {
    color: 'blue',
    marginRight: SPACING.sm,
  },
  deleteText: {
    color: 'red',
  },
});

export default ExistingAddressList;
