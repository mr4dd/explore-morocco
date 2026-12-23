import {
  getSettings,
  LocalUser,
  updateSettings,
} from "@/services/database";
import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";

export type AppLanguage = "en" | "fr" | "ar";
export type AppTheme = "light" | "dark";

type AccountContextValue = {
  user: LocalUser | null;
  setUser: (user: LocalUser | null) => void;
  language: AppLanguage;
  setLanguage: (language: AppLanguage) => void;
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
};

const AccountContext = createContext<AccountContextValue | null>(null);

export function AccountProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [language, setLanguageState] = useState<AppLanguage>("en");
  const [theme, setThemeState] = useState<AppTheme>("light");

  useEffect(() => {
    if (!user) return;
    getSettings(user.id).then((settings) => {
      if (settings?.language === "fr" || settings?.language === "ar") {
        setLanguageState(settings.language);
      } else {
        setLanguageState("en");
      }
      setThemeState(settings?.theme === "dark" ? "dark" : "light");
    });
  }, [user]);

  function setLanguage(nextLanguage: AppLanguage) {
    setLanguageState(nextLanguage);
    if (user) void updateSettings(user.id, theme, nextLanguage);
  }

  function setTheme(nextTheme: AppTheme) {
    setThemeState(nextTheme);
    if (user) void updateSettings(user.id, nextTheme, language);
  }

  return (
    <AccountContext.Provider
      value={{ user, setUser, language, setLanguage, theme, setTheme }}
    >
      {children}
    </AccountContext.Provider>
  );
}

export function useAccount() {
  const context = useContext(AccountContext);
  if (!context) {
    throw new Error("useAccount must be used within AccountProvider");
  }
  return context;
}
