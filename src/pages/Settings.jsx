import { Box, Typography, Container } from "@mui/material";

function Settings() {
  return (
    <Container maxWidth="xl">
      <Box>
        <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4 }}>
          Settings
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Settings content will be added here...
        </Typography>
      </Box>
    </Container>
  );
}

export default Settings;
