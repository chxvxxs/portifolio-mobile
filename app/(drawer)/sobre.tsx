import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import { GradientBackground } from "@/components/gradient-background";
import { ThemedText } from "@/components/themed-text";
import { useColorScheme } from "@/hooks/use-color-scheme";

interface SectionProps {
  icon: string;
  title: string;
  description: string;
  isDark: boolean;
}

function Section({ icon, title, description, isDark }: SectionProps) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <MaterialCommunityIcons name={icon as any} size={28} color="#00d9ff" />
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          {title}
        </ThemedText>
      </View>
      <ThemedText
        style={[
          styles.sectionDescription,
          { color: isDark ? "#cbd5e1" : "#374151" },
        ]}
      >
        {description}
      </ThemedText>
    </View>
  );
}

export default function Sobre() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  return (
    <GradientBackground>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <MaterialCommunityIcons
            name="information-outline"
            size={48}
            color="#00d9ff"
          />
          <ThemedText type="title" style={styles.mainTitle}>
            Sobre este App
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Portfólio Interativo do Desenvolvedor
          </ThemedText>
        </View>

        <Section
          icon="react"
          title="Tecnologia"
          description="Construído com React Native + Expo, utilizando Expo Router para navegação baseada em arquivos. Suporta modo claro/escuro dinâmico e integração com APIs públicas."
          isDark={isDark}
        />

        <Section
          icon="code-braces"
          title="Stack Técnico"
          description="React Native 0.81.5 • Expo 54.0 • TypeScript • Expo Router • React Navigation • TailwindCSS • Material Community Icons"
          isDark={isDark}
        />

        <Section
          icon="palette"
          title="Design"
          description="Interface futurística com paleta de cores: Preto profundo, Cinza escuro, Ciano vibrante e Roxo. Gradientes personalizados e animações suaves."
          isDark={isDark}
        />

        <Section
          icon="cloud-check"
          title="Funcionalidades"
          description="• Tema dinâmico (Claro/Escuro) | Links para redes sociais | Consumo de API GitHub | Portfólio de projetos | Informações de experiência e formação | Interface responsiva"
          isDark={isDark}
        />

        <Section
          icon="github"
          title="Repositórios"
          description="Acesse projetos públicos no GitHub. O app integra com a API GitHub para listar repositórios, linguagens e estatísticas em tempo real."
          isDark={isDark}
        />

        <View style={styles.footer}>
          <ThemedText type="subtitle" style={styles.footerText}>
            Desenvolvido por Matheus Chaves
          </ThemedText>
          <ThemedText style={styles.footerSubtext}>Portfolio • 2025</ThemedText>
        </View>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
    paddingTop: 16,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: "700",
    marginTop: 12,
    color: "#00d9ff",
  },
  subtitle: {
    fontSize: 14,
    marginTop: 8,
    color: "#6b7280",
  },
  section: {
    backgroundColor: "rgba(0, 217, 255, 0.08)",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftColor: "#0099cc",
    borderLeftWidth: 4,
    borderColor: "rgba(0, 217, 255, 0.2)",
    borderWidth: 1,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0099cc",
    marginLeft: 12,
    flex: 1,
  },
  sectionDescription: {
    fontSize: 14,
    lineHeight: 22,
  },
  footer: {
    alignItems: "center",
    paddingVertical: 24,
    borderTopColor: "#d1d5db",
    borderTopWidth: 1,
    marginTop: 24,
  },
  footerText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0099cc",
  },
  footerSubtext: {
    fontSize: 12,
    marginTop: 8,
    color: "#7c3aed",
  },
});
