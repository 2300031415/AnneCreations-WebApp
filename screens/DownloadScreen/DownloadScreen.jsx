import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { debounce } from 'lodash';
import Header from '../../components/Header/Header';
import Banners from '../../components/Banner/Banner';
import DownloadsList from './DownloadsList';

import {
  COLORS,
  SPACING,
  BORDER_RADIUS,
  container,
  Headtitle,
} from '../../styles/globals';

const Downloads = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  const debouncedSearch = useMemo(
    () =>
      debounce((query) => {
        setDebouncedQuery(query.toLowerCase());
      }, 300),
    []
  );

  useEffect(() => {
    debouncedSearch(searchQuery);
    return () => debouncedSearch.cancel();
  }, [searchQuery, debouncedSearch]);

  return (
    <>
      <Header />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <View style={styles.container}>
          {/* <Banners /> */}
          <View style={styles.header}>
            <Text style={Headtitle}>Downloads</Text>
            <View style={styles.searchContainer}>
              <Ionicons
                name="search"
                size={20}
                color={COLORS.primary}
                style={styles.searchIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="Search by design, model or order ID"
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor="#999"
                autoCorrect={false}
                autoCapitalize="none"
              />
            </View>
          </View>

          <DownloadsList debouncedQuery={debouncedQuery} />
        </View>
      </KeyboardAvoidingView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    ...container,
    paddingHorizontal: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  searchContainer: {
    position: 'relative',
    width: '60%',
    justifyContent: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: 10,
    top: 10,
    zIndex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    paddingLeft: SPACING.xl,
    paddingVertical: SPACING.sm,
    paddingRight: SPACING.sm,
    marginBottom: SPACING.sm,
    width: '100%',
    color: COLORS.secondary,
  },
});

export default Downloads;
