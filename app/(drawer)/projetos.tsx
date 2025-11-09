import { MaterialCommunityIcons } from "@expo/vector-icons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Linking,
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import { GradientBackground } from "@/components/gradient-background";
import { ThemedText } from "@/components/themed-text";
import { useColorScheme } from "@/hooks/use-color-scheme";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count?: number;
  language?: string | null;
};

type PersonalProject = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  link?: string;
};

interface ProjectCardProps {
  item: PersonalProject;
  isPersonal?: boolean;
  isDark: boolean;
}

interface RepoCardProps {
  item: Repo;
  isDark: boolean;
}

function PersonalProjectCard({ item, isDark }: ProjectCardProps) {
  return (
    <Pressable
      onPress={() => item.link && Linking.openURL(item.link)}
      disabled={!item.link}
    >
      <View style={styles.personalProjectCard}>
        {item.image && (
          <Image
            source={{ uri: item.image }}
            style={styles.projectImage}
            resizeMode="cover"
          />
        )}
        <View style={styles.projectCardContent}>
          <View style={styles.projectInfo}>
            <ThemedText
              style={[
                styles.projectTitle,
                { color: isDark ? "#cbd5e1" : "#1f2937" },
              ]}
            >
              {item.title}
            </ThemedText>
            <ThemedText
              style={[
                styles.projectDescription,
                { color: isDark ? "#cbd5e1" : "#374151" },
              ]}
            >
              {item.description}
            </ThemedText>
          </View>
          <View style={styles.tagsContainer}>
            {item.tags.map((tag, index) => (
              <View key={index} style={styles.tag}>
                <ThemedText style={styles.tagText}>{tag}</ThemedText>
              </View>
            ))}
          </View>
          {item.link && (
            <Pressable style={styles.linkButton}>
              <MaterialCommunityIcons
                name="arrow-top-right"
                size={16}
                color="#00d9ff"
              />
              <ThemedText style={styles.linkButtonText}>Ver Projeto</ThemedText>
            </Pressable>
          )}
        </View>
      </View>
    </Pressable>
  );
}

function RepoCard({ item, isDark }: RepoCardProps) {
  return (
    <Pressable onPress={() => Linking.openURL(item.html_url)}>
      <View style={styles.repoCard}>
        <View style={styles.repoHeader}>
          <View style={styles.repoIconBox}>
            <FontAwesome name="github" size={20} color="#00d9ff" />
          </View>
          <View style={styles.repoInfo}>
            <ThemedText
              type="subtitle"
              style={[
                styles.repoName,
                { color: isDark ? "#cbd5e1" : "#1f2937" },
              ]}
            >
              {item.name}
            </ThemedText>
            <ThemedText
              style={[
                styles.repoDescription,
                { color: isDark ? "#cbd5e1" : "#374151" },
              ]}
            >
              {item.description ?? "Sem descrição"}
            </ThemedText>
          </View>
        </View>
        <View style={styles.repoMeta}>
          <View style={styles.metaItem}>
            <FontAwesome name="star" size={14} color="#00d9ff" />
            <ThemedText style={styles.metaText}>
              {item.stargazers_count ?? 0}
            </ThemedText>
          </View>
          {item.language && (
            <View style={styles.languageTag}>
              <ThemedText style={styles.languageText}>
                {item.language}
              </ThemedText>
            </View>
          )}
          <Pressable style={styles.externalIcon}>
            <MaterialCommunityIcons
              name="arrow-top-right"
              size={16}
              color="#00d9ff"
            />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

export default function Projetos() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [loading, setLoading] = useState(true);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const personalProjects: PersonalProject[] = [
    {
      id: "1",
      title: "Portfolio Pessoal",
      description: "Site de portfólio pessoal desenvolvido com HTML e CSS.",
      tags: ["HTML", "CSS"],
      image:
        "https://chavessdev.vercel.app/PortifolioWeb.png?height=200&width=400",
      link: "https://perfil-profissional-wheat.vercel.app/",
    },
    {
      id: "2",
      title: "Loja Sportlife",
      description:
        "Simulação de uma loja que vende produtos voltado ao público esportivo.",
      tags: ["HTML", "CSS", "JavaScript"],
      image: "https://chavessdev.vercel.app/Sportlife.png?height=200&width=400",
      link: "https://fanciful-hummingbird-525198.netlify.app/index.html",
    },
    {
      id: "3",
      title: "Numa",
      description: "Plataforma de gerenciamento teatral.",
      tags: ["Chart.js", "Js", "HTML", "CSS"],
      image: "https://chavessdev.vercel.app/Numa.png?height=200&width=400",
      link: "https://github.com/chxvxxs/numa",
    },
    {
      id: "4",
      title: "Fragrance Perfumaria",
      description:
        "Simulação de uma perfumaria virtual, projeto vendido para amigos da época do colégio.",
      tags: ["HTML", "JavaScript", "CSS"],
      image: "https://chavessdev.vercel.app/Fragrance.png?height=200&width=400",
      link: "https://chxvxxs.github.io/Fragrance-Perfumaria/index.html",
    },
    {
      id: "5",
      title: "Conversor Universal",
      description: "Conversor de medidas, temperaturas e comprimentos.",
      tags: ["Next.js", "CSS", "JS"],
      image:
        "https://chavessdev.vercel.app/Conversores.png/?height=200&width=400",
      link: "https://conversores-one.vercel.app/",
    },
    {
      id: "6",
      title: "Jogo de Dados",
      description: "Jogo feito com programação front end para praticar.",
      tags: ["Next.js", "Tailwind Css", "JavaScript"],
      image: "https://chavessdev.vercel.app/JogoDados.png?height=200&width=400",
      link: "https://jogo-do-dado-pfe.vercel.app/",
    },
  ];

  useEffect(() => {
    fetch("https://api.github.com/users/chxvxxs/repos?sort=updated&per_page=50")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setRepos(data.slice(0, 20));
        else setRepos([]);
      })
      .catch(() => setRepos([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <GradientBackground>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#00d9ff" />
        </View>
      </GradientBackground>
    );
  }

  return (
    <GradientBackground>
      <FlatList
        ListHeaderComponent={
          <>
            <View style={styles.headerContainer}>
              <MaterialCommunityIcons
                name="folder-multiple"
                size={48}
                color="#00d9ff"
              />
              <ThemedText type="title" style={styles.mainTitle}>
                Projetos
              </ThemedText>
              <ThemedText style={styles.headerSubtitle}>
                Portfólio & Repositórios
              </ThemedText>
            </View>

            <View style={styles.section}>
              <ThemedText type="subtitle" style={styles.sectionTitle}>
                Projetos Pessoais
              </ThemedText>
              <ThemedText style={styles.sectionDescription}>
                Principais projetos desenvolvidos
              </ThemedText>
            </View>

            {personalProjects.map((project) => (
              <PersonalProjectCard
                key={project.id}
                item={project}
                isDark={isDark}
              />
            ))}

            <View style={styles.section}>
              <ThemedText type="subtitle" style={styles.sectionTitle}>
                Repositórios GitHub
              </ThemedText>
              <ThemedText style={styles.sectionDescription}>
                {repos?.length ?? 0} repositórios públicos
              </ThemedText>
            </View>
          </>
        }
        data={repos || []}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <RepoCard item={item} isDark={isDark} />}
        contentContainerStyle={styles.listContainer}
        scrollEnabled={true}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          !loading ? (
            <ThemedText style={styles.emptyText}>
              Nenhum repositório encontrado
            </ThemedText>
          ) : null
        }
      />
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  headerContainer: {
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: "700",
    marginTop: 12,
    color: "#00d9ff",
  },
  headerSubtitle: {
    fontSize: 14,
    marginTop: 8,
    color: "#6b7280",
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  section: {
    marginTop: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0099cc",
  },
  sectionDescription: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 4,
  },
  personalProjectCard: {
    backgroundColor: "rgba(0, 217, 255, 0.08)",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 12,
    borderColor: "rgba(0, 217, 255, 0.2)",
    borderWidth: 1,
  },
  projectImage: {
    width: "100%",
    height: 200,
    backgroundColor: "rgba(0, 217, 255, 0.1)",
  },
  projectCardContent: {
    padding: 16,
    minHeight: 120,
  },
  projectCardHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  projectIconBox: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: "rgba(0, 217, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  projectInfo: {
    flex: 1,
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  projectDescription: {
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 12,
  },
  tag: {
    backgroundColor: "rgba(0, 217, 255, 0.1)",
    borderColor: "rgba(0, 217, 255, 0.3)",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#0099cc",
  },
  linkButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "rgba(0, 217, 255, 0.1)",
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  linkButtonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#0099cc",
    marginLeft: 6,
  },
  repoCard: {
    backgroundColor: "rgba(0, 217, 255, 0.08)",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderLeftColor: "#7c3aed",
    borderLeftWidth: 4,
    borderColor: "rgba(0, 217, 255, 0.2)",
    borderWidth: 1,
  },
  repoHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  repoIconBox: {
    width: 40,
    height: 40,
    borderRadius: 6,
    backgroundColor: "rgba(0, 217, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  repoInfo: {
    flex: 1,
  },
  repoName: {
    fontSize: 15,
    fontWeight: "600",
  },
  repoDescription: {
    fontSize: 11,
    lineHeight: 16,
    marginTop: 2,
  },
  repoMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    color: "#0099cc",
  },
  languageTag: {
    backgroundColor: "rgba(0, 217, 255, 0.1)",
    borderColor: "rgba(0, 217, 255, 0.3)",
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  languageText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#0099cc",
  },
  externalIcon: {
    marginLeft: "auto",
  },
  emptyText: {
    textAlign: "center",
    color: "#6b7280",
    marginTop: 16,
  },
});
