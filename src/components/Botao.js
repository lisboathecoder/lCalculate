import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { colors } from "../styles/colors";

/**
 * Botao - Botão individual reutilizável da calculadora
 *
 * Props:
 * - label {string} string - Texto exibido no botão (ex: "7", "+", "=")
 * - tipo {string} 'numero' | 'operacao' | 'igual' |'limpar' | 'especial'
 * - largo {boolean} Se true, o botão ocupa o dobro da largura (botão "0")
 * - onPress {function} função a ser chamada ao pressionar o botão
 */

export default function Botao({
  label,
  tipo = "numero",
  largo = false,
  onPress,
}) {
  // Escolhe a cor de fundo baseado no tipo
  const corFundo =
    {
      numero: colors.CINZA_ESCURO,
      operacao: colors.LARANJA,
      igual: colors.LARANJA,
      limpar: colors.VERMELHO,
      especial: "#505050", // CE, %, +/-
    }[tipo] || colors.CINZA_ESCURO;

  // Escolhe a cor do texto
  const corTexto = tipo === "especial" ? colors.CINZA_CLARO : colors.BRANCO;

  return (
    <TouchableOpacity
      style={[
        styles.botao,
        { backgroundColor: corFundo },
        largo && styles.botaoLargo,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.texto, { color: corTexto }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
    botao: {
        flex: 1,
        marginHorizontal: 6,
        marginVertical: 6,
        borderRadius: 999, // circulo perfeito
        aspectRatio: 1, // sempre quadrado -> vira círculo com borderRadius
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3, // sombra para Android
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    // Botao largo ocupa 2 posições (ex: botão "0")
    largo: {
        flex: 2,
        aspectRatio: undefined, // desativa o 1:1 para poder ser largo
        borderRadius: 50,
        paddingHorizontal: 24,
        height: 72,
    },
    texto: {
        fontSize: 26,
        fontWeight: '500',
    },
});
// end