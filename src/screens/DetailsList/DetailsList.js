import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import TopBar from '../../components/TopBar/TopBar';

const DetailsList = ({route}) => {
  const {navigate} = useNavigation();
  const params = route?.params?.key;
  const options = ['upcoming', 'running'];

  return (
    <View>
      <TopBar text={'Tournaments Option'} />
      {options?.map(item => (
        <Pressable
          onPress={() =>
            navigate('TournamentLists', {key: params?.game, option: item})
          }
          style={styles.item}
          key={item?.id}>
          <Text style={styles.itemTitle}>{item}</Text>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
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

export default DetailsList;
