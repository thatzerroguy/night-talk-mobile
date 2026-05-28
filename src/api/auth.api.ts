import { createAuthClient } from "better-auth/react"
import { expoClient } from "@better-auth/expo/client"
import * as SecureStore from "expo-secure-store"

const BETTER_AUTH_URL = 
  (typeof Bun !== "undefined")
    ? Bun.env.BETTER_AUTH_URL
    : process.env.BETTER_AUTH_URL

export const auth = createAuthClient({
  baseURL: BETTER_AUTH_URL,
  plugins: [
    expoClient({
      scheme: "nighttalk",
      storagePrefix: "nighttalk",
      storage: SecureStore,
    })
  ],
})