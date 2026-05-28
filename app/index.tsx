import { Link } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const [contador, setContador] = useState(0);

  const incrementar = () => setContador(contador + 1);
  const decrementar = () => setContador(contador - 1);
  const resetar = () => setContador(0);

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>Meu App de Contador</Text>

      <Text style={estilos.valorContador}>{contador}</Text>

      <View style={estilos.linhaBotoes}>
        <TouchableOpacity style={estilos.botao} onPress={incrementar}>
          <Text style={estilos.textoBotao}>+1</Text>
        </TouchableOpacity>

        <TouchableOpacity style={estilos.botao} onPress={decrementar}>
          <Text style={estilos.textoBotao}>-1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[estilos.botao, estilos.botaoReset]}
          onPress={resetar}
        >
          <Text style={estilos.textoBotao}>Reset</Text>
        </TouchableOpacity>
      </View>

      {/* NOVO: Link para a tela Sobre */}
      <Link href="/sobre" asChild>
        <TouchableOpacity style={estilos.botaoSobre}>
          <Text style={estilos.textoBotao}>ℹ️ Sobre o App</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 40,
  },
  valorContador: {
    fontSize: 72,
    fontWeight: "bold",
    color: "#4CAF50",
    marginBottom: 40,
  },
  linhaBotoes: {
    flexDirection: "row",
    gap: 15,
  },
  botao: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    minWidth: 80,
    alignItems: "center",
  },
  botaoReset: {
    backgroundColor: "#FF3B30",
  },
  botaoSobre: {
    backgroundColor: "#555",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 50,
    alignItems: "center",
  },
  textoBotao: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
