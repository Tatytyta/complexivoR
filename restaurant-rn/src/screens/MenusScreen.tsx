import { useEffect, useState } from "react";
import { View, Text, Pressable, FlatList, StyleSheet, ActivityIndicator } from "react-native";

import { listMenusApi } from "../api/menus.api";
import type { Menu } from "../types/menu";
import { toArray } from "../types/drf";

export default function MenusScreen() {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const load = async (): Promise<void> => {
    try {
      setLoading(true);
      setErrorMessage("");
      const data = await listMenusApi();
      setMenus(toArray(data));
    } catch {
      setErrorMessage("No se pudo cargar menús. ¿Backend encendido? ¿Token?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menús del Restaurante</Text>
      {!!errorMessage && <Text style={styles.error}>{errorMessage}</Text>}

      <Pressable onPress={load} style={[styles.btn, { marginBottom: 12 }]}>
        <Text style={styles.btnText}>{loading ? "Cargando..." : "Refrescar"}</Text>
      </Pressable>

      {loading && <ActivityIndicator size="large" color="#58a6ff" />}

      {!loading && menus.length === 0 && !errorMessage && (
        <Text style={styles.empty}>No hay menús disponibles.</Text>
      )}

      <FlatList
        data={menus}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              {item.is_available ? (
                <Text style={styles.available}>✅ Disponible</Text>
              ) : (
                <Text style={styles.notAvailable}>❌ No disponible</Text>
              )}
            </View>

            {!!item.description && (
              <Text style={styles.cardSub}>{item.description}</Text>
            )}

            {item.items && item.items.length > 0 && (
              <View style={styles.itemsSection}>
                <Text style={styles.itemsTitle}>Platillos:</Text>
                {item.items.map((menuItem, idx) => (
                  <View key={idx} style={styles.menuItem}>
                    <Text style={styles.menuItemName}>{menuItem.name}</Text>
                    <Text style={styles.menuItemPrice}>${menuItem.price.toFixed(2)}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d1117", padding: 16 },
  title: { color: "#58a6ff", fontSize: 22, fontWeight: "800", marginBottom: 10, marginTop: 10 },
  error: { color: "#ff7b72", marginBottom: 10 },
  empty: { color: "#8b949e", textAlign: "center", marginTop: 20 },
  btn: { backgroundColor: "#21262d", borderColor: "#58a6ff", borderWidth: 1, padding: 12, borderRadius: 8 },
  btnText: { color: "#58a6ff", textAlign: "center", fontWeight: "700" },

  card: {
    backgroundColor: "#161b22",
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#30363d",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  cardTitle: { color: "#c9d1d9", fontWeight: "800", fontSize: 18, flex: 1 },
  available: { color: "#3fb950", fontWeight: "600", fontSize: 12 },
  notAvailable: { color: "#ff7b72", fontWeight: "600", fontSize: 12 },
  cardSub: { color: "#8b949e", marginBottom: 8 },

  itemsSection: { marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: "#30363d" },
  itemsTitle: { color: "#8b949e", fontWeight: "600", marginBottom: 6 },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  menuItemName: { color: "#c9d1d9", flex: 1 },
  menuItemPrice: { color: "#58a6ff", fontWeight: "600" },
});
