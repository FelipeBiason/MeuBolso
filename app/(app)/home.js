// // ============================================================================
// // ARQUIVO: app/(app)/home.js  (tela PRINCIPAL: saldo, resumo e lista)
// // ----------------------------------------------------------------------------
// // Conceitos: useState, useCallback, useFocusEffect, filter + reduce,
// // componentização (cada "pedaço" da tela é um componente) e FlatList.
// // ============================================================================

// // useCallback: "congela" uma função para ela não ser recriada a cada redesenho.
// import { useCallback, useState } from 'react';
// import { ActivityIndicator, Alert, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// // useFocusEffect: roda um código TODA VEZ que a tela ganha o foco
// // (inclusive quando voltamos de outra tela, como "Nova transação").
// import { router, useFocusEffect } from 'expo-router';
// // Componentes visuais que montam a tela:
// import BalanceCard from '../../src/components/BalanceCard';       // cartão do saldo
// import SummaryCard from '../../src/components/SummaryCard';       // cartões de receitas/despesas
// import TransactionList from '../../src/components/TransactionList'; // lista de transações
// import FloatingButton from '../../src/components/FloatingButton'; // botão redondo "+"
// import AppButton from '../../src/components/AppButton';
// // Serviços = funções que falam com o Supabase ou com recursos do celular.
// import { getCurrentUser, signOut } from '../../src/services/authService';
// import { listTransactions } from '../../src/services/transactionService';
// import {
//   generatePdf
// } from '../../src/services/reportService';


// export default function Home(){
//   // ----- ESTADOS (a memória da tela) -----
//   const [transacoes,setTransacoes]=useState([]);   // lista vinda do banco
//   const [receitas,setReceitas]=useState(0);        // soma de tudo que entrou
//   const [despesas,setDespesas]=useState(0);        // soma de tudo que saiu
//   const [loading,setLoading]=useState(true);       // carregamento INICIAL da tela
//   const [refreshing,setRefreshing]=useState(false);// "puxar para atualizar" (pull to refresh)

//   // ----- BUSCAR DADOS NO BANCO -----
//   // useCallback com [] = a função é criada uma única vez.
//   const carregar=useCallback(async()=>{
//     try{
//       // 1) Descobre quem é o usuário logado.
//       const {user}=await getCurrentUser();
//       // Sem usuário? Volta ao login e encerra.
//       if(!user){router.replace('/');return;}

//       // 2) Busca no Supabase as transações DESTE usuário.
//       const {data,error}=await listTransactions(user.id);
//       if(error){Alert.alert('Erro',error.message);return;}

//       // 3) "data||[]" = se vier vazio/nulo, usa uma lista vazia (evita erro).
//       const lista=data||[];
//       setTransacoes(lista);

//       // 4) Cálculo dos totais:
//       //    .filter -> separa só as transações do tipo desejado
//       //    .reduce -> soma os valores (s = soma acumulada, x = item atual; começa em 0)
//       //    Number(x.valor) -> garante que o valor é número (pode vir como texto)
//       setReceitas(lista.filter(x=>x.tipo==='receita')
//         .reduce((s,x)=>s+Number(x.valor),0));
//       setDespesas(lista.filter(x=>x.tipo==='despesa')
//         .reduce((s,x)=>s+Number(x.valor),0));
//     }finally{setLoading(false);} // terminou (deu certo ou não): tira o "carregando"
//   },[]);

//   // Toda vez que a tela ganhar foco, recarrega os dados.
//   // Assim, ao salvar uma transação nova e voltar, a lista já aparece atualizada.
//   useFocusEffect(useCallback(()=>{carregar();},[carregar]));

//   // Chamada pelo gesto de "puxar a lista para baixo".
//   async function refresh(){setRefreshing(true);await carregar();setRefreshing(false);}

//   // Gera o relatório em PDF (a lógica fica em reportService.js).
//   async function handleGeneratePdf() {

//   try {

//     // Passa a lista e o saldo (receitas - despesas) para o gerador de PDF.
//     await generatePdf(
//       transacoes,
//       receitas - despesas
//     );

//   } catch (error) {

//     // Se algo falhar (ex: sem permissão), avisa o usuário de forma amigável.
//     Alert.alert(
//       'Erro',
//       'Não foi possível gerar o relatório.'
//     );

//   }
// }


//   // Ao tocar em uma transação, abre a tela de edição enviando o "id" como PARÂMETRO.
//   // String(item.id): parâmetros de rota trafegam como texto.
//   function edit(item){
//     router.push({pathname:'/(app)/edit-transaction',params:{id:String(item.id)}});
//   }

//   // Enquanto carrega pela 1ª vez, mostra só uma rodinha girando no centro.
//   if(loading)return <View style={styles.center}><ActivityIndicator size="large"/></View>;

//   // ----- O QUE APARECE NA TELA -----
//   return <View style={styles.container}>
//     {/* Cabeçalho: título à esquerda e link "Perfil" à direita */}
//     <View style={styles.header}>
//       <View><Text style={styles.title}>Meu Bolso</Text><Text style={styles.sub}>Resumo financeiro</Text></View>
//       <TouchableOpacity onPress={()=>router.push('/(app)/profile')}><Text style={styles.profile}>Perfil</Text></TouchableOpacity>
//     </View>

//     {/* Saldo = receitas menos despesas */}
//     <BalanceCard balance={receitas-despesas}/>

//     <AppButton
//   title="Gerar relatório PDF"
//   onPress={handleGeneratePdf}
// />


//     {/* Dois cartões lado a lado (row = linha). O "type" define a cor (verde/vermelho). */}
//     <View style={styles.row}>
//       <SummaryCard title="Receitas" value={receitas} type="receita"/>
//       <SummaryCard title="Despesas" value={despesas} type="despesa"/>
//     </View>

//     <Text style={styles.section}>Últimas transações</Text>

//     {/* Lista rolável. onPress=edit -> ao tocar num item, chama a função edit(item). */}
//     <TransactionList data={transacoes} onPress={edit} refreshing={refreshing} onRefresh={refresh}/>

//     {/* Botão flutuante "+" que leva à tela de nova transação */}
//     <FloatingButton onPress={()=>router.push('/(app)/add-transaction')}/>
//   </View>;
// }
// const styles=StyleSheet.create({
//  container:{flex:1,backgroundColor:'#f8f9fa',padding:24,paddingTop:60},
//  // flexDirection:'row' coloca os filhos lado a lado; space-between empurra um para cada ponta
//  header:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',paddingVertical:16},
//  title:{fontSize:26,fontWeight:'900',color:'#2f3640'},
//  sub:{color:'#7f8c8d'},
//  profile:{color:'#008f72',fontWeight:'700'},
//  row:{flexDirection:'row',marginHorizontal:-4},
//  section:{fontSize:18,fontWeight:'800',marginVertical:10},center:{flex:1,justifyContent:'center',alignItems:'center'}
// });

import { useCallback, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';

import BalanceCard from '../../src/components/BalanceCard';
import SummaryCard from '../../src/components/SummaryCard';
import TransactionList from '../../src/components/TransactionList';

import { getCurrentUser } from '../../src/services/authService';
import { listTransactions } from '../../src/services/transactionService';
import { generatePdf } from '../../src/services/reportService';

export default function Home() {
  const [transacoes, setTransacoes] = useState([]);
  const [receitas, setReceitas] = useState(0);
  const [despesas, setDespesas] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const carregar = useCallback(async () => {
    try {
      const { user } = await getCurrentUser();

      if (!user) {
        router.replace('/');
        return;
      }

      const { data, error } = await listTransactions(user.id);

      if (error) {
        Alert.alert('Erro', error.message);
        return;
      }

      const lista = data || [];

      setTransacoes(lista);

      setReceitas(
        lista
          .filter(x => x.tipo === 'receita')
          .reduce((s, x) => s + Number(x.valor), 0)
      );

      setDespesas(
        lista
          .filter(x => x.tipo === 'despesa')
          .reduce((s, x) => s + Number(x.valor), 0)
      );

    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os dados.');
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  async function refresh() {
    setRefreshing(true);
    await carregar();
    setRefreshing(false);
  }

  async function handleGeneratePdf() {
    try {
      await generatePdf(transacoes, receitas - despesas);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível gerar o relatório.');
    }
  }

  function edit(item) {
    router.push({
      pathname: '/(app)/edit-transaction',
      params: { id: String(item.id) },
    });
  }

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#176B55" />
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* CABEÇALHO */}

      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>SEU CONTROLE FINANCEIRO</Text>
          <Text style={styles.title}>Meu Bolso.</Text>
          <Text style={styles.subtitle}>
            Organize hoje, conquiste amanhã.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => router.push('/(app)/profile')}
        >
          <Ionicons name="person-outline" size={21} color="#176B55" />
        </TouchableOpacity>
      </View>

      {/* SALDO */}

      <BalanceCard balance={receitas - despesas} />

      {/* RECEITAS E DESPESAS */}

      <View style={styles.summary}>
        <SummaryCard
          title="Receitas"
          value={receitas}
          type="receita"
        />

        <SummaryCard
          title="Despesas"
          value={despesas}
          type="despesa"
        />
      </View>

      {/* ATALHOS */}

      <View style={styles.shortcuts}>
        <TouchableOpacity
          style={styles.shortcut}
          onPress={() => router.push('/(app)/add-transaction')}
        >
          <View style={styles.shortcutIcon}>
            <Ionicons name="add-circle-outline" size={21} color="#176B55" />
          </View>
          <Text style={styles.shortcutText}>Nova transação</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.shortcut}
          onPress={handleGeneratePdf}
        >
          <View style={styles.shortcutIcon}>
            <Ionicons name="document-text-outline" size={20} color="#176B55" />
          </View>
          <Text style={styles.shortcutText}>Relatório PDF</Text>
        </TouchableOpacity>
      </View>

      {/* TRANSAÇÕES */}

      <View style={styles.listHeader}>
        <View>
          <Text style={styles.sectionTitle}>Movimentações</Text>
          <Text style={styles.sectionSubtitle}>
            Acompanhe suas últimas atividades
          </Text>
        </View>
      </View>

      <View style={styles.list}>
        <TransactionList
          data={transacoes}
          onPress={edit}
          refreshing={refreshing}
          onRefresh={refresh}
        />
      </View>

      {/* BOTÃO FLUTUANTE */}

      <TouchableOpacity
        style={styles.floating}
        activeOpacity={0.85}
        onPress={() => router.push('/(app)/add-transaction')}
      >
        <Ionicons name="add" size={29} color="#FFFFFF" />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7F5',
    paddingTop: 55,
    paddingHorizontal: 22,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F4F7F5',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  greeting: {
    color: '#82918B',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
  },

  title: {
    color: '#172B25',
    fontSize: 29,
    fontWeight: '900',
    marginTop: 4,
    letterSpacing: -0.8,
  },

  subtitle: {
    color: '#82918B',
    fontSize: 12,
    marginTop: 3,
  },

  profileButton: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: '#E7F3EE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  summary: {
    flexDirection: 'row',
    marginHorizontal: -5,
    marginTop: 3,
  },

  shortcuts: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 3,
    marginBottom: 23,
  },

  shortcut: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    paddingVertical: 14,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8EEEA',
  },

  shortcutIcon: {
    width: 35,
    height: 35,
    borderRadius: 11,
    backgroundColor: '#E7F3EE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },

  shortcutText: {
    color: '#24483B',
    fontWeight: '700',
    fontSize: 11,
    flexShrink: 1,
  },

  listHeader: {
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '900',
    color: '#172B25',
  },

  sectionSubtitle: {
    fontSize: 11,
    color: '#82918B',
    marginTop: 4,
  },

  list: {
    flex: 1,
  },

  floating: {
    position: 'absolute',
    bottom: 25,
    right: 24,
    width: 58,
    height: 58,
    borderRadius: 19,
    backgroundColor: '#176B55',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#104C3D',
    shadowOpacity: 0.2,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 4 },
  },
});
