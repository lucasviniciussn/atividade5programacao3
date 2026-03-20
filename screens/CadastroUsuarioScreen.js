import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';


export default function CadastroUsuarioScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const apiCadastrarUsuario = () => {
    alert('API Simulação: Usuário ' + nome + ' cadastrado com sucesso!');
    navigation.goBack(); 
  };

  return (
    <View style={styles.container}>
      <Text>nome</Text>
      <TextInput style={styles.input} value={nome} onChangeText={setNome} />
      <Text>cpf</Text>
      <TextInput style={styles.input} value={cpf} onChangeText={setCpf} keyboardType="numeric" />
      <Text>email</Text>
      <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />
      <Text>senha</Text>
      <TextInput style={styles.input} value={senha} onChangeText={setSenha} secureTextEntry={true} />
      
      <Button title="Salvar" onPress={apiCadastrarUsuario} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 5 }
});