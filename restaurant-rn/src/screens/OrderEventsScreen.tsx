import { useEffect, useState } from "react";
import { View, Text, Pressable, FlatList, StyleSheet, ActivityIndicator } from "react-native";

import { listOrderEventsApi } from "../api/orderEvents.api";
import type { OrderEvent } from "../types/orderEvent";
import { toArray } from "../types/drf";

export default function OrderEventsScreen() {
  const [events, setEvents] = useState<OrderEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const load = async (): Promise<void> => {
    try {
      setLoading(true);
      setErrorMessage("");
      const data = await listOrderEventsApi();
      setEvents(toArray(data));
    } catch {
      setErrorMessage("No se pudo cargar eventos. ¿Backend encendido? ¿Token?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Eventos de Pedidos</Text>
      {!!errorMessage && <Text style={styles.error}>{errorMessage}</Text>}

      <Pressable onPress={load} style={[styles.btn, { marginBottom: 12 }]}>
        <Text style={styles.btnText}>{loading ? "Cargando..." : "Refrescar"}</Text>
      </Pressable>

      {loading && <ActivityIndicator size="large" color="#58a6ff" />}

      {!loading && events.length === 0 && !errorMessage && (
        <Text style={styles.empty}>No hay eventos registrados.</Text>
      )}

      <FlatList
        data={events}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Pedido #{item.order_id}</Text>
              <Text style={styles.eventType}>{item.event_type}</Text>
            </View>

            {!!item.notes && <Text style={styles.cardSub}>Notas: {item.notes}</Text>}

            {!!item.timestamp && (
              <Text style={styles.timestamp}>
                {new Date(item.timestamp).toLocaleString()}
              </Text>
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
  cardTitle: { color: "#c9d1d9", fontWeight: "800", fontSize: 16 },
  eventType: { color: "#3fb950", fontWeight: "600", fontSize: 14 },
  cardSub: { color: "#8b949e", marginTop: 4 },
  timestamp: { color: "#58a6ff", marginTop: 6, fontSize: 12 },
});
