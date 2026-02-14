import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../styles/globals';

const SelectInput = ({
  label,
  value,
  options,
  onValueChange,
  showError,
  errorMessage,
}) => {
  const optsArray = Array.isArray(options) ? options : options?.data || [];
  const [modalVisible, setModalVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState(optsArray);

  useEffect(() => {
    if (!searchText) {
      setFilteredData(optsArray);
    } else {
      const filtered = optsArray.filter((item) =>
        item.name.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredData(filtered);
    }
  }, [searchText, optsArray]);

  const selectedItem = optsArray.find((item) => item._id === value);

  const onSelectItem = (item) => {
    onValueChange(item._id);
    setModalVisible(false);
    setSearchText('');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.wrapper}
    >
      <Text style={styles.label}>{label}</Text>

      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.7}
      >
        <Text
          style={[
            selectedItem ? styles.selectedTextStyle : styles.placeholderStyle,
          ]}
        >
          {selectedItem ? selectedItem.name : `-- Select ${label} --`}
        </Text>
      </TouchableOpacity>

      {showError && errorMessage ? (
        <Text style={styles.error}>{errorMessage}</Text>
      ) : null}

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select {label}</Text>

            <TextInput
              style={styles.searchInput}
              placeholder={`Search ${label}...`}
              value={searchText}
              onChangeText={setSearchText}
              autoFocus
              clearButtonMode="while-editing"
            />

            <FlatList
              data={filteredData}
              keyExtractor={(item) => item._id}
              keyboardShouldPersistTaps="handled"
              style={{ flexGrow: 0 }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.item}
                  onPress={() => onSelectItem(item)}
                >
                  <Text style={styles.itemText}>{item.name}</Text>
                </TouchableOpacity>
              )}
              ListEmptyComponent={
                <Text style={styles.emptyText}>No matching {label.toLowerCase()}</Text>
              }
            />

            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: FONT_SIZES.small,
    color: COLORS.gray,
    marginBottom: SPACING.xs,
  },
  dropdown: {
    height: 50,
    borderColor: COLORS.primary,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 12,
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  placeholderStyle: {
    fontSize: FONT_SIZES.small,
    color: COLORS.gray,
  },
  selectedTextStyle: {
    fontSize: FONT_SIZES.small,
    color: COLORS.text,
  },
  error: {
    color: 'red',
    fontSize: FONT_SIZES.small,
    marginTop: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    maxHeight: '80%',
    paddingBottom: SPACING.sm,
    paddingTop: SPACING.md,
  },
  modalTitle: {
    fontSize: FONT_SIZES.medium,
    fontWeight: 'bold',
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.sm,
    color: COLORS.text,
  },
  searchInput: {
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderColor: COLORS.gray,
    borderWidth: 1,
    borderRadius: 6,
    fontSize: FONT_SIZES.small,
  },
  item: {
    paddingVertical: 14,
    paddingHorizontal: SPACING.md,
    borderBottomColor: COLORS.gray,
    borderBottomWidth: 0.5,
  },
  itemText: {
    fontSize: FONT_SIZES.small,
    color: COLORS.text,
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.gray,
    padding: SPACING.md,
    fontSize: FONT_SIZES.small,
  },
  closeButton: {
    backgroundColor: COLORS.primary,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.md,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  closeButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: FONT_SIZES.small,
  },
});

export default SelectInput;
