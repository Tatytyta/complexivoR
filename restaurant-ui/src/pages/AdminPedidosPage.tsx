import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert,
  FormControl, InputLabel, Select, MenuItem, Chip
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Mesa, listMesasApi } from "../api/mesas.api";
import { type Pedido, listPedidosAdminApi, createPedidoApi, updatePedidoApi, deletePedidoApi } from "../api/pedidos.api";

export default function AdminPedidosPage() {
  const [items, setItems] = useState<Pedido[]>([]);
  const [mesas, setMesas] = useState<Mesa[]>([]);
  const [error, setError] = useState("");

  const [editId, setEditId] = useState<number | null>(null);
  const [table, setTable] = useState<number>(0);
  const [itemsSummary, setItemsSummary] = useState("");
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState("PENDING");

  const ESTADOS = [
    { value: "PENDING", label: "Pendiente" },
    { value: "IN_PROGRESS", label: "En Proceso" },
    { value: "SERVED", label: "Servido" },
    { value: "PAID", label: "Pagado" },
  ];

  const load = async () => {
    try {
      setError("");
      const data = await listPedidosAdminApi();
      setItems(data.results);
    } catch {
      setError("No se pudo cargar pedidos. ¿Login? ¿Token admin?");
    }
  };

  const loadMesas = async () => {
    try {
      const data = await listMesasApi();
      setMesas(data.results);
      if (!table && data.results.length > 0) setTable(data.results[0].id);
    } catch {
      // no bloquea
    }
  };

  useEffect(() => { load(); loadMesas(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!table) return setError("Seleccione una mesa");
      if (!itemsSummary.trim()) return setError("Items requeridos");
      if (total <= 0) return setError("Total debe ser mayor a 0");

      const payload = {
        table: Number(table),
        items_summary: itemsSummary.trim(),
        total: Number(total),
        status: status,
      };

      if (editId) {
        await updatePedidoApi(editId, payload);
      } else {
        await createPedidoApi(payload as any);
      }

      setEditId(null);
      setItemsSummary("");
      setTotal(0);
      setStatus("PENDING");
      await load();
    } catch {
      setError("No se pudo guardar pedido. ¿Token admin?");
    }
  };

  const startEdit = (p: Pedido) => {
    setEditId(p.id);
    setTable(p.table);
    setItemsSummary(p.items_summary);
    setTotal(p.total);
    setStatus(p.status);
  };

  const remove = async (id: number) => {
    if (!window.confirm("¿Eliminar este pedido?")) return;
    try {
      setError("");
      await deletePedidoApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar pedido. ¿Token admin?");
    }
  };

  const getStatusColor = (st: string) => {
    switch (st) {
      case "PENDING": return "warning";
      case "IN_PROGRESS": return "info";
      case "SERVED": return "success";
      case "PAID": return "default";
      default: return "default";
    }
  };

  const getStatusText = (st: string) => {
    const found = ESTADOS.find(e => e.value === st);
    return found ? found.label : st;
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Pedidos (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack spacing={2} sx={{ mb: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <FormControl sx={{ width: 260 }}>
              <InputLabel id="mesa-label">Mesa</InputLabel>
              <Select
                labelId="mesa-label"
                label="Mesa"
                value={table}
                onChange={(e) => setTable(Number(e.target.value))}
              >
                {mesas.map((m) => (
                  <MenuItem key={m.id} value={m.id}>
                    {m.name} (Cap: {m.capacity})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField 
              label="Items (ej: Hamburguesa x2; Cola x1)" 
              value={itemsSummary} 
              onChange={(e) => setItemsSummary(e.target.value)} 
              fullWidth 
            />
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <TextField 
              label="Total ($)" 
              type="number" 
              value={total} 
              onChange={(e) => setTotal(Number(e.target.value))} 
              sx={{ width: 180 }} 
            />

            <FormControl sx={{ width: 200 }}>
              <InputLabel id="status-label">Estado</InputLabel>
              <Select
                labelId="status-label"
                label="Estado"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                {ESTADOS.map((e) => (
                  <MenuItem key={e.value} value={e.value}>
                    {e.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Button variant="contained" onClick={save}>
              {editId ? "Actualizar" : "Crear"}
            </Button>
            <Button variant="outlined" onClick={() => { 
              setEditId(null); 
              setItemsSummary(""); 
              setTotal(0); 
              setStatus("PENDING"); 
            }}>
              Limpiar
            </Button>
            <Button variant="outlined" onClick={() => { load(); loadMesas(); }}>
              Refrescar
            </Button>
          </Stack>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Mesa</TableCell>
              <TableCell>Items</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell>Fecha</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{p.id}</TableCell>
                <TableCell>{p.table_name || `Mesa #${p.table}`}</TableCell>
                <TableCell>{p.items_summary}</TableCell>
                <TableCell>${Number(p.total).toFixed(2)}</TableCell>
                <TableCell>
                  <Chip 
                    label={getStatusText(p.status)} 
                    color={getStatusColor(p.status)}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  {p.created_at ? new Date(p.created_at).toLocaleString() : "-"}
                </TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(p)} size="small">
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => remove(p.id)} size="small">
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {items.length === 0 && !error && (
          <Typography color="text.secondary" sx={{ mt: 2 }}>
            No hay pedidos registrados.
          </Typography>
        )}

        <Alert severity="info" sx={{ mt: 3 }}>
          Nota: Al crear un pedido, automáticamente se genera un evento en MongoDB (order_events) con el order_id asociado.
        </Alert>
      </Paper>
    </Container>
  );
}
