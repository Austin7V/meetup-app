
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import { loadProfile } from "../storage/profileStorage";

type ProfileGateContextValue = {
    hasProfile: boolean;
    isLoading: boolean;
    markProfileSaved: () => void;
    markProfileDeleted: () => void;
};

const ProfileGateContext = createContext<ProfileGateContextValue | null>(
    null
);

export function ProfileGateProvider({
                                        children,
                                    }: {
    children: ReactNode;
}) {
    const [hasProfile, setHasProfile] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let active = true;

        async function checkProfile() {
            try {
                // RU: Проверяем наличие локальной анкеты.
                // DE: Prüft, ob ein lokales Profil vorhanden ist.
                const profile = await loadProfile();

                if (active) {
                    setHasProfile(profile !== null);
                }
            } catch (error) {
                console.error("Could not check profile:", error);
                if (active) setHasProfile(false);
            } finally {
                if (active) setIsLoading(false);
            }
        }

        void checkProfile();

        return () => {
            active = false;
        };
    }, []);

    return (
        <ProfileGateContext.Provider
            value={{
                hasProfile,
                isLoading,
                markProfileSaved: () => setHasProfile(true),
                markProfileDeleted: () => setHasProfile(false),
            }}
        >
            {children}
        </ProfileGateContext.Provider>
    );
}

export function useProfileGate() {
    const context = useContext(ProfileGateContext);

    if (!context) {
        throw new Error(
            "useProfileGate must be used inside ProfileGateProvider"
        );
    }

    return context;
}
