import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  Image,
  ScrollView,
  useWindowDimensions,
  useColorScheme,
} from 'react-native';

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Значення лічильника:', count);
  }, [count]);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Лічильник</Text>

      <Text
        style={[
          styles.counter,
          count === 0 && styles.zero,
          count > 0 && count <= 10 && styles.positive,
          count > 10 && styles.warning,
        ]}
      >
        {count}
      </Text>

      <View style={styles.buttons}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.greenButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => setCount((prev) => prev + 1)}
        >
          <Text style={styles.buttonText}>+</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.redButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => setCount((prev) => Math.max(0, prev - 1))}
        >
          <Text style={styles.buttonText}>−</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.grayButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => setCount(0)}
        >
          <Text style={styles.buttonText}>Скинути</Text>
        </Pressable>
      </View>
    </View>
  );
}

function ProductCard({ title, price, image, isDark }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <Pressable
      style={[
        styles.productCard,
        isDark && styles.darkCard,
      ]}
      onLongPress={() =>
        Alert.alert(
          title,
          `Товар: ${title}\nЦіна: ${price} грн`
        )
      }
    >
      <Image source={{ uri: image }} style={styles.productImage} />

      <Text style={[styles.productTitle, isDark && styles.darkText]}>
        {title}
      </Text>

      <Text style={styles.price}>{price.toLocaleString('uk-UA')} грн</Text>

      <Pressable
        style={({ pressed }) => [
          styles.favoriteButton,
          isFavorite ? styles.favoriteActive : styles.favoriteInactive,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => setIsFavorite((prev) => !prev)}
      >
        <Text style={styles.buttonText}>
          {isFavorite ? 'В обраному ♥' : 'До обраного ♡'}
        </Text>
      </Pressable>
    </Pressable>
  );
}

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Таймер</Text>

      <Text style={styles.timerText}>{seconds} сек.</Text>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          styles.grayButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => setSeconds(0)}
      >
        <Text style={styles.buttonText}>Скинути таймер</Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  const { width } = useWindowDimensions();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const isWideScreen = width >= 600;

  const products = [
    {
      title: 'Навушники',
      price: 1500,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30f?w=500',
    },
    {
      title: 'Смартгодинник',
      price: 2300,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    },
    {
      title: 'Колонка',
      price: 950,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
    },
  ];

  return (
    <ScrollView
      style={[styles.screen, isDark && styles.darkScreen]}
      contentContainerStyle={styles.container}
    >
      <Text style={[styles.title, isDark && styles.darkText]}>
        Мій застосунок
      </Text>

      <Counter />

      <Timer />

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDark && styles.darkText]}>
          Каталог товарів
        </Text>

        <View style={styles.products}>
          {products.map((product) => (
            <View
              key={product.title}
              style={{ width: isWideScreen ? '48%' : '100%' }}
            >
              <ProductCard {...product} isDark={isDark} />
            </View>
          ))}
        </View>
      </View>

      <Text style={[styles.footer, isDark && styles.darkText]}>
        Практична робота №5 • React Native • Expo
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  darkScreen: {
    backgroundColor: '#171923',
  },
  container: {
    flexGrow: 1,
    padding: 16,
    paddingTop: 50,
    gap: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#253858',
    textAlign: 'center',
    marginBottom: 5,
  },
  section: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    gap: 15,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#253858',
  },
  counter: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  zero: {
    color: '#888888',
  },
  positive: {
    color: '#159447',
  },
  warning: {
    color: '#D62828',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 10,
    alignItems: 'center',
  },
  greenButton: {
    backgroundColor: '#159447',
  },
  redButton: {
    backgroundColor: '#D62828',
  },
  grayButton: {
    backgroundColor: '#526477',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonPressed: {
    opacity: 0.55,
  },
  timerText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2874A6',
  },
  products: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DCE3EA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    gap: 10,
  },
  darkCard: {
    backgroundColor: '#292E3D',
    borderColor: '#454B5E',
  },
  productImage: {
    width: '100%',
    height: 130,
    borderRadius: 10,
  },
  productTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#253858',
    textAlign: 'center',
  },
  darkText: {
    color: '#FFFFFF',
  },
  price: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#159447',
  },
  favoriteButton: {
    padding: 12,
    borderRadius: 9,
    width: '100%',
    alignItems: 'center',
  },
  favoriteActive: {
    backgroundColor: '#D62828',
  },
  favoriteInactive: {
    backgroundColor: '#2874A6',
  },
  footer: {
    textAlign: 'center',
    color: '#777777',
    fontSize: 13,
    marginBottom: 20,
  },
});
