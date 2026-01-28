import { createNetworkConfig } from "@mysten/dapp-kit";
import { getFullnodeUrl } from "@mysten/sui/client";

export const { networkConfig, useNetworkVariable } = createNetworkConfig({
  testnet: {
    url: getFullnodeUrl("testnet"),
    variables: {
      packageId: "0xa2c3fca44b34e651277ca84074acee6c8c0175db2a99bfca1b147baa8a83d741"
    },
  },
});