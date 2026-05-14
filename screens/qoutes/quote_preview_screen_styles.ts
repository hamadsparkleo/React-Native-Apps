import { Platform, StyleSheet } from 'react-native';

const cream = '#F5F0E6';
const gold = '#E8C547';
const deepInk = '#0D3D3D';

export const quote_preview_screen_styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: 'teal',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  backLabel: {
    color: cream,
    fontSize: 20,
    marginLeft: 4,
    fontWeight: '500',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  stage: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  frameOuter: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
    padding: 3,
    borderRadius: 4,
    backgroundColor: gold,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 14,
  },
  frameInner: {
    borderRadius: 2,
    backgroundColor: deepInk,
    paddingVertical: 36,
    paddingHorizontal: 28,
    borderWidth: 1,
    borderColor: 'rgba(232, 197, 71, 0.35)',
  },
  cornerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  cornerMark: {
    color: gold,
    fontSize: 12,
    letterSpacing: 2,
    opacity: 0.9,
  },
  watermark: {
    position: 'absolute',
    top: 8,
    left: 12,
    fontSize: 120,
    lineHeight: 120,
    color: gold,
    opacity: 0.08,
    fontFamily: Platform.select({ ios: 'Georgia', default: 'serif' }),
  },
  quoteBlock: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    zIndex: 1,
  },
  accentBar: {
    width: 4,
    marginTop: 4,
    alignSelf: 'stretch',
    minHeight: 48,
    borderRadius: 2,
    backgroundColor: gold,
  },
  quoteText: {
    flex: 1,
    color: cream,
    fontSize: 22,
    lineHeight: 34,
    fontWeight: '500',
    fontFamily: Platform.select({ ios: 'Georgia', default: 'serif' }),
    fontStyle: 'italic',
  },
  authorSection: {
    marginTop: 28,
    alignItems: 'flex-end',
    zIndex: 1,
  },
  authorRule: {
    width: 72,
    height: 2,
    backgroundColor: gold,
    marginBottom: 10,
    opacity: 0.85,
  },
  authorLabel: {
    color: gold,
    fontSize: 11,
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginBottom: 6,
    fontWeight: '600',
  },
  authorName: {
    color: cream,
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.5,
    fontFamily: Platform.select({ ios: 'Palatino', default: 'serif' }),
  },
  bottomCornerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
});
