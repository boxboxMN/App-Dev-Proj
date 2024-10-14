import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ImageBackground, Image, Pressable } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [isFirstPressed, setIsFirstPressed] = useState(false);
  const [isSecondPressed, setIsSecondPressed] = useState(false);
  const [isThirdPressed, setIsThirdPressed] = useState(false);
  const [isFourthPressed, setIsFourthPressed] = useState(false);
  const [isFifthPressed, setIsFifthPressed] = useState(false); // New state for orange1.png

  return (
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

        {/* Parent View to hold icons in two rows */}
        <View style={styles.iconsContainer}>
          {/* Row for yellow1.png and blue1.png */}
          <View style={styles.horizontalIconsContainer}>
            <Pressable
              style={[styles.secondIcon, isSecondPressed && styles.secondIconPressed]}
              onPressIn={() => {
                setIsSecondPressed(true);
                setIsThirdPressed(false); // Reset the blue icon state
                setIsFourthPressed(false); // Reset the purple icon state
                setIsFifthPressed(false); // Reset the orange icon state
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
                setIsSecondPressed(false); // Reset the yellow icon state
                setIsFourthPressed(false); // Reset the purple icon state
                setIsFifthPressed(false); // Reset the orange icon state
              }}
              onPressOut={() => setIsThirdPressed(false)}
            >
              <Image
                source={require('./assets/blue1.png')}
                style={styles.largeImageBlue}
              />
            </Pressable>
          </View>

          {/* Row for purple1.png and orange1.png */}
          <View style={styles.horizontalIconsContainer}>
            <Pressable
              style={[styles.fourthIcon, isFourthPressed && styles.fourthIconPressed]}
              onPressIn={() => {
                setIsFourthPressed(true);
                setIsSecondPressed(false); // Reset the yellow icon state
                setIsThirdPressed(false); // Reset the blue icon state
                setIsFifthPressed(false); // Reset the orange icon state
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
                setIsSecondPressed(false); // Reset the yellow icon state
                setIsThirdPressed(false); // Reset the blue icon state
                setIsFourthPressed(false); // Reset the purple icon state
              }}
              onPressOut={() => setIsFifthPressed(false)}
            >
              <Image
                source={require('./assets/orange1.png')}
                style={styles.largeImageOrange} // New style for orange image
              />
            </Pressable>
          </View>
        </View>
      </ImageBackground>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
    flexDirection: 'column', // Change to column layout
    justifyContent: 'center', // Center the icons
    alignItems: 'center', // Center vertically
    position: 'absolute',
    top: 530, // Adjust this value to place the container below the "Popular" text
    left: 20,
  },
  horizontalIconsContainer: {
    flexDirection: 'row', // Arrange icons side by side
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10, // Space between rows
  },
  secondIcon: {
    padding: 2,
    borderRadius: 5,
  },
  secondIconPressed: {
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#FFD700', // Border color when yellow.png is pressed
  },
  thirdIcon: {
    padding: 2,
    borderRadius: 5,
    marginLeft: 10, // Add margin to separate the icons
  },
  thirdIconPressed: {
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#0000FF', // Border color when blue.png is pressed
  },
  fourthIcon: {
    padding: 2,
    borderRadius: 5,
  },
  fourthIconPressed: {
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#800080', // Border color when purple.png is pressed
  },
  fifthIcon: { // New style for orange icon
    padding: 2,
    borderRadius: 5,
    marginLeft: 10, // Add margin to separate the icons
  },
  fifthIconPressed: { // New pressed style for orange icon
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#FFA500', // Border color when orange.png is pressed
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
    borderRadius: 10, // Adjust if you want rounded corners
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
  largeImageOrange: { // New style for orange image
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
