import { Card, CardContent, Container, Grid, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../api/categoriesApi";
import { getErrorMessage, toArray } from "../utils/dataHelpers";
import PageMessage from "../components/PageMessage";

export default function Categories() {
  const query = useQuery({ queryKey: ["categories"], queryFn: getCategories });
  const categories = toArray(query.data);

  return (
    <Container sx={{ py: 5 }}>
      <Typography variant="h3" gutterBottom>Categories</Typography>
      <PageMessage loading={query.isLoading} error={query.isError ? getErrorMessage(query.error) : ""} empty={!query.isLoading && categories.length === 0} />
      <Grid container spacing={3}>
        {categories.map((category) => (
          <Grid key={category.id ?? category.categoryId ?? category.name} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card><CardContent><Typography variant="h5">{category.name || category.categoryName}</Typography></CardContent></Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
