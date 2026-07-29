import { Button, Card, CardContent, CardMedia, Chip, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const id = product.id ?? product.productId;
  const image = product.mainImage || product.image || product.imageUrl || "https://placehold.co/600x400?text=Apple+Product";
  const name = product.name || product.productName || "Apple Product";
  const price = product.price ?? product.finalPrice ?? 0;
  const category = product.categoryName || product.category || "Apple";

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardMedia component="img" height="220" image={image} alt={name} sx={{ objectFit: "contain", p: 2 }} />
      <CardContent sx={{ display: "flex", flexDirection: "column", gap: 1, flex: 1 }}>
        <Chip label={category} size="small" sx={{ alignSelf: "flex-start" }} />
        <Typography variant="h6">{name}</Typography>
        <Typography variant="h6" fontWeight={800}>${Number(price).toFixed(2)}</Typography>
        <Button component={Link} to={`/products/${id}`} variant="contained" sx={{ mt: "auto" }}>
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}
