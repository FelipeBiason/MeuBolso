import {Text, StyleSheet,} from 'react-native';

export default function AppCard(Children, style) {
    return (
        <View style={[styles.card, style]}> {Children} </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        marginBotton: 16
    }
});