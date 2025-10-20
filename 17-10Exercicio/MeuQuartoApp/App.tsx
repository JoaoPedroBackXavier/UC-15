import { StatusBar } from 'expo-status-bar';
import { Image, StyleSheet, Text, View } from 'react-native';
import Foto from './Foto';
import Status from './Status';
import FotoComNome from './FotoComNome';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={{marginTop: 60, marginBottom: 40, flex: -1, flexDirection: "row",  alignItems: "space-between", justifyContent: "space-between", width: 350}}>
        <View style={{flex: 1, flexDirection: "row"}}>
          <Text style={{fontSize: 30, letterSpacing: 3}} >JohnSigma</Text>
          <Image source={require('./assets/setinha.png')} style={{width: 30, marginTop: 12}} />
        </View>
        
        <View style={{flexDirection: "row", padding: 10, gap: 10}}>
          <Image source={require('./assets/add.png')} style={{width: 30}} />
          <Image source={require('./assets/menu.png')} style={{width: 30}} />
        </View>
      </View>
      <View style={[styles.container2]}>
        <Foto
          escala={120}
          source={require('./assets/perfil.webp')}
        />  
        <Status numero={12} titulo='publicaçoes' /> 
        <Status numero={1352} titulo='seguidores' /> 
        <Status numero={661} titulo='seguindo' /> 
      </View>
      <View style={{width:350, marginTop: 30}}>
        <Text style={{fontWeight: 'bold', fontSize:20}}>John</Text>
        <Text>🕶️ Frio como o aço.</Text>
        <Text>🧠 Sem sono, sem dúvida, sem limites.</Text>
        <Text>💰 Eles tentam ser o que eu já superei.</Text>
      </View>
      <View style={{marginTop: 15,flex: 0, flexDirection: "row", justifyContent: "space-between", width: 350, height: 40, }}>
        <View
          style={{ borderWidth: 1, borderRadius: 4, borderColor: "gray", alignItems: "center", justifyContent: "center", width: 300 }} 
        ><Text>Editar perfil</Text></View>  
        <View
          style={{ height: 40, borderWidth: 1, borderRadius: 4, borderColor: "gray", padding: 5, alignItems: "center", justifyContent: "center" }} 
        ><Image source={require('./assets/amigo.png')} style={{width: 30}} /></View>  
      </View>
      <View style={{width: 350, flexDirection: "row", marginTop: 30, gap: 15}}>
        <FotoComNome source={require('./assets/thomas.webp')} escala={70} nome='thomas'  ></FotoComNome>
        <FotoComNome source={require('./assets/valter.webp')} escala={70} nome='walter'  ></FotoComNome>
        <FotoComNome source={require('./assets/wick.webp')} escala={70} nome='wick'  ></FotoComNome>
        <FotoComNome source={require('./assets/terno.webp')} escala={70} nome='Roger'  ></FotoComNome>
      </View>
      
      <View style={{width: 350, flexDirection: "row", marginTop: 30, justifyContent: "space-around"}}>
        <Image source={require('./assets/grade.png')} style={{width: 35,height: 35, marginTop: 12}} />
        <Image source={require('./assets/play.png')} style={{width: 35,height: 35, marginTop: 12}} />
        <Image source={require('./assets/quadro.png')} style={{width: 35,height: 35, marginTop: 12}} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    // justifyContent: 'center',
  },
  container2: {
    flex: -1,
    flexDirection: "row",
    justifyContent: 'space-between',
    // backgroundColor: '#000000ff',
    height: 116,
    width: 350,
    // alignItems: 'flex-start'
  }
});
