import { Alert, Button, Container, FormControl, FormControlLabel, Paper, Radio, RadioGroup, Stack, Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCheckout } from "../api/checkoutApi";
import { getErrorMessage } from "../utils/dataHelpers";

export default function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState("Visa");
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => createCheckout(paymentMethod),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      navigate("/success");
    },
  });

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Paper sx={{ p: 4 }}>
        <Stack spacing={3}>
          <Typography variant="h3">Checkout</Typography>
          <Typography>Select the payment method. This sends a real request to the API.</Typography>
          <FormControl>
            <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
              <FormControlLabel value="Visa" control={<Radio />} label="Visa" />
              <FormControlLabel value="Cash" control={<Radio />} label="Cash" />
            </RadioGroup>
          </FormControl>
          {mutation.isError && <Alert severity="error">{getErrorMessage(mutation.error)}</Alert>}
          <Button variant="contained" size="large" onClick={() => mutation.mutate()} disabled={mutation.isPending}>
            {mutation.isPending ? "Processing..." : "Confirm Order"}
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}
