import {
  AppBar as MuiAppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';

function AppBar({ onMenuClick }) {
  return (
    <MuiAppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer - 1,
        backgroundColor: 'background.paper',
        color: 'text.primary',
        boxShadow: (theme) => theme.shadows[2],
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          aria-expanded="false"
          edge="start"
          onClick={onMenuClick}
          sx={{
            mr: 2,
            display: { md: 'none' },
            '&:focus-visible': {
              outline: '2px solid',
              outlineOffset: 2,
            },
          }}
        >
          <MenuIcon />
        </IconButton>
        <Typography
          variant="h6"
          noWrap
          component="div"
          sx={{
            flexGrow: 1,
            fontWeight: 600,
            color: 'text.primary',
          }}
        >
          Pharmaceutical Data Dashboard
        </Typography>
        <Box
          sx={{
            display: { xs: 'none', sm: 'flex' },
            alignItems: 'center',
            gap: 1,
          }}
        >
          <IconButton color="inherit">
            <SearchIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </MuiAppBar>
  );
}

export default AppBar;

