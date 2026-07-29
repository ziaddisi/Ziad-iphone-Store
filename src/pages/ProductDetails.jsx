import { Alert, Box, Button, Container, Grid, Paper, Stack, TextField, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../api/productsApi";
import { addToCart } from "../api/cartApi";
import { getErrorMessage, unwrapData } from "../utils/dataHelpers";
import { useAuth } from "../context/AuthContext";
import PageMessage from "../components/PageMessage";

export default function ProductDetails() {
  const { id } = useParams();
  const [count, setCount] = useState(1);
  const [message, setMessage] = useState("");
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const productQuery = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id),
  });

  const addMutation = useMutation({
    mutationFn: () => addToCart(id, count),
    onSuccess: () => {
      setMessage("Product added to cart.");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const product = unwrapData(productQuery.data) || {};
  const name = product.name || product.productName || "Product";
  const image = product.mainImage || product.image || product.imageUrl || "https://placehold.co/700x500?text=Apple+Product";
  const price = product.price ?? product.finalPrice ?? 0;

  function handleAdd() {
    if (!isLoggedIn) return navigate("/login");
    addMutation.mutate();
  }

  return (
    <Container sx={{ py: 5 }}>
      <PageMessage loading={productQuery.isLoading} error={productQuery.isError ? getErrorMessage(productQuery.error) : ""} />
      {!productQuery.isLoading && !productQuery.isError && (
        <Paper sx={{ p: 4 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}><Box component="img" src={image} alt={name} sx={{ width: "100%", maxHeight: 450, objectFit: "contain" }} /></Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Stack spacing={2}>
                <Typography variant="h3">{name}</Typography>
                <Typography>{product.description || "High quality Apple product."}</Typography>
                <Typography variant="h4" fontWeight={800}>${Number(price).toFixed(2)}</Typography>
                <TextField type="number" label="Quantity" value={count} onChange={(e) => setCount(Math.max(1, Number(e.target.value)))} inputProps={{ min: 1 }} />
                {message && <Alert severity="success">{message}</Alert>}
                {addMutation.isError && <Alert severity="error">{getErrorMessage(addMutation.error)}</Alert>}
                <Button variant="contained" size="large" onClick={handleAdd} disabled={addMutation.isPending}>Add to Cart</Button>
              </Stack>
            </Grid>
          </Grid>
        </Paper>
      )}
    </Container>
  );
}
