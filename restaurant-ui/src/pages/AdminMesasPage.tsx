import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert,
  Switch, FormControlLabel
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Mesa, listMesasApi, createMesaApi, updateMesaApi, deleteMesaApi } from "../api/mesas.api";

export default function AdminMesasPage() {
  const [items, setItems] = useState<Mesa[]>([]);
  const [name, setName] = useState("");
  const [capacity, setCapacity] = useState(4);
  const [isAvailable, setIsAvailable] = useState(true);
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");
      const data = await listMesasApi();
      setItems(data.results);
    } catch {
      setError("No se pudo cargar mesas. ¿Login? ¿Token admin?");
    }
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!name.trim()) return setError("Nombre requerido");
      if (capacity < 1) return setError("Capacidad debe ser mayor a 0");

      const payload = {
        name: name.trim(),
        capacity: Number(capacity),
        is_available: isAvailable,
      };

      if (editId) {
        await updateMesaApi(editId, payload);
      } else {
        await createMesaApi(payload as any);
      }

      setName("");
      setCapacity(4);
      setIsAvailable(true);
      setEditId(null);
      await load();
    } catch {
      setError("No se pudo guardar mesa. ¿Token admin?");
    }
  };

  const startEdit = (m: Mesa) => {
    setEditId(m.id);
    setName(m.name);
    setCapacity(m.capacity);
    setIsAvailable(m.is_available);
  };

  const remove = async (id: number) => {
    if (!window.confirm("¿Eliminar esta mesa?")) return;
    try {
      setError("");
      await deleteMesaApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar mesa. ¿Pedidos asociados? ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Mesas (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack spacing={2} sx={{ mb: 3 }}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField 
              label="Nombre de Mesa" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              fullWidth 
            />
            <TextField 
              label="Capacidad" 
              type="number" 
              value={capacity} 
              onChange={(e) => setCapacity(Number(e.target.value))} 
              sx={{ width: 160 }} 
            />
          </Stack>

          <FormControlLabel
            control={
              <Switch 
                checked={isAvailable} 
                onChange={(e) => setIsAvailable(e.target.checked)} 
              />
            }
            label="Disponible"
          />

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button variant="contained" onClick={save}>
              {editId ? "Actualizar" : "Crear"}
            </Button>
            <Button variant="outlined" onClick={() => { 
              setName(""); 
              setCapacity(4); 
              setIsAvailable(true);
              setEditId(null); 
            }}>
              Limpiar
            </Button>
            <Button variant="outlined" onClick={load}>Refrescar</Button>
          </Stack>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Nombre</TableCell>
              <TableCell>Capacidad</TableCell>
              <TableCell>Disponible</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((m) => (
              <TableRow key={m.id}>
                <TableCell>{m.id}</TableCell>
                <TableCell>{m.name}</TableCell>
                <TableCell>{m.capacity}</TableCell>
                <TableCell>{m.is_available ? "Sí" : "No"}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(m)} size="small">
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => remove(m.id)} size="small">
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {items.length === 0 && !error && (
          <Typography color="text.secondary" sx={{ mt: 2 }}>
            No hay mesas registradas.
          </Typography>
        )}
      </Paper>
    </Container>
  );
}
