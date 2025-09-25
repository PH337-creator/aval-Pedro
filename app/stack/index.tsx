import Botao from '@/components/Botao';
import styles from '@/constants/styles';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Text, View } from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';

export default function TelaInicial() {
    return (
        <View style={[styles.centralizado, { gap: 10 }]}>
         <Entypo name="shopping-cart" size={100} color="black" />
            <Text style={{ fontSize: 20, fontWeight: '700' }}>Carrinho</Text> 
            <Botao>
                <Link href="/" style={{ color: '#fff' }}>
                    Ir para Início
                </Link>
            </Botao>
        </View>
    );
}