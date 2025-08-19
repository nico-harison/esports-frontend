import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

export default function TopBar({text}) {
  const {goBack} = useNavigation();

  return (
    <View style={styles.container}>
      {text !== 'Games Lists' && (
        <Text onPress={() => goBack()} style={styles.goBack}>
          Back
        </Text>
      )}
      <Text style={styles.title}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  goBack: {
    position: 'absolute',
    left: 10,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginVertical: 10,
  },
});
