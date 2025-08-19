import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';
import TopBar from '../../components/TopBar/TopBar';

export default function Home() {
  const {navigate} = useNavigation();

  const games = [
    {game: 'csgo', name: 'Counter Strike', id: 0},
    {game: 'dota2', name: 'Dota 2', id: 1},
    {game: 'lol', name: 'League of Legends', id: 2},
  ];

  return (
    <View style={styles.container}>
      <TopBar text={'Games Lists'} />
      {games?.map(item => (
        <Pressable
          onPress={() => navigate('DetailsList', {key: item})}
          style={styles.item}
          key={item?.id}>
          <Text style={styles.itemTitle}>{item?.name}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginVertical: 10,
  },
  item: {
    height: 100,
    width: '95%',
    marginTop: 10,
    borderRadius: 10,
    alignSelf: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1BA3A',
  },
  itemTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
});
