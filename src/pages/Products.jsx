import { Container, Grid, TextField, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { getProducts } from "../api/productsApi";
import { getErrorMessage, toArray } from "../utils/dataHelpers";
import ProductCard from "../components/ProductCard";
import PageMessage from "../components/PageMessage";

export default function Products() {
  const [search, setSearch] = useState("");
  const query = useQuery({ queryKey: ["products"], queryFn: getProducts });
  const products = toArray(query.data);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const name = product.name || product.productName || "";
      return name.toLowerCase().includes(search.toLowerCase());
    });
  }, [products, search]);

  return (
    <Container sx={{ py: 5 }}>
      <Typography variant="h3" gutterBottom>Apple Products</Typography>
      <TextField fullWidth label="Search" value={search} onChange={(e) => setSearch(e.target.value)} sx={{ mb: 4 }} />
      <PageMessage loading={query.isLoading} error={query.isError ? getErrorMessage(query.error) : ""} empty={!query.isLoading && filteredProducts.length === 0} />
      <Grid container spacing={3}>
        {filteredProducts.map((product) => (
          <Grid key={product.id ?? product.productId} size={{ xs: 12, sm: 6, md: 4 }}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
