import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Image } from "expo-image";
import React from "react";
import { Linking, Pressable, ScrollView, StyleSheet, View } from "react-native";

import { GradientBackground } from "@/components/gradient-background";
import { ThemedText } from "@/components/themed-text";

export default function Home() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const color = Colors[colorScheme ?? "light"];

  const dynamicStyles = {
    name: {
      color: "#00d9ff",
    },
    subtitle: {
      color: isDark ? "#00d9ff" : "#0099cc",
    },
    text: {
      color: isDark ? "#cbd5e1" : "#374151",
    },
    infoCard: {
      backgroundColor: isDark
        ? "rgba(26, 31, 58, 0.5)"
        : "rgba(0, 217, 255, 0.08)",
      borderColor: isDark ? "rgba(0, 217, 255, 0.2)" : "rgba(0, 217, 255, 0.2)",
    },
  };

  return (
    <GradientBackground>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <Image
            source={{ uri: "https://chavessdev.vercel.app/killu.jpg" }}
            style={styles.avatar}
          />
          <View style={styles.headerText}>
            <ThemedText
              style={[styles.name, dynamicStyles.name]}
              numberOfLines={2}
            >
              Matheus Chaves Leôncio de Lira
            </ThemedText>
            <ThemedText style={dynamicStyles.text}>
              {"Desenvolvedor de Software | Data Science"}
            </ThemedText>
          </View>
        </View>

        <View style={styles.socialRow}>
          <SocialCard
            icon="linkedin"
            label="LinkedIn"
            url="https://www.linkedin.com/in/matheuschavesdev/"
            color={color.tint}
          />
          <SocialCard
            icon="github"
            label="GitHub"
            url="https://github.com/chxvxxs"
            color={color.tint}
          />
          <SocialCard
            icon="instagram"
            label="Instagram"
            url="https://www.instagram.com/chavessdev/"
            color={color.tint}
          />
        </View>

        <View style={[styles.section, styles.infoCard, dynamicStyles.infoCard]}>
          <ThemedText style={[dynamicStyles.subtitle]}>Contato</ThemedText>
          <ThemedText style={dynamicStyles.text}>
            R. Solmar, 1005 — Paulista, PE — 53435-340
          </ThemedText>
          <ThemedText style={dynamicStyles.text}>(81) 98272-0027</ThemedText>
          <ThemedText style={dynamicStyles.text}>MCLDHY@GMAIL.COM</ThemedText>
        </View>

        <View style={[styles.section, styles.infoCard, dynamicStyles.infoCard]}>
          <ThemedText style={[dynamicStyles.subtitle]}>Objetivo</ThemedText>
          <ThemedText style={dynamicStyles.text}>
            Tornar-me especialista em desenvolvimento Full-Stack e criar uma Software House que contribua para um mundo melhor utilizando-se de tecnologias inovadoras.
          </ThemedText>
        </View> 

        <View style={[styles.section, styles.infoCard, dynamicStyles.infoCard]}>
          <ThemedText style={[dynamicStyles.subtitle]}>
            Desenvolvimento Web
          </ThemedText>
          <ThemedText style={dynamicStyles.text}>
            Criação de sites e aplicações web modernas e responsivas.
          </ThemedText>
        </View>

        <View style={[styles.section, styles.infoCard, dynamicStyles.infoCard]}>
          <ThemedText style={[dynamicStyles.subtitle]}>
            Análise de Dados
          </ThemedText>
          <ThemedText style={dynamicStyles.text}>
            Processamento e visualização de dados para insights valiosos.
          </ThemedText>
        </View>

        <View style={[styles.section, styles.infoCard, dynamicStyles.infoCard]}>
          <ThemedText style={[dynamicStyles.subtitle]}>Backend</ThemedText>
          <ThemedText style={dynamicStyles.text}>
            Desenvolvimento de APIs e serviços robustos e escaláveis.
          </ThemedText>
        </View>
      </ScrollView>
    </GradientBackground>
  );
}

function SocialCard({
  icon,
  label,
  url,
  color,
}: {
  icon: string;
  label: string;
  url: string;
  color: string;
}) {
  return (
    <Pressable
      onPress={() => Linking.openURL(url)}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.8 }]}
    >
      <View style={styles.cardLeft}>
        <FontAwesome name={icon as any} size={20} color={color} />
      </View>
      <View style={styles.cardBody}>
        <ThemedText type="link">{label}</ThemedText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 16, paddingVertical: 24, gap: 16 },
  headerRow: { flexDirection: "row", gap: 12, alignItems: "center" },
  avatar: { width: 96, height: 96, borderRadius: 48 },
  headerText: { flex: 1 },
  name: { flexShrink: 1 },
  section: { gap: 8 },
  socialRow: { flexDirection: "row", gap: 12, marginTop: 8 },
  socialButton: { paddingVertical: 4 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderRadius: 10,
    backgroundColor: "rgba(0, 217, 255, 0.1)",
    borderWidth: 1,
    borderColor: "#00d9ff",
    minWidth: 100,
  },
  cardLeft: { width: 36, alignItems: "center", justifyContent: "center" },
  cardBody: { marginLeft: 8 },
  infoCard: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: "rgba(26, 31, 58, 0.5)",
    borderWidth: 1,
    borderColor: "rgba(0, 217, 255, 0.2)",
    borderLeftColor: "#a855f7",
    borderLeftWidth: 4,
  },
});
