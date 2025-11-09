import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import { GradientBackground } from "@/components/gradient-background";
import { ThemedText } from "@/components/themed-text";
import { useColorScheme } from "@/hooks/use-color-scheme";

interface ExperienceItemProps {
  icon: string;
  title: string;
  company: string;
  period: string;
  highlights: string[];
  isDark: boolean;
}

function ExperienceItem({
  icon,
  title,
  company,
  period,
  highlights,
  isDark,
}: ExperienceItemProps) {
  return (
    <View style={styles.experienceCard}>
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
          <ThemedText style={styles.company}>{company}</ThemedText>
          <ThemedText style={styles.period}>{period}</ThemedText>
        </View>
      </View>
      <View style={styles.highlights}>
        {highlights.map((highlight, index) => (
          <View key={index} style={styles.highlightItem}>
            <ThemedText style={styles.bullet}>•</ThemedText>
            <ThemedText
              style={[
                styles.highlightText,
                { color: isDark ? "#cbd5e1" : "#374151" },
              ]}
            >
              {highlight}
            </ThemedText>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function Profissional() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  return (
    <GradientBackground>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <MaterialCommunityIcons name="briefcase" size={48} color="#00d9ff" />
          <ThemedText type="title" style={styles.mainTitle}>
            Experiência Profissional
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Minha trajetória profissional e experiências práticas para o mercado de trabalho.
          </ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Residências Tecnológicas
          </ThemedText>

          <ExperienceItem
            icon="robot"
            title="Desenvolvedor Back-End | Python + Django"
            company="CETEC - Recife"
            period="Mar - Jul 2025"
            highlights={[
              "Desenvolvimento de interfaces responsivas e inuitivas",
              "Integração com APIs REST e serviços de backend",
              "Implementação de funcionalidades offline e sincronização de dados",
              "Gestão de projeto com metodologia ágil SCRUM + KANBAN",
              "Stacks: Python, Django, Debian, React, FireBase",
            ]}
            isDark={isDark}
          />

          <ExperienceItem
            icon="robot"
            title="NAO Hackaton"
            company="CETEC - Recife"
            period="Ago - Nov 2024"
            highlights={[
              "Aplicação de Metodologias Ágeis",
              "Auxiliar professores da rede municipal do Recife",
              "Análise de dados da área educacional para crianças com transtorno do espectro autista.",
              "Resolução de problemas complexos",
            ]}
            isDark={isDark}
          />

          <ExperienceItem
            icon="lightbulb"
            title="Prototipação e Inovação"
            company="Porto Digital"
            period="Mai - Jun 2024"
            highlights={[
              "Soluções tecnológicas para combater impactos climáticos decorrentes do aquecimento global",
              "Trabalho em equipe + Gestão de projetos com SCRUM",
              "UI + UX design",
            ]}
            isDark={isDark}
          />
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Experiência Profissional
          </ThemedText>

          <ExperienceItem
            icon="video"
            title="Jovem Aprendiz - Marketing"
            company="Colégio de Santa Catarina"
            period="Fev 2025 - Presente"
            highlights={[
              "Captura profissional de conteúdo visual",
              "Edição avançada de vídeo e fotografia",
              "Criação de estratégia para redes sociais",
              "Produção de conteúdo digital",
            ]}
            isDark={isDark}
          />

          <ExperienceItem
            icon="code-braces"
            title="Desenvolvedor Mobile"
            company="Projetos Variados"
            period="2023 - Presente"
            highlights={[
              "Desenvolvimento em React Native",
              "Integração com APIs REST e GraphQL",
              "Publicação em App Store e Google Play",
              "Testes e otimização de performance",
            ]}
            isDark={isDark}
          />
        </View>

        <View style={styles.skillsSection}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Competências Principais
          </ThemedText>
          <View style={styles.skillsGrid}>
            {[
              "Python",
              "React Native",
              "JavaScript/TypeScript",
              "React",
              "HTML/CSS",
              "APIs REST",
              "GraphQL",
              "Robótica",
              "AI/ML",
              "Git",
              "Figma",
              "Produção Audiovisual",
            ].map((skill, index) => (
              <View key={index} style={styles.skillTag}>
                <ThemedText style={styles.skillText}>{skill}</ThemedText>
              </View>
            ))}
          </View>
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
    textAlign: "center",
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
  experienceCard: {
    backgroundColor: "rgba(0, 217, 255, 0.08)",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftColor: "#7c3aed",
    borderLeftWidth: 4,
    borderColor: "rgba(0, 217, 255, 0.2)",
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
    backgroundColor: "rgba(0, 217, 255, 0.1)",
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
  company: {
    fontSize: 13,
    color: "#0099cc",
    marginTop: 4,
  },
  period: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 2,
  },
  highlights: {
    paddingLeft: 4,
  },
  highlightItem: {
    flexDirection: "row",
    marginBottom: 6,
  },
  bullet: {
    color: "#0099cc",
    fontSize: 12,
    marginRight: 8,
    fontWeight: "bold",
  },
  highlightText: {
    fontSize: 12,
    lineHeight: 18,
    flex: 1,
  },
  skillsSection: {
    marginTop: 24,
  },
  skillsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  skillTag: {
    backgroundColor: "rgba(0, 217, 255, 0.1)",
    borderColor: "rgba(0, 217, 255, 0.3)",
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
  },
  skillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#0099cc",
  },
});
