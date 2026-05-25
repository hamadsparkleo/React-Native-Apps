import Ionicons from "@expo/vector-icons/Ionicons";
import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import DrawerMenuButton from "../../components/drawerMenuButton";
import ReusableButton from "../../components/reusableButton";
import { quoteEntryScreenStyles as styles } from "./quoteEntryScreenStyles";
import {
  QUOTE_CATEGORY_OPTIONS,
  useQuoteEntryScreen,
} from "./useQuoteEntryScreen";

import ReusableModal from "../../components/reusableModal";

export default function QuoteEntryScreen() {
  const {
    authorName,
    setAuthorName,
    quoteNumber,
    setQuoteNumber,
    quote,
    setQuote,
    category,
    selectCategory,
    categoryOpen,
    toggleCategoryOpen,
    addToTable,
    selectAddToTable,
    error,
    successMessage,
    resetForm,
    openConfirmationModal,
    confirmSave,
    confirmationModalRef,
  } = useQuoteEntryScreen();

  useFocusEffect(
    useCallback(() => {
      return () => {
        resetForm();
      };
    }, [resetForm]),
  );

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "left", "right", "bottom"]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="never"
      >
        <View style={styles.header}>
          <DrawerMenuButton />
          <Text style={styles.title}>Add Quote</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Author Name</Text>
            <TextInput
              style={styles.input}
              value={authorName}
              onChangeText={setAuthorName}
              placeholder="e.g. Albert Einstein"
              placeholderTextColor="rgba(245, 240, 230, 0.55)"
            />
          </View>

          <View style={styles.separator} />

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Quote Number</Text>
            <TextInput
              style={styles.input}
              value={quoteNumber}
              onChangeText={setQuoteNumber}
              placeholder="e.g. 12"
              placeholderTextColor="rgba(245, 240, 230, 0.55)"
              keyboardType="number-pad"
            />
          </View>

          <View style={styles.separator} />

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Quote</Text>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              value={quote}
              onChangeText={setQuote}
              placeholder="Type the quote here..."
              placeholderTextColor="rgba(245, 240, 230, 0.55)"
              multiline
            />
          </View>

          <View style={styles.separator} />

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Quote Category</Text>
            <Pressable
              style={styles.dropdownTrigger}
              onPress={toggleCategoryOpen}
              accessibilityRole="button"
              accessibilityLabel="Select quote category"
            >
              <Text
                style={
                  category ? styles.dropdownText : styles.dropdownPlaceholder
                }
              >
                {category ?? "Select a category"}
              </Text>
              <Ionicons
                name={categoryOpen ? "chevron-up" : "chevron-down"}
                size={20}
                color="#F5F0E6"
              />
            </Pressable>

            {categoryOpen ? (
              <View style={styles.dropdownList}>
                {QUOTE_CATEGORY_OPTIONS.map((option, index) => {
                  const isActive = option === category;
                  return (
                    <React.Fragment key={option}>
                      {index > 0 ? (
                        <View style={styles.dropdownDivider} />
                      ) : null}
                      <Pressable
                        style={[
                          styles.dropdownOption,
                          isActive && styles.dropdownOptionActive,
                        ]}
                        onPress={() => selectCategory(option)}
                        accessibilityRole="button"
                        accessibilityState={{ selected: isActive }}
                      >
                        <Text style={styles.dropdownOptionText}>{option}</Text>
                      </Pressable>
                    </React.Fragment>
                  );
                })}
              </View>
            ) : null}
          </View>

          <View style={styles.separator} />

          <View style={styles.checkboxRow}>
            <Text style={styles.checkboxLabel}>Add to List</Text>
            <View style={styles.checkboxOptions}>
              <Pressable
                style={styles.checkboxOption}
                onPress={() => selectAddToTable("yes")}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: addToTable === "yes" }}
                accessibilityLabel="Add to list: yes"
              >
                <View
                  style={[
                    styles.checkbox,
                    addToTable === "yes" && styles.checkboxChecked,
                  ]}
                >
                  {addToTable === "yes" ? (
                    <Ionicons name="checkmark" size={14} color="teal" />
                  ) : null}
                </View>
                <Text style={styles.checkboxOptionLabel}>Yes</Text>
              </Pressable>

              <Pressable
                style={styles.checkboxOption}
                onPress={() => selectAddToTable("no")}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: addToTable === "no" }}
                accessibilityLabel="Add to table: no"
              >
                <View
                  style={[
                    styles.checkbox,
                    addToTable === "no" && styles.checkboxChecked,
                  ]}
                >
                  {addToTable === "no" ? (
                    <Ionicons name="checkmark" size={14} color="teal" />
                  ) : null}
                </View>
                <Text style={styles.checkboxOptionLabel}>No</Text>
              </Pressable>
            </View>
          </View>

          {error ? (
            <>
              <View style={styles.separator} />
              <Text style={styles.errorText}>{error}</Text>
            </>
          ) : null}
          {successMessage ? (
            <>
              <View style={styles.separator} />
              <Text style={styles.successText}>{successMessage}</Text>
            </>
          ) : null}
        </View>

        <ReusableButton onPress={openConfirmationModal} buttonText="Save" />

        <ReusableModal ref={confirmationModalRef}
        title="Save Quote"
        description="Are you sure you want to save this quote?"
        primaryText="Save"
        onPrimaryPress={confirmSave}
        secondaryText="Cancel"
        />
      </ScrollView>
    </SafeAreaView>
  );
}
