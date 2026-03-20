import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';''

export default function AlteracaoExclusaoScreen({ route, navigation }) {
  const [id, setId] = useState('');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');

  useEffect(() => {
    if (route.params && route.params.contato) {
      const { contato } = route.params;
      setId(contato.id);
      setNome(contato.nome);
      setEmail(contato.email);
      setTelefone(contato.telefone);
    }
  }, [route.params]);

  const apiAlterarContato = () => {

    const contatoEditado = { id, nome, email, telefone };
    alert('API Simulação: Contato Alterado!');
    navigation.navigate('ListaContatos', { contatoEditado: contatoEditado });
  };

  const apiExcluirContato = () => {

    alert('API Simulação: Contato Excluído!');
    navigation.navigate('ListaContatos', { contatoExcluido: id });
  };

  return (
    <View style={styles.container}>
      <Text>Nome</Text>
      <TextInput style={styles.input} value={nome} onChangeText={setNome} />
      <Text>Email</Text>
      <TextInput style={styles.input} value={email} onChangeText={setEmail} />
      <Text>Telefone</Text>
      <TextInput style={styles.input} value={telefone} onChangeText={setTelefone} />
      
      <View style={styles.espacoBotao}>
        <Button title="Alterar" onPress={apiAlterarContato} />
      </View>
      <View style={styles.espacoBotao}>
        <Button title="Excluir" color="red" onPress={apiExcluirContato} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 5 },
  espacoBotao: { marginBottom: 15 }
});