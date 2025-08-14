import {
  FormControl,
  OutlinedInput,
  Stack,
  Typography,
  Button,
} from "@mui/material";

import { FormConfigType } from "../../shared/types";

import "./assets/styles.css";

interface FormConfigProps {
  formConfig: FormConfigType;
  onConfigChange: (field: keyof FormConfigType, value: number) => void;
  onBuildForm: () => void;
}

export function FormConfigComponent({
  formConfig,
  onConfigChange,
  onBuildForm,
}: FormConfigProps) {
  return (
    <div className="config-section">
      <Stack spacing={2} mb={2}>
        <Typography className="config-label">Input fields:</Typography>
        <FormControl size="small">
          <OutlinedInput
            type="number"
            inputProps={{ min: 0 }}
            placeholder="0"
            onChange={(e) =>
              onConfigChange("input", parseInt(e.target.value) || 0)
            }
          />
        </FormControl>
        <Typography className="config-label">Textarea fields:</Typography>
        <FormControl size="small">
          <OutlinedInput
            type="number"
            inputProps={{ min: 0 }}
            placeholder="0"
            onChange={(e) =>
              onConfigChange("textarea", parseInt(e.target.value) || 0)
            }
          />
        </FormControl>
        <Typography className="config-label">Checkbox fields:</Typography>
        <FormControl size="small">
          <OutlinedInput
            type="number"
            inputProps={{ min: 0 }}
            placeholder="0"
            onChange={(e) =>
              onConfigChange("checkbox", parseInt(e.target.value) || 0)
            }
          />
        </FormControl>
      </Stack>
      <Button
        variant="contained"
        color="primary"
        onClick={onBuildForm}
        className="build-button"
      >
        Build
      </Button>
    </div>
  );
}
