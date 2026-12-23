import { useAccount } from "@/context/account-context";
import { translate } from "@/i18n/translations";
import {
  createLocalAccount,
  loginLocalAccount,
} from "@/services/database";
import { getColors } from "@/theme";
import * as Crypto from "expo-crypto";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput } from "react-native";

export default function AccountScreen() {
  const {
    user,
    setUser,
    language,
    setLanguage,
    theme,
    setTheme,
  } = useAccount();
  const colors = getColors(theme);
  const [mode, setMode] = useState<"create" | "login">("create");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function submit() {
    if (!username.trim() || !password) {
      setMessage("Enter a username and password.");
      return;
    }
    try {
      const passwordHash = await Crypto.digestStringAsync(
        Crypto.CryptoDigestAlgorithm.SHA256,
        password,
        { encoding: Crypto.CryptoEncoding.HEX },
      );
      if (mode === "create") {
        setUser(await createLocalAccount(username.trim(), passwordHash));
      } else {
        const account = await loginLocalAccount(username.trim(), passwordHash);
        if (!account) {
          setMessage("Username or password is incorrect.");
          return;
        }
        setUser(account);
      }
      setPassword("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Account action failed.");
    }
  }

  if (user) {
    return (
      <ScrollView
        contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}
      >
        <Text style={[styles.title, { color: colors.text }]}>{user.username}</Text>
        <Text style={[styles.help, { color: colors.muted }]}>
          {translate(language, "onDevice")}
        </Text>
        <Text style={[styles.heading, { color: colors.text }]}>
          {translate(language, "settings")}
        </Text>
        <Pressable
          onPress={() => setTheme(theme === "dark" ? "light" : "dark")}
          style={[styles.setting, { backgroundColor: colors.surface }]}
        >
          <Text style={{ color: colors.text }}>
            {translate(language, "theme")}: {theme}
          </Text>
        </Pressable>
        <Pressable
          onPress={() => {
            const next = language === "en" ? "fr" : language === "fr" ? "ar" : "en";
            setLanguage(next);
          }}
          style={[styles.setting, { backgroundColor: colors.surface }]}
        >
          <Text style={{ color: colors.text }}>
            {translate(language, "language")}: {language.toUpperCase()}
          </Text>
        </Pressable>
        <Pressable onPress={() => setUser(null)} style={styles.secondary}>
          <Text style={{ color: colors.accent }}>
            {translate(language, "signOut")}
          </Text>
        </Pressable>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}
    >
      <Text style={[styles.title, { color: colors.text }]}>
        {translate(language, mode === "create" ? "createAccount" : "signIn")}
      </Text>
      <Text style={[styles.help, { color: colors.muted }]}>
        {translate(language, "accountStored")}
      </Text>
      <TextInput
        autoCapitalize="none"
        onChangeText={setUsername}
        placeholder={translate(language, "username")}
        placeholderTextColor={colors.muted}
        style={[styles.input, { color: colors.text, borderColor: colors.border }]}
        value={username}
      />
      <TextInput
        autoCapitalize="none"
        onChangeText={setPassword}
        placeholder={translate(language, "password")}
        placeholderTextColor={colors.muted}
        secureTextEntry
        style={[styles.input, { color: colors.text, borderColor: colors.border }]}
        value={password}
      />
      <Pressable
        onPress={() => void submit()}
        style={[styles.button, { backgroundColor: colors.accent }]}
      >
        <Text style={styles.buttonText}>
          {translate(language, mode === "create" ? "createAccount" : "signIn")}
        </Text>
      </Pressable>
      <Pressable
        onPress={() => setMode(mode === "create" ? "login" : "create")}
        style={styles.secondary}
      >
        <Text style={{ color: colors.accent }}>
          {mode === "create" ? "Sign in" : "Create account"}
        </Text>
      </Pressable>
      {message ? (
        <Text style={[styles.message, { color: colors.text }]}>{message}</Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 24 },
  title: { fontSize: 28, fontWeight: "800", marginBottom: 8 },
  heading: { fontSize: 22, fontWeight: "800", marginBottom: 12 },
  help: { marginBottom: 24 },
  input: { borderRadius: 10, borderWidth: 1, marginBottom: 12, paddingHorizontal: 12, paddingVertical: 12 },
  button: { alignItems: "center", borderRadius: 10, paddingVertical: 13 },
  buttonText: { color: "#fff", fontWeight: "800" },
  secondary: { alignItems: "center", marginTop: 16, padding: 10 },
  message: { marginTop: 16, textAlign: "center" },
  setting: { borderRadius: 10, marginBottom: 10, padding: 14 },
});
