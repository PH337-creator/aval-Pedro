import Botao from '@/components/Botao';
import styles from '@/constants/styles';
import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';

export default function TelaRequisitos() {
    return (
        <View style={[styles.centralizado, { gap: 10 }]}>
             <AntDesign name="info-circle" size={100} color="black" />
            <Text style={{ fontSize: 20, fontWeight: '700' }}>Requisitos</Text>
            </View>
    );
}