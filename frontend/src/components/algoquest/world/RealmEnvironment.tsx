

import KingdomEnvironment from "./environments/KingdomEnvironment";
import SortingForestEnvironment from "./environments/SortingForestEnvironment";
import CyberNexusEnvironment from "./environments/CyberNexusEnvironment";

import type { RealmId } from "../../../types/algoquest";

interface RealmEnvironmentProps {
  realmId: RealmId;
}

export default function RealmEnvironment({
  realmId,
}: RealmEnvironmentProps) {
  switch (realmId) {
    case "kingdom-of-arrays":
      return <KingdomEnvironment />;

    case "sorting-wilds":
        return <SortingForestEnvironment />;

    case "cyber-nexus":
        return <CyberNexusEnvironment />;

    default:
      return null;
  }
}
