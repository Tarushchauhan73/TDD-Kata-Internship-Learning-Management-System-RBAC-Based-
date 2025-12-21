// src/roles/userole.ts
import { jwtDecode } from "jwt-decode";

export function getUserRole(token: string) {
  try {
    const decoded: any = jwtDecode(token);
    return decoded.role || null;
  } catch (error) {
    console.error("Invalid token", error);
    return null;
  }
}
