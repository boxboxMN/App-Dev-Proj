import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ImageBackground, Image, Pressable, SafeAreaView } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [isFirstPressed, setIsFirstPressed] = useState(false);
  const [isSecondPressed, setIsSecondPressed] = useState(false);
  const [isThirdPressed, setIsThirdPressed] = useState(false);
  const [isFourthPressed, setIsFourthPressed] = useState(false);
  const [isFifthPressed, setIsFifthPressed] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <ImageBackground
          source={require('./assets/7.png')}
          style={styles.background}
        >
          <Pressable
            style={[styles.icon, isFirstPressed && styles.iconPressed]}
            onPressIn={() => setIsFirstPressed(true)}
            onPressOut={() => setIsFirstPressed(false)}
          >
            <Image
              source={require('./assets/icon1.png')}
              style={styles.image}
            />
          </Pressable>
          <Text style={styles.text}>Popular</Text>
          <Text style={styles.text2}>See All</Text>

          <View style={styles.iconsContainer}>
            <View style={styles.horizontalIconsContainer}>
              <Pressable
                style={[styles.secondIcon, isSecondPressed && styles.secondIconPressed]}
                onPressIn={() => {
                  setIsSecondPressed(true);
                  setIsThirdPressed(false);
                  setIsFourthPressed(false);
                  setIsFifthPressed(false);
                }}
                onPressOut={() => setIsSecondPressed(false)}
              >
                <Image
                  source={require('./assets/yellow1.png')}
                  style={styles.largeImage}
                />
              </Pressable>

              <Pressable
                style={[styles.thirdIcon, isThirdPressed && styles.thirdIconPressed]}
                onPressIn={() => {
                  setIsThirdPressed(true);
                  setIsSecondPressed(false);
                  setIsFourthPressed(false);
                  setIsFifthPressed(false);
                }}
                onPressOut={() => setIsThirdPressed(false)}
              >
                <Image
                  source={require('./assets/blue1.png')}
                  style={styles.largeImageBlue}
                />
              </Pressable>
            </View>

            <View style={styles.horizontalIconsContainer}>
              <Pressable
                style={[styles.fourthIcon, isFourthPressed && styles.fourthIconPressed]}
                onPressIn={() => {
                  setIsFourthPressed(true);
                  setIsSecondPressed(false);
                  setIsThirdPressed(false);
                  setIsFifthPressed(false);
                }}
                onPressOut={() => setIsFourthPressed(false)}
              >
                <Image
                  source={require('./assets/purple1.png')}
                  style={styles.largeImagePurple}
                />
              </Pressable>

              <Pressable
                style={[styles.fifthIcon, isFifthPressed && styles.fifthIconPressed]}
                onPressIn={() => {
                  setIsFifthPressed(true);
                  setIsSecondPressed(false);
                  setIsThirdPressed(false);
                  setIsFourthPressed(false);
                }}
                onPressOut={() => setIsFifthPressed(false)}
              >
                <Image
                  source={require('./assets/orange1.png')}
                  style={styles.largeImageOrange}
                />
              </Pressable>
            </View>
          </View>
        </ImageBackground>
        <StatusBar style="auto" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffff', 
    
  },
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 37,
    paddingTop: 20,
  },
  icon: {
    position: 'absolute',
    top: 50,
    right: 20,
    padding: 2,
    borderRadius: 5,
  },
  iconPressed: {
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#5b1879',
  },
  iconsContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 530,
    left: 20,
  },
  horizontalIconsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  secondIcon: {
    padding: 2,
    borderRadius: 5,
  },
  secondIconPressed: {
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#FFD700',
  },
  thirdIcon: {
    padding: 2,
    borderRadius: 5,
    marginLeft: 10,
  },
  thirdIconPressed: {
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#0000FF',
  },
  fourthIcon: {
    padding: 2,
    borderRadius: 5,
  },
  fourthIconPressed: {
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#800080',
  },
  fifthIcon: {
    padding: 2,
    borderRadius: 5,
    marginLeft: 10,
  },
  fifthIconPressed: {
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#FFA500',
  },
  image: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    borderRadius: 50,
  },
  largeImage: {
    width: 170,
    height: 170,
    resizeMode: 'contain',
    borderRadius: 10,
  },
  largeImageBlue: {
    width: 170,
    height: 170,
    resizeMode: 'contain',
    borderRadius: 10,
  },
  largeImagePurple: {
    width: 170,
    height: 170,
    resizeMode: 'contain',
    borderRadius: 10,
  },
  largeImageOrange: {
    width: 170,
    height: 170,
    resizeMode: 'contain',
    borderRadius: 10,
  },
  text: {
    color: 'black',
    fontSize: 16,
    top: 60,
    right: 150,
    fontWeight: 'bold',
  },
  text2: {
    color: 'black',
    fontSize: 16,
    top: 40,
    left: 150,
    fontWeight: 'bold',
  },
});
