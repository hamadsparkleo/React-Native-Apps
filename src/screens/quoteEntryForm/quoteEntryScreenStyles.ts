import { StyleSheet } from 'react-native';

const cream = '#F5F0E6';
const tealShade = '#0D5E5E';
const fieldBackground = 'rgba(255, 255, 255, 0.08)';
const fieldBorder = 'rgba(245, 240, 230, 0.35)';

export const quoteEntryScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'teal',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    paddingBottom: 140,
    gap: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    marginLeft: 10,
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  separator: {
    height: 10,
  },
  card: {
    backgroundColor: tealShade,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(245, 240, 230, 0.2)',
    gap: 14,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    color: cream,
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    backgroundColor: fieldBackground,
    borderWidth: 1,
    borderColor: fieldBorder,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: 'white',
    fontSize: 16,
  },
  multilineInput: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  dropdownTrigger: {
    backgroundColor: fieldBackground,
    borderWidth: 1,
    borderColor: fieldBorder,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownText: {
    color: 'white',
    fontSize: 16,
  },
  dropdownPlaceholder: {
    color: 'rgba(245, 240, 230, 0.55)',
    fontSize: 16,
  },
  dropdownList: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: fieldBorder,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#0a4d4d',
  },
  dropdownOption: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  dropdownOptionActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  dropdownOptionText: {
    color: cream,
    fontSize: 16,
  },
  dropdownDivider: {
    height: 1,
    backgroundColor: 'rgba(245, 240, 230, 0.15)',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkboxOptions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginLeft: 'auto',
  },
  checkboxOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: cream,
  },
  checkboxLabel: {
    color: cream,
    fontSize: 16,
    fontWeight: '500',
  },
  checkboxOptionLabel: {
    color: cream,
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    color: '#ffcdd2',
    fontSize: 14,
    textAlign: 'center',
  },
  successText: {
    color: '#c8f7c8',
    fontSize: 14,
    textAlign: 'center',
  },
});
