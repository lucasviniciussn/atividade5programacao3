import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';


export default function LoginScreen({ navigation }) {
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');

  const apiLogin = () => {

    if (login === '' || senha === '') {
      alert('Preencha login e senha!');
    } else {
      alert('Login simulado com sucesso!');
      navigation.navigate('ListaContatos');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>LOGIN</Text>
      <Text>login</Text>
      <TextInput style={styles.input} value={login} onChangeText={setLogin} />
      <Text>senha</Text>
      <TextInput style={styles.input} value={senha} onChangeText={setSenha} secureTextEntry={true} />
      
      <View style={styles.espacoBotao}>
        <Button title="Login" onPress={apiLogin} />
      </View>
      <View style={styles.espacoBotao}>
        <Button title="Cadastre-se" color="red" onPress={() => navigation.navigate('CadastroUsuario')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  titulo: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 30 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 5 },
  espacoBotao: { marginBottom: 10 }
});