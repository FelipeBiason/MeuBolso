import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import AppInput from '../src/components/AppInput';
import AppButton from '../src/components/AppButton';
import { router } from 'expo-router';
import { signIn } from '../src/services/authService';

export default function Login(){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleLogin() {
        if(!email.trim()||!password.trim()){
            Alert.alert('Atenção', 'Informe e-mail e senha'),
            console.log('Atenção', 'Informe e-mail e senha');
            return;
        }
        try {
            setLoading(true);
            const {error}=await signIn(email.trim(), password);
            if(error){Alert.alert('Erro', error.message);
                console.log('Erro', error.message);
                return
            }
            router.replace('/(app)/home');
        } catch (error) {
            Alert.alert('Erro', error.message || 'Não foi possível entrar.');
        } finally {
            setLoading(false);
        }
    }

    return(
        <KeyboardAvoidingView
        behavior={Platform.OS==='ios'?'padding':undefined}>
        
        <View>
            <Text style={styles.title}>Meu Bolso</Text>
            <Text style={styles.subtitle}>Controle suas finanças</Text>

            <AppInput label="Email" placeholder="seu@email.com" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
            <AppInput label="Senha" secureTextEntry placeholder="******" value={password} onChangeText={setPassword} />
            <AppButton title="Entrar" onPress={handleLogin} loading={loading} />
            <TouchableOpacity onPress={()=>router.push('/register')}>
                <Text style={styles.link}>Criar nova conta</Text>
            </TouchableOpacity>

        </View>
        </KeyboardAvoidingView>

    );
}
    
    const styles = StyleSheet.create({
        container:{
            flex: 1,
            justifyContent: 'center',
            padding: 24,
            backgroundColor: '#f8f9fa',
        },
        title: {
            fontSize: 34,
            fontWeight: '900',
            color: '#7f8c8d',
            textAlign: 'center',
            marginBottom: 32,
        },

        subtitle: {
            color: '#7f8c8d',
            textAlign: 'center',
            marginBottom: 32,
        },

        link: {
            color: '#008f72',
            textAlign: 'center',
            marginTop: 20,
            fontWeight: '700',
        }
    })