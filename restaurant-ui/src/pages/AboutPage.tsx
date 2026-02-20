import { Container, Paper, Typography, List, ListItem, ListItemText } from "@mui/material";
    
export default function AboutPage() {
  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Acerca de</Typography>

        <Typography variant="body1" sx={{ mb: 2 }}>
          Endpoints usados:
        </Typography>

        <List dense>
          <ListItem><ListItemText primary="GET /api/tables/ (público, paginado)" secondary="Lista de mesas del restaurante" /></ListItem>
          <ListItem><ListItemText primary="GET /api/orders/ (público, paginado)" secondary="Lista de pedidos" /></ListItem>
          <ListItem><ListItemText primary="POST /api/auth/login/ (JWT)" secondary="Autenticación con tokens" /></ListItem>
          <ListItem><ListItemText primary="CRUD /api/tables/ (admin, paginado en LIST)" secondary="Gestión de mesas" /></ListItem>
          <ListItem><ListItemText primary="CRUD /api/orders/ (admin, paginado en LIST)" secondary="Gestión de pedidos + evento en MongoDB" /></ListItem>
        </List>

        <Typography>
          Base URL: {import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"}
        </Typography>
      </Paper>
    </Container>
  );
}
