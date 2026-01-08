import { Box, CircularProgress, Backdrop } from "@mui/material";

/**
 * Loading overlay component for tables and large content areas
 */
function LoadingOverlay({ open = true, message }) {
  return (
    <Backdrop
      open={open}
      sx={{
        color: "#fff",
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <CircularProgress color="inherit" />
      {message && (
        <Box
          component="span"
          sx={{
            color: "white",
            fontSize: "0.875rem",
            fontWeight: 500,
          }}
        >
          {message}
        </Box>
      )}
    </Backdrop>
  );
}

export default LoadingOverlay;

