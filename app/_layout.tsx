import { Ionicons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Entypo from '@expo/vector-icons/Entypo';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer>
        <Drawer.Screen
          name="index" // This is the name of the page and must match the url from root
          options={{
            drawerLabel: 'Início',
            title: 'Bem-vindo',
            drawerIcon: () => (
              <Entypo name="home" size={24} color="black" />
          ),
          }}
        />
         <Drawer.Screen
                    name="form"
                    options={{
                        drawerLabel: 'Entrar',
                        title: 'Cadastro',
                        drawerIcon: () => (
                          <Entypo name="login" size={24} color="black" />
                        ),
                    }}
                />
                <Drawer.Screen
                    name="tabs"
                    options={{
                        drawerLabel: 'Jogos',
                        title: 'Jogos',
                        drawerIcon: () => (
                          <Ionicons name="game-controller" size={24} color="black" />
                        ),
                    }}
                />
                <Drawer.Screen
                    name="stack"
                    options={{
                        drawerLabel: 'Carrinho',
                        title: 'Carrinho',
                        drawerIcon: () => (
                          <Entypo name="shopping-cart" size={24} color="black" />
                        ),
                    }}
                />
        
      </Drawer>
    </GestureHandlerRootView>
  );
}
