import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  Alert,
  ScrollView,
} from 'react-native';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        Мій перший мобільний застосунок
      </Text>

      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
        }}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.name}>Angelina Masiuk</Text>
        <Text style={styles.group}>Група: IT-31</Text>
        <Text style={styles.description}>
          Це мій перший мобільний застосунок, створений
          за допомогою React Native та Expo. У ньому
          реалізовано простий інтерфейс і кнопки
          для взаємодії з користувачем.
        </Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() =>
          Alert.alert(
            'Вітаю!',
            'Ви створили свій перший застосунок!'
          )
        }
      >
        <Text style={styles.buttonText}>Привітатися</Text>
      </Pressable>

      <Pressable
        style={styles.secondButton}
        onPress={() =>
          Alert.alert(
            'Про застосунок',
            'Мобільний застосунок створено в межах Практичної роботи №12 з використанням React Native та Expo.'
          )
        }
      >
        <Text style={styles.buttonText}>Про застосунок</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#EAF2F8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#253858',
    textAlign: 'center',
    marginBottom: 25,
  },
  image: {
    width: 250,
    height: 170,
    borderRadius: 20,
    marginBottom: 25,
  },
  info: {
    alignItems: 'center',
    marginBottom: 25,
  },
  name: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#2874A6',
    marginBottom: 8,
  },
  group: {
    fontSize: 18,
    color: '#138D75',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#444444',
    textAlign: 'center',
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#2874A6',
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 12,
    marginBottom: 15,
    width: '100%',
    alignItems: 'center',
  },
  secondButton: {
    backgroundColor: '#138D75',
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
