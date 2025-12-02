import AsyncStorage from "@react-native-async-storage/async-storage";


const lerDados = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem('@usuario');

    const usuario = ( jsonValue != null ? JSON.parse(jsonValue) : null );

    console.log('Dados lidos:', usuario);

    return usuario 
  } catch (error) {
    console.log('Erro ao ler dados:', error);
  }
};

export default lerDados