import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react'
import {View, Text, TextInput, Button, StyleSheet} from 'react-native'

export default function Cadastro()
{
    const [nomeUsuario, setNomeUsuario] = useState();
    const [senhaUsuario, setSenhaUsuario] = useState();
    const [listaUsuarios, setListaUsuarios] = useState([]);

    const cadastrar = async() => {
        const obj = {nomeUsuario, senhaUsuario

        }
        const copy = [...listaUsuarios, obj];

        await AsyncStorage.setItem('usuarios', JSON.stringify(copy));
        setListaUsuarios(copy);
        alert('Cadastrado');
    }

    return (
        <View>
            <TextInput placeholder='Nome de Usuario'
                value={nomeUsuario} 
                onchangeText={setNomeUsuario}
            ></TextInput>

            <TextInput placeholder='Senha'
                value={senhaUsuario}
                onchangeText={setSenhaUsuario}
                secureTextEntry
            ></TextInput>

            <Button title='Cadastrar' 
            color='#555'
            onPress={cadastrar}
            ></Button>
        </View>
    )
}
