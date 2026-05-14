import {Text, View, StyleSheet} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const ReuseableTextCard = ({text}: {text: {text: string}}) => {
    return (
        <View style={styles.card}>
            <View style={styles.text_contanier}>
            <Text style={styles.main_text}>{text.text}</Text>
            </View>
            <View style={styles.icon_container}>
                <Ionicons  name="arrow-forward" size={20} color="black" />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        width: '100%',
        alignItems: 'center',
        justifyContent:"space-between",
        backgroundColor: 'white',
        padding: 18,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'gray',
    },
    text_contanier: {
        flex: 1,
        flexShrink: 1,
        minWidth: 0,
        marginRight: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    icon_container: {
        flexShrink: 0,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    main_text: {
        flexShrink: 1,
        fontSize: 20,
        color: 'black',
    },
    sub_text: {
        fontSize: 16,
        color: 'gray',
    },
});

export default ReuseableTextCard;