import { Alert, Button, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import React, { useEffect, useState } from 'react';

export default function App() {

  const [inputValue, setInputValue] = React.useState('');
  const [text, setText] = React.useState('Guess a number between 1 - 100');
  const [presses, setPresses] = React.useState(1);
  const [randomNumber, setRandomNumber] = React.useState(() => Math.floor(Math.random() * 100) + 1);

  const resetGame = () => {
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
    setPresses(0);
    setText('Guess a number between 1 - 100');
    setInputValue('');
  };

  const handleGuess = () => {
    const number = parseInt(inputValue);
    if (isNaN(number) || number < 1 || number > 100) {
      Alert.alert('Please enter a number between 1 and 100');
      return;
    }

    setPresses(prev => {
      const next = prev + 1;

    if (number === randomNumber) {
      Alert.alert('Congratulations! You guessed the number in ' + presses + ' attempts.');
      resetGame();
    } else if (number < randomNumber) {
      setText('Your guess ' + inputValue + ' is too low! Try again.');
    } else {
      setText('Your guess ' + inputValue + ' is too high! Try again.');
    }

    return next;
    });

    setInputValue('');
  }

  return (
    <SafeAreaView style={styles.container}>
      <View>
      <Text style={{fontSize: 24}}>{text}</Text>
      </View>
      <View>
      <TextInput
      value={inputValue}
      onChangeText={setInputValue}
      style={styles.input}
      keyboardType='numeric'
      />
      </View>
      <View>
      <Button title='MAKE GUESS' onPress={handleGuess}/>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 5,
    padding: 10,
    marginVertical: 5,
    width: 200,
    fontSize: 18
  }
});
