import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
// Você pode usar o react-native-vector-icons para os ícones
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './style';

// --- Dados de Exemplo para o Timeline ---
const timelineData = [
  { 
    id: 1, 
    status: 'Pedido Recebido, em preparação para envio', 
    date: '09 - 07 - 2025 (09:00 AM)', 
    location: null 
  },
  { 
    id: 2, 
    status: 'Pedido em Rota de Entrega', 
    date: '09 - 07 - 2025 (14:00 PM)', 
    location: 'Manaus - (AM)   Porto Velho - (RO)' 
  },
  { 
    id: 3, 
    status: 'Pedido chegou no Centro de Distribuição de Porto Velho - (RO)', 
    date: '11 - 07 - 2025 (10:00 AM)', 
    location: null 
  },
  { 
    id: 4, 
    status: 'Pedido em Rota de Entrega', 
    date: '11 - 07 - 2025 (15:00 PM)', 
    location: 'Porto Velho (RO)   Aracaju - (SE)' 
  },
  { 
    id: 5, 
    status: 'Pedido a caminho da Indústria Beira Mar', 
    date: '15 - 07 - 2025 (00:00 PM)', 
    location: null 
  },
  { 
    id: 6, 
    status: 'Pedido Entregue', 
    date: null, 
    location: null 
  },
];

// --- Componente da Linha do Tempo (Timeline) ---
const TimelineItem = ({ data, isLast }) => (
  <View style={styles.timelineRow}>
    {/* Coluna do Círculo e Linha */}
    <View style={styles.timelineMarkerContainer}>
      <View style={styles.timelineDot} />
      {/* A linha de conexão não aparece no último item */}
      {!isLast && <View style={styles.timelineLine} />}
    </View>

    {/* Coluna do Conteúdo */}
    <View style={styles.timelineContent}>
      <Text style={styles.statusText}>{data.status}</Text>
      {data.date && <Text style={styles.dateText}>{data.date}</Text>}
      {data.location && <Text style={styles.locationText}>{data.location}</Text>}
    </View>
  </View>
);


// --- Componente da Tela Principal ---
export default function GerenciamentoPedidos() {
  
  // Array com os estágios de rastreamento para o topo
  const stages = ['Em preparo', 'A caminho', 'Pedido entregue'];
  const currentStage = 1; // 0: Em preparo, 1: A caminho, 2: Entregue

  return (
    // O View principal pode ser envolvido por um Safe Area View
    <ScrollView style={styles.container}> 
      <View style={styles.header}>
        <Text style={styles.headerTitle}>GERENCIAMENTO DE PEDIDOS:</Text>
        <Text style={styles.headerSubtitle}>Administração de pedidos feitos na empresa</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Rastreamento do pedido</Text>

        {/* --- 1. Topo do Rastreamento (Stepper) --- */}
        <View style={styles.stepperContainer}>
          {stages.map((stage, index) => (
            <TouchableOpacity 
              key={index} 
              style={[
                styles.stepperItem,
                index === currentStage && styles.stepperActive, // Estilo do item ativo
                index < currentStage && styles.stepperCompleted // Estilo do item completo
              ]}
              disabled={true}
            >
              <Text style={styles.stepperText}>{stage}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* --- 2. Linha do Tempo de Rastreamento --- */}
        <View style={styles.timelineContainer}>
          {timelineData.map((item, index) => (
            <TimelineItem 
              key={item.id} 
              data={item} 
              isLast={index === timelineData.length - 1} 
            />
          ))}
        </View>
        
        {/* --- 3. Estimativa de Entrega --- */}
        <Text style={styles.estimateText}>
          Estimativa de entrega: <Text style={styles.estimateValue}>15/07/25 11:00</Text>
        </Text>
        
      </View>
    </ScrollView>
  );
}