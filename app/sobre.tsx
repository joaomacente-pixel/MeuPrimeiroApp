import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Sobre() {
  return (
    <View style={estilos.container}>
      {/* NOVO: Imagem no topo */}
      <Image
        source={require("../assets/images/icon.png")}
        style={estilos.logo}
      />

      <Text style={estilos.titulo}>📱 Sobre este App</Text>

      <View style={estilos.card}>
        <Text style={estilos.texto}>
          Este aplicativo foi criado como parte do aprendizado de React Native
          com Expo.
        </Text>

        <Text style={estilos.subtitulo}>🚀 Tecnologias utilizadas:</Text>
        <Text style={estilos.listaItem}>• React Native</Text>
        <Text style={estilos.listaItem}>• Expo</Text>
        <Text style={estilos.listaItem}>• TypeScript</Text>
        <Text style={estilos.listaItem}>• Expo Router</Text>

        <Text style={[estilos.texto, { marginTop: 20 }]}>
          Desenvolvido por: [Gilberto, João, Haru & Gabriel]
        </Text>
      </View>

      <TouchableOpacity style={estilos.botao} onPress={() => router.back()}>
        <Text style={estilos.textoBotao}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    // Gradiente visual com degrade de fundo
    backgroundColor: "#f0f4f8",
  },
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1a1a2e",
    marginBottom: 20,
    letterSpacing: 1,
  },
  valorContador: {
    fontSize: 88,
    fontWeight: "bold",
    color: "#16213e",
    marginBottom: 30,
    // Sombra no texto
    textShadowColor: "rgba(0, 0, 0, 0.1)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  linhaBotoes: {
    flexDirection: "row",
    gap: 20,
    marginBottom: 40,
  },
  botao: {
    backgroundColor: "#0f3460",
    paddingHorizontal: 25,
    paddingVertical: 14,
    borderRadius: 30,
    minWidth: 90,
    alignItems: "center",
    // Sombra no botão
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5, // Sombra no Android
  },
  botaoReset: {
    backgroundColor: "#e94560",
  },
  botaoSobre: {
    backgroundColor: "#533483",
    paddingHorizontal: 25,
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
