import { Container } from "@mui/material";

import { FormBuilder } from "../../components/form-builder";

export function FormPage() {
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <FormBuilder />
    </Container>
  );
}
