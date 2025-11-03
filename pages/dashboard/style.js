import { StyleSheet } from 'react-native';

const PRIMARY_COLOR = '#007bff'; // Azul principal para botões e seleção
const SECONDARY_COLOR = '#0366D6'; // Um azul mais escuro para o texto principal
const BACKGROUND_COLOR = '#FFFFFF';
const TEXT_COLOR = '#333';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR, // Fundo branco na área de conteúdo
    paddingHorizontal: 20,
  },
  
  // --- Cabeçalho ---
  header: {
    paddingTop: 30, // Espaço no topo
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: SECONDARY_COLOR,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  
  // --- Cartão Principal ---
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    marginBottom: 20,
    // Sombra sutil para imitar o efeito "flutuante" do web
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: TEXT_COLOR,
    marginBottom: 20,
  },

  // --- 1. Stepper (Topo do Rastreamento) ---
  stepperContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    backgroundColor: '#e9ecef', // Fundo claro para os steps
    borderRadius: 5,
  },
  stepperItem: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 5,
    backgroundColor: '#ccc', // Cor padrão (cinza)
    alignItems: 'center',
    justifyContent: 'center',
    // O design original usa um triângulo para a divisa, 
    // o que é difícil no RN. Usamos um padding e cores para simular.
  },
  stepperActive: {
    backgroundColor: PRIMARY_COLOR, // Cor do item ativo (Azul forte)
    zIndex: 1, // Garante que o item ativo sobreponha as bordas
  },
  stepperCompleted: {
    backgroundColor: SECONDARY_COLOR, // Cor do item completo (Azul um pouco mais escuro)
  },
  stepperText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
    textAlign: 'center',
  },
  
  // --- 2. Timeline (Rastreamento Detalhado) ---
  timelineContainer: {
    paddingLeft: 10,
  },
  timelineRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  timelineMarkerContainer: {
    width: 20, // Largura para o círculo e linha
    alignItems: 'center',
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: PRIMARY_COLOR, // Ponto azul
    zIndex: 10, // Para ficar por cima da linha
  },
  timelineLine: {
    flex: 1, // Ocupa o espaço entre os pontos
    width: 2,
    backgroundColor: PRIMARY_COLOR,
    marginTop: -2, // Sobrepõe um pouco o ponto
    marginBottom: -2,
  },
  timelineContent: {
    flex: 1,
    paddingLeft: 15,
  },
  statusText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: SECONDARY_COLOR,
    marginBottom: 2,
  },
  dateText: {
    fontSize: 13,
    color: '#666',
  },
  locationText: {
    fontSize: 13,
    color: '#444',
    marginTop: 5,
  },
  
  // --- 3. Estimativa de Entrega ---
  estimateText: {
    marginTop: 30,
    fontSize: 16,
    color: '#666',
    alignSelf: 'flex-end',
    fontWeight: 'bold',
  },
  estimateValue: {
    color: SECONDARY_COLOR,
    fontSize: 16,
  }
});