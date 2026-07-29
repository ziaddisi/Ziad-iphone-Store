import { Alert, Container, MenuItem, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getAdminOrders } from "../api/adminApi";
import { getErrorMessage, toArray } from "../utils/dataHelpers";
import PageMessage from "../components/PageMessage";

export default function AdminOrders() {
  const [status, setStatus] = useState("Approved");
  const query = useQuery({ queryKey: ["admin-orders", status], queryFn: () => getAdminOrders(status) });
  const orders = toArray(query.data);

  return (
    <Container sx={{ py: 5 }}>
      <Typography variant="h3" gutterBottom>Admin Orders</Typography>
      <Alert severity="info" sx={{ mb: 3 }}>This page needs an administrator account. A normal account may receive 401 or 403.</Alert>
      <TextField select label="Status" value={status} onChange={(e) => setStatus(e.target.value)} sx={{ minWidth: 220, mb: 3 }}>
        <MenuItem value="Approved">Approved</MenuItem>
        <MenuItem value="Pending">Pending</MenuItem>
        <MenuItem value="Cancelled">Cancelled</MenuItem>
      </TextField>
      <PageMessage loading={query.isLoading} error={query.isError ? getErrorMessage(query.error) : ""} empty={!query.isLoading && orders.length === 0} />
      {orders.length > 0 && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead><TableRow><TableCell>ID</TableCell><TableCell>User</TableCell><TableCell>Payment</TableCell><TableCell>Status</TableCell><TableCell>Total</TableCell></TableRow></TableHead>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id ?? order.orderId}>
                  <TableCell>{order.id ?? order.orderId}</TableCell>
                  <TableCell>{order.userName ?? order.userEmail ?? order.email ?? "-"}</TableCell>
                  <TableCell>{order.paymentMethod ?? "-"}</TableCell>
                  <TableCell>{order.status ?? status}</TableCell>
                  <TableCell>{order.totalPrice ?? order.total ?? "-"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
}
