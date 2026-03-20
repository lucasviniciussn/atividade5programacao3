import React, { useState, useEffect } from 'react';
import { View, Text, Button, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export default function ListaContatosScreen({ route, navigation }) {
  const [contatos, setContatos] = useState([]);

  const apiConsultarContatos = () => {
    if(contatos.length === 0) {
      setContatos([
        { id: '1', nome: 'Marcos Andrade', telefone: '81 988553424', email: 'mand@gmail.com' },
        { id: '2', nome: 'Patrícia Tavares', telefone: '81 998765332', email: 'pat@gmail.com' }
      ]);
    }
  };

  useEffect(() => {
    apiConsultarContatos();
  }, []);

  useEffect(() => {
    if (route.params) {
      if (route.params.novoContato) {
        setContatos(prev => [...prev, route.params.novoContato]);
        navigation.setParams({ novoContato: undefined });
      }
      
      if (route.params.contatoEditado) {
        setContatos(prev => prev.map(c => c.id === route.params.contatoEditado.id ? route.params.contatoEditado : c));
        navigation.setParams({ contatoEditado: undefined });
      }
      
      if (route.params.contatoExcluido) {
        setContatos(prev => prev.filter(c => c.id !== route.params.contatoExcluido));
        navigation.setParams({ contatoExcluido: undefined });
      }
    }
  }, [route.params, navigation]);

  return (
    <View style={styles.container}>
      <FlatList
        data={contatos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.item} 
            onPress={() => navigation.navigate('AlteracaoExclusao', { contato: item })}
          >
            <Text style={styles.nome}>{item.nome}</Text>
            <Text>{item.telefone}</Text>
          </TouchableOpacity>
        )}
      />
      <View style={{ marginTop: 20 }}>
        <Button title="Novo Contato (+)" onPress={() => navigation.navigate('CadastroContato')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  item: { padding: 15, borderBottomWidth: 1, borderColor: '#ccc', marginBottom: 10, borderRadius: 5 },
  nome: { fontWeight: 'bold', fontSize: 16 }
});