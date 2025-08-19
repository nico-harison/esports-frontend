import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  Linking,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import TopBar from '../../components/TopBar/TopBar';

const TournamentDetails = ({route}) => {
  const data = route?.params?.tournamentData || tournamentData;

  const renderMatch = ({item}) => (
    <View style={styles.matchCard}>
      <Text style={styles.matchName}>{item.name}</Text>
      <Text>Status: {item.status}</Text>
      <Text>Scheduled: {item.scheduled_at}</Text>
      {item.streams_list?.length > 0 && (
        <TouchableOpacity
          onPress={() => {
            Linking.openURL(item.streams_list[0].raw_url);
          }}>
          <Text style={styles.streamLink}>Watch Stream</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const renderTeam = ({item}) => (
    <View style={styles.teamCard}>
      {item.image_url && (
        <Image source={{uri: item.image_url}} style={styles.teamLogo} />
      )}
      <Text style={styles.teamName}>{item.name}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Tournament Info */}
      <TopBar text={'Tournament Details'} />
      <Text style={styles.title}>{data.name}</Text>
      <Text style={styles.subtitle}>
        {data.league?.name} - {data.serie?.full_name}
      </Text>
      <Text style={styles.info}>Game: {data.videogame?.name}</Text>
      <Text style={styles.info}>Region: {data.region}</Text>
      <Text style={styles.info}>Type: {data.type}</Text>

      {/* Matches */}
      <Text style={styles.sectionTitle}>Teams</Text>
      <FlatList
        data={data.teams}
        keyExtractor={item => item.id.toString()}
        renderItem={renderTeam}
        horizontal
        showsHorizontalScrollIndicator={false}
      />

      <Text style={styles.sectionTitle}>Matches</Text>
      <FlatList
        data={data.matches}
        keyExtractor={item => item.id.toString()}
        renderItem={renderMatch}
        scrollEnabled={false}
      />

      {/* Teams */}
    </ScrollView>
  );
};

const tournamentData = {
  id: 17288,
  name: 'Group B',
  type: 'online',
  league: {name: 'CCT'},
  serie: {full_name: 'Series 4 season 2 2025'},
  videogame: {name: 'Dota 2'},
  region: 'WEU',
  matches: [
    {
      id: 1218564,
      name: 'L1GA vs KALMY',
      status: 'finished',
      scheduled_at: '2025-08-16T14:00:00Z',
      streams_list: [{raw_url: 'https://kick.com/cct_dota'}],
    },
    {
      id: 1218565,
      name: 'ES vs TNL',
      status: 'finished',
      scheduled_at: '2025-08-16T17:00:00Z',
      streams_list: [{raw_url: 'https://kick.com/cct_dota'}],
    },
  ],
  teams: [
    {
      id: 134134,
      name: 'L1ga Team',
      image_url:
        'https://cdn.pandascore.co/images/team/image/134134/155px_l1ga_team_lightmode.png',
    },
    {
      id: 134208,
      name: 'Kalmychata',
      image_url:
        'https://cdn.pandascore.co/images/team/image/134208/148px_kalmychata_allmode.png',
    },
  ],
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 16, backgroundColor: '#fff'},
  title: {fontSize: 22, fontWeight: 'bold', marginBottom: 4},
  subtitle: {fontSize: 16, color: '#555', marginBottom: 10},
  info: {fontSize: 14, color: '#444'},
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  matchCard: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  matchName: {fontSize: 16, fontWeight: '600'},
  streamLink: {color: 'blue', marginTop: 5},
  teamCard: {
    alignItems: 'center',
    marginRight: 16,
  },
  teamLogo: {width: 60, height: 60, resizeMode: 'contain'},
  teamName: {marginTop: 5, fontSize: 12, fontWeight: '500'},
  itemTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginVertical: 10,
  },
});

export default TournamentDetails;
