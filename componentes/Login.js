import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import { View, Button, StyleSheet, Text, TextInput } from "react-native-web";

export default function Login(){
const [nomeUsuario, setNomeUsuario] = useState ();
const [senhaUsuario, setSenhaUsuario] = useState();
const entrar = async()=>{
    const data = await AsyncStorage.getItem('usuarios');
    const listaUsuarios = data ? (JSON.parse(data)) : [];
    let isValid = false;

    
    for (const index in listaUsuarios){
        if(listaUsuarios[index].nomeUsuario === nomeUsuario && listaUsuarios[index].senhaUsuario === senhaUsuario){
            isValid = true;
            break;
        }
    }
    if (isValid){
        alert(nomeUsuario +"pode entrar");
    }else{
        alert(nomeUsuario+" usuario não encontrado");
    }
}

    return(
        <View>
            <Text>
                suave
            </Text>
            <TextInput placeholder='Nome de Usuario'
                value={nomeUsuario} 
                onchangeText={setNomeUsuario}
            ></TextInput>

            <TextInput placeholder='Senha'
                value={senhaUsuario}
                onchangeText={setSenhaUsuario}
                secureTextEntry
            ></TextInput>

            <Button title="Logar" blor='#28a745' onPress={entrar}></Button>
        </View>
    )
}