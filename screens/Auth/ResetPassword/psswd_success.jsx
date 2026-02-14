import { View, StyleSheet, Text, Image, TouchableOpacity } from 'react-native';

import { useNavigation } from '@react-navigation/native';
import {COLORS,SPACING} from '../../../styles/globals'
import Button from '../../../components/Button';
const Psswd_success = () => {
  const navigation = useNavigation(); 
  const gotoHome=()=>{
    navigation.replace('Layout')
  }
  return (
    <View style={styles.container}>
      <Image
        source={require('../../../assets/images/AnneCreation-mobile-logo.png"')}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.container_2}>
       <Image source={require('../../../assets/images/success.png')} resizeMode="contain" />
        
        <Text style={styles.msgText}>Successful</Text>
        <Text style={styles.congratsText}>
          Congratulations! Your password has been changed. Click continue to login.
        </Text>
        <Button title="continue" onPress={gotoHome}/>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  container_2: {
    flex: 1,
    alignItems: 'center',
    padding: SPACING.md,
  },

  msgText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: SPACING.md,
  },
  congratsText: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: SPACING.md,
    lineHeight: 22,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: 5,
    marginTop: SPACING.md,
    width: '100%',
    alignItems: 'center',
  },
});

export default Psswd_success;
