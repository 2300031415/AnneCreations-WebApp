import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import FloatingLabelInput from '../../components/FloatInput';
import Button from '../../components/Button';
import { useNavigation } from '@react-navigation/native';
import { COLORS, container, FONT_SIZES, SPACING } from '../../styles/globals';
import { useBillingStore } from '../../store/BillingStore';
import Header from '../../components/Header/Header';
import SelectInput from '../../components/SelectInput';
import ExistingAddressList from './ExistingAddressList';
import Backbtn from '../../components/Backbtn';
import { useCheckoutStore } from '../../store/CheckoutStore';

const BillingForm = () => {
  const navigation = useNavigation();
  const {
    addAddress,
    updateAddress,
    fetchCountries,
    fetchZones,
    fetchAddresses,
    billingAddresses,
    countries,
    zones,
    loading,
    deleteAddress,
  } = useBillingStore();


  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    company: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    postcode: '',
    country: '',
    zone: '',
    preferedBillingAddress: false,
  });

  const [touched, setTouched] = useState({});
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  // Fetch countries & addresses on mount
  useEffect(() => {
    fetchCountries();
    fetchAddresses();
  }, []);

  // Fetch zones when country changes
  useEffect(() => {
    if (form.country) {
      fetchZones(form.country);
      setForm(prev => ({ ...prev, zone: '' }));
    }
  }, [form.country]);

  // Populate form when editing an address
  useEffect(() => {
    if (!editingAddress) return;

    const countryId = editingAddress.country?._id ?? null;
    const zoneId = editingAddress.zone?._id ?? null;

    setForm({
      firstName: editingAddress.firstName || '',
      lastName: editingAddress.lastName || '',
      company: editingAddress.company || '',
      addressLine1: editingAddress.addressLine1 || '',
      addressLine2: editingAddress.addressLine2 || '',
      city: editingAddress.city || '',
      postcode: editingAddress.postcode || '',
      country: countryId,
      zone: '', // temporarily blank until zones load
      preferedBillingAddress: editingAddress.preferedBillingAddress || false,
    });

    if (countryId) {
      fetchZones(countryId).then(() => {
        setForm(prev => ({ ...prev, zone: zoneId }));
      });
    }

    setShowAddForm(true);
  }, [editingAddress]);

  const handleInputChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setMessage('');
  };

  const handleBlur = field => setTouched(prev => ({ ...prev, [field]: true }));

  const validateField = field => {
    if (['firstName', 'lastName', 'addressLine1', 'city', 'postcode', 'country', 'zone'].includes(field)) {
      return !form[field]?.trim() ? `${field} is required` : '';
    }
    return '';
  };

  const validateInputs = () => {
    const errors = Object.keys(form).reduce((acc, field) => {
      const error = validateField(field);
      if (error) acc[field] = error;
      return acc;
    }, {});
    if (Object.keys(errors).length > 0) {
      setMessage('Please fill out all required fields.');
      setMessageType('error');
      return false;
    }
    return true;
  };

  const resetForm = () => {
    setForm({
      firstName: '',
      lastName: '',
      company: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      postcode: '',
      country: '',
      zone: '',
      preferedBillingAddress: false,
    });
    setTouched({});
    setShowAddForm(false);
    setEditingAddress(null);
    setSelectedAddressId(null);
  };

  const handleSubmitAddress = async () => {
    if (!validateInputs()) return;

    try {
      const payload = { ...form, country: form.country || null, zone: form.zone || null };

      if (editingAddress) {
        await updateAddress(editingAddress._id, payload);
        setMessage('Address updated successfully!');
      } else {
        await addAddress(payload);
        setMessage('Billing address saved successfully!');
      }
      setMessageType('success');
      await fetchAddresses();
      resetForm();
    } catch (err) {
      console.log('Save address error:', err);
      setMessage(err?.message || 'Failed to save billing address.');
      setMessageType('error');
    }
  };

  const handleDeleteAddress = async addressId => {
    try {
      await deleteAddress(addressId);
      setMessage('Address deleted successfully!');
      setMessageType('success');
      await fetchAddresses();
      if (selectedAddressId === addressId) setSelectedAddressId(null);
    } catch (err) {
      console.log('Delete address error:', err);
      setMessage(err?.message || 'Failed to delete address.');
      setMessageType('error');
    }
  };

  const handleEditAddress = address => setEditingAddress(address);

  const handleContinue = async () => {
    let billingData = null;

    if (selectedAddressId) {
      const selectedAddress = billingAddresses.find(addr => addr?._id === selectedAddressId);
      if (!selectedAddress) return Alert.alert('Error', 'Selected address not found.');
      billingData = { ...selectedAddress };
    } else if (showAddForm) {
      if (!validateInputs()) return;
      billingData = { ...form };
    } else {
      return Alert.alert('Error', 'Please select or add a billing address.');
    }

    try {
      await startCheckout(billingData);
      navigation.navigate('CheckoutScreen');
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  // Log billing addresses only once in dev mode


  return (
    <>
      <Header />
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={[styles.container, { marginTop: SPACING.lg }]}>
          <Backbtn />

          <Text style={{ fontWeight: 'bold', marginBottom: SPACING.sm }}>Select Existing Address</Text>
          <ExistingAddressList
            billingAddresses={billingAddresses}
            selectedAddressId={selectedAddressId}
            setSelectedAddressId={setSelectedAddressId}
            onEditAddress={handleEditAddress}
            onDeleteAddress={handleDeleteAddress}
          />

          <Button title="Continue" onPress={handleContinue} disabled={loading} />

          <Button 
          style={{paddingHorizontal:20}}
            title={showAddForm ? 'Add/Edit Address' : (editingAddress ? 'Edit Address' : 'Add New Address')}
            onPress={() => setShowAddForm(!showAddForm)}
          />

          {showAddForm && (
            <View style={{ marginVertical: SPACING.lg }}>
              {[
                { label: 'First Name *', field: 'firstName' },
                { label: 'Last Name *', field: 'lastName' },
                { label: 'Address Line 1 *', field: 'addressLine1' },
                { label: 'Address Line 2', field: 'addressLine2' },
                { label: 'City *', field: 'city' },
                { label: 'Postcode *', field: 'postcode' },
              ].map(({ label, field }) => (
                <FloatingLabelInput
                  key={field}
                  label={label}
                  value={form[field]}
                  onChangeText={text => handleInputChange(field, text)}
                  onBlur={() => handleBlur(field)}
                  showError={!!(touched[field] && validateField(field))}
                  errorMessage={touched[field] ? validateField(field) : ''}
                />
              ))}

              <SelectInput
                label="Country *"
                value={form.country}
                options={countries}
                onValueChange={val => handleInputChange('country', val)}
                showError={!!(touched.country && validateField('country'))}
                errorMessage={touched.country ? validateField('country') : ''}
              />

              <SelectInput
                label="Zone / State *"
                value={form.zone}
                options={zones}
                onValueChange={val => handleInputChange('zone', val)}
                showError={!!(touched.zone && validateField('zone'))}
                errorMessage={touched.zone ? validateField('zone') : ''}
              />

              {message ? (
                <Text style={[styles.message, messageType === 'error' ? styles.errorText : styles.successText]}>
                  {message}
                </Text>
              ) : null}

              <View style={styles.box}>
                <Button
                  title={loading ? 'Saving...' : (editingAddress ? 'Update Address' : 'Save Billing Info')}
                  onPress={handleSubmitAddress}
                  disabled={loading}
                />
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    paddingBottom: SPACING.lg * 5,
  },
  container: { ...container },
  box: { flexDirection: 'row', justifyContent: 'center', marginTop: SPACING.md },
  message: { marginBottom: SPACING.md, fontSize: FONT_SIZES.small, textAlign: 'center' },
  errorText: { color: 'red' },
  successText: { color: 'green' },
});

export default BillingForm;
