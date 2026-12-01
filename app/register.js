import React, { useState } from 'react';
import { Alert } from 'react-native';
import { router } from 'expo-router';
import { signUp } from '../src/services/authService';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';

import AppInput from '../src/components/AppInput';
import AppButton from '../src/components/AppButton';

export default function Registro() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleRegister() {
        if (!nome.trim() || !email.trim() || !password) {
            Alert.alert('Atenção', 'Preencha todos os campos.');
            return;
        }
        if (password.length < 6) {
            Alert.alert('Atenção', 'A senha precisa ter pelo menos 6 caracteres.');
            return;
        }
        if (password !== confirmPassword) {
            Alert.alert('Atenção', 'As senhas não coincidem.');
            return;
        }
        try {
            setLoading(true);
            const { error } = await signUp(email, password, nome);
            if (error) { Alert.alert('Erro', error.message); return; }
            Alert.alert('Conta criada', 'Confira seu e-mail para confirmar o cadastro, se a confirmação estiver ativada.');
            router.replace('/');
        } catch (error) {
            Alert.alert('Erro', error.message || 'Não foi possível criar a conta.');
        } finally { setLoading(false); }
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <View>
                <Text style={styles.title}>Criar conta</Text>

                <Text style={styles.subtitle}>
                    Comece a controlar suas finanças
                </Text>

                <AppInput
                    label="Nome"
                    placeholder="Seu nome"
                    value={nome}
                    onChangeText={setNome}
                />

                <AppInput
                    label="Email"
                    placeholder="seu@email.com"
                    autoCapitalize="none"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                />

                <AppInput
                    label="Senha"
                    secureTextEntry
                    placeholder="******"
                    value={password}
                    onChangeText={setPassword}
                />

                <AppInput
                    label="Confirmar senha"
                    secureTextEntry
                    placeholder="******"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                />

                <AppButton title="Criar conta" onPress={handleRegister} loading={loading} />

                <TouchableOpacity onPress={() => router.replace('/')}>
                    <Text style={styles.link}>
                        Já tenho uma conta
                    </Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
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
        marginBottom: 12,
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
    },
});
