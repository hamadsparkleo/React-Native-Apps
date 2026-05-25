import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useState,
} from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import ReusableButton from './reusableButton';

export type ReusableModalHandle = {
  open: () => void;
  close: () => void;
};

type ReusableModalProps = {
  title: string;
  description: string;
  primaryText: string;
  onPrimaryPress?: () => void;
  secondaryText?: string;
  onSecondaryPress?: () => void;
};

const ReusableModal = forwardRef<ReusableModalHandle, ReusableModalProps>(
  (
    {
      title,
      description,
      primaryText,
      onPrimaryPress,
      secondaryText,
      onSecondaryPress,
    },
    ref,
  ) => {
    const [visible, setVisible] = useState(false);

    const open = useCallback(() => setVisible(true), []);
    const close = useCallback(() => setVisible(false), []);

    useImperativeHandle(ref, () => ({ open, close }), [open, close]);

    const handlePrimary = useCallback(() => {
      close();
      onPrimaryPress?.();
    }, [close, onPrimaryPress]);

    const handleSecondary = useCallback(() => {
      close();
      onSecondaryPress?.();
    }, [close, onSecondaryPress]);

    return (
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={close}
        statusBarTranslucent
      >
        <Pressable style={styles.backdrop} onPress={close}>
          <Pressable style={styles.card} onPress={() => {}}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>

            <View style={styles.actions}>
              <ReusableButton onPress={handlePrimary} buttonText={primaryText} />
              {secondaryText ? (
                <Pressable
                  onPress={handleSecondary}
                  style={styles.secondaryButton}
                  accessibilityRole="button"
                >
                  <Text style={styles.secondaryButtonText}>{secondaryText}</Text>
                </Pressable>
              ) : null}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    );
  },
);

ReusableModal.displayName = 'ReusableModal';

const cream = '#F5F0E6';
const tealShade = '#0D5E5E';

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: tealShade,
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(245, 240, 230, 0.2)',
    gap: 12,
  },
  title: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  description: {
    color: cream,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 8,
  },
  actions: {
    gap: 10,
    alignSelf: 'stretch',
  },
  secondaryButton: {
    width: '100%',
    borderRadius: 20,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: cream,
    backgroundColor: 'transparent',
  },
  secondaryButtonText: {
    color: cream,
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
});

export default ReusableModal;
