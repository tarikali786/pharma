import { Alert, AlertTitle, Button, Box } from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

/**
 * Reusable error display component with retry functionality
 */
function ErrorDisplay({ error, onRetry, title = "Error loading data" }) {
  return (
    <Alert
      severity="error"
      icon={<ErrorOutlineIcon />}
      sx={{ mb: 3 }}
      action={
        onRetry && (
          <Button
            color="inherit"
            size="small"
            startIcon={<RefreshIcon />}
            onClick={onRetry}
          >
            Retry
          </Button>
        )
      }
    >
      <AlertTitle sx={{ fontWeight: 600 }}>{title}</AlertTitle>
      {error?.message || "An unexpected error occurred. Please try again."}
    </Alert>
  );
}

export default ErrorDisplay;

