import 'react-native-gesture-handler';
import { useRef } from 'react';
import { Text, View, TouchableOpacity, Animated } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

function HomeScreen() {
  const drop = useRef(new Animated.Value(-300)).current;
  const flash = useRef(new Animated.Value(0)).current;
  const explode = useRef(new Animated.Value(0)).current;
  const bg = useRef(new Animated.Value(0)).current;

  const liberarNuke = () => {
    drop.setValue(-300);
    flash.setValue(0);
    explode.setValue(0);
    bg.setValue(0);

    // bomba cai
    Animated.timing(drop, {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
    }).start(() => {

      // flash branco
      Animated.timing(flash, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }).start(() => {

        // volta do flash
        Animated.timing(flash, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start();

        // fundo vermelho
        Animated.timing(bg, {
          toValue: 1,
          duration: 600,
          useNativeDriver: false,
        }).start();

        // explosão
        Animated.timing(explode, {
          toValue: 3,
          duration: 600,
          useNativeDriver: true,
        }).start();

      });

    });
  };

  const bgColor = bg.interpolate({
    inputRange: [0, 1],
    outputRange: ['#000', '#8B0000'],
  });

  return (
    <Animated.View
      style={{
        flex: 1,
        backgroundColor: bgColor,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* FLASH */}
      <Animated.View
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backgroundColor: 'white',
          opacity: flash,
        }}
      />

      {/* BOMBA */}
      <Animated.Text
        style={{
          position: 'absolute',
          fontSize: 50,
          transform: [{ translateY: drop }],
        }}
      >
        ☢️
      </Animated.Text>

      {/* EXPLOSÃO */}
      <Animated.Text
        style={{
          position: 'absolute',
          fontSize: 120,
          transform: [{ scale: explode }],
        }}
      >
        💥🔥
      </Animated.Text>

      {/* BOTÃO */}
      <TouchableOpacity
        onPress={liberarNuke}
        style={{
          backgroundColor: 'black',
          borderWidth: 2,
          borderColor: 'red',
          padding: 15,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: 'red', fontSize: 18 }}>
          ☢️ LIBERAR NUKE ☢️
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

function Pagina2() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Segunda página 🚀</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Nuke" component={HomeScreen} />
        <Tab.Screen name="Pagina 2" component={Pagina2} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}