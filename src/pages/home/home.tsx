import { Link } from "react-router-dom";
import { Container, Stack, Typography, Button } from "@mui/material";

export function HomePage() {
  return (
    <Container maxWidth="md" sx={{ py: 10, textAlign: "center" }}>
      <Typography variant="overline" color="#8098f0">
        Defending your future
      </Typography>
      <Typography variant="h3" color="#fff" sx={{ my: 1 }}>
        Dynamic Form Builder
      </Typography>
      <Typography variant="body1" color="#b0b0b0" sx={{ mb: 3 }}>
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry.
      </Typography>
      <Stack alignItems="center">
        <Button component={Link} to="/form" variant="contained" color="primary">
          FORM
        </Button>
      </Stack>
    </Container>
  );
}
