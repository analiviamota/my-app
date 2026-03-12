import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, SafeAreaView, Alert, StatusBar } from 'react-native';

export default function WelcomeScreen() {
  
  const handlePress = (message: string) => {
    console.log(message);
    Alert.alert("Interação", message);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Image 
          source={require('../assets/images/logo.png')} 
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Realçando a força da mulher que existe em você.</Text>
        <Text style={styles.slogan}>✨ Curadoria Exclusiva: Produtos testados e aprovados.</Text>
        <Text style={styles.slogan}>🌸 Atendimento VIP: Suporte para tirar todas as suas dúvidas.</Text>
        <Text style={styles.slogan}>🚚 Entrega Rápida: Para o seu brilho não precisar esperar.</Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.button} 
          onPress={() => handlePress('Navegando para: Projetos da ONG')}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>CONHECER PRODUTOS E PEÇAS</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => handlePress('Abrindo tela de Login...')}
        >
          <Text style={styles.linkText}>Acessar como Voluntário</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8c1df',
  },
  header: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 600,
    height: 300,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 40,
    textAlign: 'center',
  },
  slogan: {
    fontSize: 16,
    fontFamily: 'Arial',
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: 30,
  },
  footer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 30,
  },
  button: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 50,
    borderRadius: 30,
    elevation: 5,
    shadowColor: '#ffabf0',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    marginBottom: 20,
  },
  buttonText: {
    color: '#cf99cd',
    fontWeight: '900',
    fontSize: 16,
    letterSpacing: 1,
  },
  linkText: {
    color: '#FFFFFF',
    textDecorationLine: 'underline',
    fontSize: 14,
    opacity: 0.9,
  },
});