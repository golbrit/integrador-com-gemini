import { useState } from "react";
import { Text, TextInput, Button, StyleSheet, ScrollView, View } from "react-native-web";

export default function Gemini(){
    const [prompt, setPrompt] = useState ();
    const [resposta, setResposta] =  useState();
    const  enviarPrompt = async ()=>{
         
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?=${apiKey}`;
        const apiKey =``;

        const resposta = await fetch(url, {
            method: 'POST',
            headers: {'CONTENT-TYPE': 'aplication/json'},
            body:JSON.stringify({
                "contents": [
                {
                    "parts": [
                    {
                        "text": prompt
                    }
                    ]
                }
                ]
        })
        })
        const extraido = await resposta.json();
        const text = extraido.candidatres[0].content.parts[0].text;
        setResposta(text);

    }
    
    
    
    return(
        <View>
        <Text>Gemini</Text>

        <TextInput placeholder="Pronpt ao Gemini"
            value={prompt}
            onChangeText={setPrompt}
        ></TextInput>

        <Button onPress={enviarPrompt}
            title="eviar"
            color="#555"
        ></Button>
        <Text>
            {resposta}
        </Text>

        </View>

    )
}