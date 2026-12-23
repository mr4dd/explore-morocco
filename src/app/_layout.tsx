import { AccountProvider } from "@/context/account-context";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <AccountProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </AccountProvider>
  );
}
