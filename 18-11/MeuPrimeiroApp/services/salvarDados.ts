import AsyncStorage from "@react-native-async-storage/async-storage";

const salvarDados = async (props:{nome:String, idade:String}) => {
  try {
    const usuario = {nome: props.nome, idade: props.idade}
    await AsyncStorage.setItem('@usuario', JSON.stringify(usuario));
    console.log('Dados salvos com sucesso!.  ');
  } catch (error) {
    console.log('Erro ao salvar dados:', error);
  }
};

export default salvarDados;