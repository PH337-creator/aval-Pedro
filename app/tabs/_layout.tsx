import { Ionicons } from '@expo/vector-icons'
import { Tabs, useNavigation } from 'expo-router'
import AntDesign from '@expo/vector-icons/AntDesign';

export default function Layout(props: any) {
    const nav: any = useNavigation()

    function icone(nome: any) {
        return (props: any) => (
            <Ionicons name={nome} size={18} color={props.focused ? '#3A98FF' : '#000'} />
        )
    }

    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Início',
                    tabBarIcon: icone('home-outline'),
                }}
            />
            <Tabs.Screen
                name="jogos"
                options={{
                    title: 'Jogos',
                    tabBarIcon: icone('game-controller-outline'),
                }}
            />
            <Tabs.Screen
                name="carrinho"
                options={{
                    title: 'Requisitos',
                    tabBarIcon: icone('info-circle-outline'),
                }}
                listeners={{
                    tabPress: (e) => {
                        e.preventDefault()
                        nav?.openDrawer()
                    },
                }}
            />
        </Tabs>
    )
}