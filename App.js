import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, Text } from 'react-native';

const Card = (props) => {
  return <View style={styles.card}>
    <View style={styles.circle}>
      <Text style={styles.letter}>{props.name[0]}</Text>
    </View>
    <View style={styles.info}>
      <Text style={styles.name}>{props.name}</Text>
      <Text style={styles.major}>{props.major}</Text>
    </View>
  </View>
};

export default function App() {
    const [students,setStudents]=useState([]);
useEffect(() => {
  fetch('http://localhost:5213/api/Student')
    .then((response) => response.json())
    .then((data) => {
      console.log("Fetched students:", data);
      setStudents(data);
    })
    .catch((error) => console.error(error));
}, []);
  return <View style={styles.container}>
    <View style={styles.header}>
      <Text style={styles.title}>Student List</Text>
    </View>
    <ScrollView>
      {students.map((obj) => <Card key={obj.id} name={obj.name} major={obj.major}/>)}
    </ScrollView>
  </View>;
}

const styles = StyleSheet.create({
 container: {
    backgroundColor: 'beige',
    flex: 1,
    padding: 20,
  },
  header : {
    backgroundColor: 'navy',
    borderRadius: 10,
  },
  title : {
    fontSize: 32,
    fontWeight: 700,
    color : 'white',
    textAlign: 'center',
    padding: 10,

  },
  card : {
    backgroundColor: 'white',
    flexDirection: 'row',
    marginTop: 10,
    padding: 12,
    borderRadius: 10,
    gap: 10,
  },
  circle : {
    width: 75,
    height: 75,
    backgroundColor: 'navy',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '50%',
  },
  letter : {
    color: 'beige',
    fontSize: 32,
    fontWeight: 700,
  },
  name : {
    fontSize: 24,
  },
  major : {
    fontSize: 20,
  },
  info : {
    gap: 8,
  },
});
