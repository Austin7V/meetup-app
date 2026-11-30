
import { Stack } from "expo-router";

import {
    ProfileGateProvider,
    useProfileGate,
} from "../src/context/ProfileGateContext";

function AppNavigator() {
    const { hasProfile, isLoading } = useProfileGate();

    // RU: Не показываем приложение до проверки профиля.
    // DE: App erst nach der Profilprüfung anzeigen.
    if (isLoading) {
        return null;
    }

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />

            {/* RU: Регистрация доступна только без профиля. */}
            <Stack.Protected guard={!hasProfile}>
                <Stack.Screen name="onboarding" />
            </Stack.Protected>

            {/* RU: Основное приложение доступно только с профилем. */}
            <Stack.Protected guard={hasProfile}>
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="search-results" />
            </Stack.Protected>
        </Stack>
    );
}

export default function RootLayout() {
    return (
        <ProfileGateProvider>
            <AppNavigator />
        </ProfileGateProvider>
    );
}
