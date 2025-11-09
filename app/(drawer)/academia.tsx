import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import { GradientBackground } from "@/components/gradient-background";
import { ThemedText } from "@/components/themed-text";
import { useColorScheme } from "@/hooks/use-color-scheme";

interface EducationItemProps {
  icon: string;
  title: string;
  institution: string;
  period: string;
  description?: string;
  isDark: boolean;
}

function EducationItem({
  icon,
  title,
  institution,
  period,
  description,
  isDark,
}: EducationItemProps) {
  return (
    <View style={styles.educationCard}>
      <View style={styles.cardHeader}>
        <View style={styles.iconBox}>
          <MaterialCommunityIcons
            name={icon as any}
            size={24}
            color="#00d9ff"
          />
        </View>
        <View style={styles.cardTitleContainer}>
          <ThemedText
            type="subtitle"
            style={[styles.title, { color: isDark ? "#cbd5e1" : "#1f2937" }]}
          >
            {title}
          </ThemedText>
          <ThemedText style={styles.institution}>{institution}</ThemedText>
          <ThemedText style={styles.period}>{period}</ThemedText>
        </View>
      </View>
      {description && (
        <ThemedText
          style={[
            styles.description,
            { color: isDark ? "#cbd5e1" : "#374151" },
          ]}
        >
          {description}
        </ThemedText>
      )}
    </View>
  );
}

export default function Academia() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  return (
    <GradientBackground>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <MaterialCommunityIcons name="school" size={48} color="#00d9ff" />
          <ThemedText type="title" style={styles.mainTitle}>
            Formação Acadêmica
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Educação e Desenvolvimento Profissional
          </ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Ensino Superior
          </ThemedText>

          <EducationItem
            icon="school"
            title="Tecnólogo em Sistemas para Internet"
            institution="Universidade Católica de Pernambuco (UNICAP)"
            period="2024 - 2026"
            description="Formação superior em desenvolvimento web e sistemas computacionais, com foco em arquitetura moderna e práticas de desenvolvimento ágil."
            isDark={isDark}
          />
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Ensino Técnico
          </ThemedText>

          <EducationItem
            icon="school"
            title="Técnico em Desenvolvimento de Sistemas"
            institution="Escola Técnica Estadual Porto Digital"
            period="2021 - 2023"
            description="Formação técnica com foco em lógica de programação, desenvolvimento de sistemas, banco de dados e metodologias de desenvolvimento."
            isDark={isDark}
          />
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Cursos e Certificações
          </ThemedText>

          <EducationItem
            icon="book-open"
            title="Alura One - Formação Back-End Java"
            institution="Alura | Oracle"
            period="Jan 2025 - Dez 2025"
            description="Especialização em desenvolvimento Back-End com a linguagem java, criação e consumo de APIS."
            isDark={isDark}
          />

          <EducationItem
            icon="code-braces"
            title="FAST - Cibersegurança"
            institution="Cesar School"
            period="Out 2025 - Dez 2025"
            description="Formação acelerada gratuita para formação de profissionais. Foco em preparar para o mercado de trabalho da área de segurança digital, passando confiança e conhecimento durante a jornada."
            isDark={isDark}
          />
        </View>

        <View style={styles.footer}>
          <MaterialCommunityIcons
            name="check-circle"
            size={24}
            color="#00f8f8ff"
          />
          <ThemedText style={styles.footerText}>
            Dedicado ao aprendizado contínuo e desenvolvimento profissional
          </ThemedText>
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
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0099cc",
    marginBottom: 12,
  },
  educationCard: {
    backgroundColor: "rgba(168, 85, 247, 0.08)",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftColor: "#7c3aed",
    borderLeftWidth: 4,
    borderColor: "rgba(168, 85, 247, 0.2)",
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: "rgba(168, 85, 247, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  cardTitleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  institution: {
    fontSize: 13,
    color: "#0099cc",
    marginTop: 4,
  },
  period: {
    fontSize: 12,
    color: "#0099cc",
    marginTop: 2,
  },
  description: {
    fontSize: 13,
    lineHeight: 20,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderTopColor: "#d1d5db",
    borderTopWidth: 1,
    marginTop: 24,
    backgroundColor: "rgba(168, 85, 247, 0.05)",
    borderRadius: 12,
  },
  footerText: {
    fontSize: 14,
    marginLeft: 12,
    flex: 1,
  },
});
