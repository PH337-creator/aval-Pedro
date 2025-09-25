import styles from '@/constants/styles';
import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function TabInicial() {
    return (
        <View style={styles.centralizado}>
        <View style =  {{alignItems: 'center'}}>
        <FontAwesome name="list" size={100} color="black" />
            <Text style ={{fontSize: 20, fontWeight:700}}>
            Catálogo de Games
            </Text>
          </View>
        </View>
      );
    }