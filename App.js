import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './screens/LoginScreen';
import CadastroUsuarioScreen from './screens/CadastroUsuarioScreen';
import ListaContatosScreen from './screens/ListaContatosScreen';
import CadastroContatoScreen from './screens/CadastroContatoScreen';
import AlteracaoExclusaoScreen from './screens/AlteracaoExclusaoScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CadastroUsuario" component={CadastroUsuarioScreen} options={{ title: 'CADASTRO DE USUÁRIOS' }} />
        <Stack.Screen name="ListaContatos" component={ListaContatosScreen} options={{ title: 'LISTA DE CONTATOS' }} />
        <Stack.Screen name="CadastroContato" component={CadastroContatoScreen} options={{ title: 'CADASTRO DE CONTATO' }} />
        <Stack.Screen name="AlteracaoExclusao" component={AlteracaoExclusaoScreen} options={{ title: 'ALTERAÇÃO/EXCLUSÃO' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}