
import { Redirect } from "expo-router";
import { useProfileGate } from "../src/context/ProfileGateContext";

export default function Index() {
    const { hasProfile, isLoading } = useProfileGate();

    if (isLoading) {
        return null;
    }

    // RU: Без анкеты — регистрация, с анкетой — поиск.
    // DE: Ohne Profil zur Registrierung, sonst zur Suche.
    return (
        <Redirect
            href={hasProfile ? "/(tabs)/search" : "/onboarding"}
        />
    );
}
