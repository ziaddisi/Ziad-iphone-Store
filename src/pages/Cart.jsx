import { Alert, Box, Button, Container, IconButton, Paper, Stack, Typography } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { clearCart, getCart, removeCartItem, updateCartItem } from "../api/cartApi";
import { getErrorMessage, toArray, unwrapData } from "../utils/dataHelpers";
import PageMessage from "../components/PageMessage";

export default function Cart() {
  const queryClient = useQueryClient();
  const cartQuery = useQuery({ queryKey: ["cart"], queryFn: getCart });
  const items = toArray(cartQuery.data);
  const cartData = unwrapData(cartQuery.data) || {};

  const refreshCart = () => queryClient.invalidateQueries({ queryKey: ["cart"] });
  const updateMutation = useMutation({ mutationFn: ({ id, count }) => updateCartItem(id, count), onSuccess: refreshCart });
  const removeMutation = useMutation({ mutationFn: removeCartItem, onSuccess: refreshCart });
  const clearMutation = useMutation({ mutationFn: clearCart, onSuccess: refreshCart });

  const total = cartData.totalPrice ?? cartData.total ?? items.reduce((sum, item) => {
    const price = item.price ?? item.product?.price ?? 0;
    const count = item.count ?? item.quantity ?? 1;
    return sum + Number(price) * Number(count);
  }, 0);

  return (
    <Container sx={{ py: 5 }}>
      <Typography variant="h3" gutterBottom>Shopping Cart</Typography>
      <PageMessage loading={cartQuery.isLoading} error={cartQuery.isError ? getErrorMessage(cartQuery.error) : ""} empty={!cartQuery.isLoading && items.length === 0} />
      <Stack spacing={2}>
        {items.map((item) => {
          const id = item.id ?? item.cartItemId;
          const product = item.product || item;
          const name = product.name || product.productName || "Product";
          const count = item.count ?? item.quantity ?? 1;
          return (
            <Paper key={id} sx={{ p: 2, display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
              <Box component="img" src={product.mainImage || product.image || product.imageUrl || "https://placehold.co/100"} alt={name} sx={{ width: 90, height: 90, objectFit: "contain" }} />
              <Box sx={{ flex: 1 }}><Typography variant="h6">{name}</Typography><Typography>${product.price ?? item.price ?? 0}</Typography></Box>
              <IconButton onClick={() => count > 1 && updateMutation.mutate({ id, count: count - 1 })}><RemoveIcon /></IconButton>
              <Typography>{count}</Typography>
              <IconButton onClick={() => updateMutation.mutate({ id, count: count + 1 })}><AddIcon /></IconButton>
              <IconButton color="error" onClick={() => removeMutation.mutate(id)}><DeleteIcon /></IconButton>
            </Paper>
          );
        })}
      </Stack>
      {items.length > 0 && (
        <Paper sx={{ p: 3, mt: 3 }}>
          {(updateMutation.isError || removeMutation.isError || clearMutation.isError) && <Alert severity="error">Cart operation failed.</Alert>}
          <Typography variant="h5" fontWeight={800}>Total: ${Number(total).toFixed(2)}</Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mt={2}>
            <Button component={Link} to="/checkout" variant="contained">Go to Checkout</Button>
            <Button color="error" variant="outlined" onClick={() => clearMutation.mutate()}>Clear Cart</Button>
          </Stack>
        </Paper>
      )}
    </Container>
  );
}
