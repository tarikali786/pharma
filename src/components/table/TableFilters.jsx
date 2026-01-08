import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Button,
  Paper,
} from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';
import { getUniqueValues } from '../../services/dataService';

function TableFilters({ data, filters, onFilterChange, onClearFilters }) {
  if (!data || data.length === 0) return null;

  const uniqueForms = getUniqueValues(data, 'pharmaceuticalForm');
  const uniquePackageTypes = getUniqueValues(data, 'packageType');
  const uniqueBrands = getUniqueValues(data, 'brandName');
  const uniqueINNs = getUniqueValues(data, 'inn');

  const hasActiveFilters =
    filters.pharmaceuticalForm ||
    filters.packageType ||
    filters.brandName ||
    filters.inn;

  return (
    <Paper
      sx={{
        p: 1.5,
        mb: 2,
        backgroundColor: 'background.paper',
        border: (theme) => `1px solid ${theme.palette.divider}`,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: { xs: 1, sm: 1.5 },
          alignItems: 'flex-end',
        }}
      >
        <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 180 } }}>
          <InputLabel sx={{ fontSize: '0.875rem' }}>Pharmaceutical Form</InputLabel>
          <Select
            value={filters.pharmaceuticalForm || ''}
            label="Pharmaceutical Form"
            onChange={(e) =>
              onFilterChange('pharmaceuticalForm', e.target.value)
            }
            sx={{
              height: '36px',
              '& .MuiSelect-select': {
                fontSize: '0.875rem',
                padding: '8px 14px',
              },
            }}
          >
            <MenuItem value="" sx={{ fontSize: '0.875rem' }}>All Forms</MenuItem>
            {uniqueForms.map((form) => (
              <MenuItem key={form} value={form} sx={{ fontSize: '0.875rem' }}>
                {form}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 180 } }}>
          <InputLabel sx={{ fontSize: '0.875rem' }}>Package Type</InputLabel>
          <Select
            value={filters.packageType || ''}
            label="Package Type"
            onChange={(e) => onFilterChange('packageType', e.target.value)}
            sx={{
              height: '36px',
              '& .MuiSelect-select': {
                fontSize: '0.875rem',
                padding: '8px 14px',
              },
            }}
          >
            <MenuItem value="" sx={{ fontSize: '0.875rem' }}>All Types</MenuItem>
            {uniquePackageTypes.map((type) => (
              <MenuItem key={type} value={type} sx={{ fontSize: '0.875rem' }}>
                {type}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 180 } }}>
          <InputLabel sx={{ fontSize: '0.875rem' }}>Brand Name</InputLabel>
          <Select
            value={filters.brandName || ''}
            label="Brand Name"
            onChange={(e) => onFilterChange('brandName', e.target.value)}
            sx={{
              height: '36px',
              '& .MuiSelect-select': {
                fontSize: '0.875rem',
                padding: '8px 14px',
              },
            }}
          >
            <MenuItem value="" sx={{ fontSize: '0.875rem' }}>All Brands</MenuItem>
            {uniqueBrands.slice(0, 50).map((brand) => (
              <MenuItem key={brand} value={brand} sx={{ fontSize: '0.875rem' }}>
                {brand}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 180 } }}>
          <InputLabel sx={{ fontSize: '0.875rem' }}>Active Ingredient (INN)</InputLabel>
          <Select
            value={filters.inn || ''}
            label="Active Ingredient (INN)"
            onChange={(e) => onFilterChange('inn', e.target.value)}
            sx={{
              height: '36px',
              '& .MuiSelect-select': {
                fontSize: '0.875rem',
                padding: '8px 14px',
              },
            }}
          >
            <MenuItem value="" sx={{ fontSize: '0.875rem' }}>All Ingredients</MenuItem>
            {uniqueINNs.slice(0, 50).map((inn) => (
              <MenuItem key={inn} value={inn} sx={{ fontSize: '0.875rem' }}>
                {inn.length > 40 ? `${inn.substring(0, 40)}...` : inn}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {hasActiveFilters && (
          <Button
            variant="outlined"
            size="small"
            startIcon={<ClearIcon fontSize="small" />}
            onClick={onClearFilters}
            sx={{
              height: '36px',
              fontSize: '0.875rem',
              textTransform: 'none',
            }}
          >
            Clear Filters
          </Button>
        )}
      </Box>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {filters.pharmaceuticalForm && (
            <Chip
              label={`Form: ${filters.pharmaceuticalForm}`}
              onDelete={() => onFilterChange('pharmaceuticalForm', '')}
              size="small"
              color="primary"
              variant="outlined"
            />
          )}
          {filters.packageType && (
            <Chip
              label={`Package: ${filters.packageType}`}
              onDelete={() => onFilterChange('packageType', '')}
              size="small"
              color="primary"
              variant="outlined"
            />
          )}
          {filters.brandName && (
            <Chip
              label={`Brand: ${filters.brandName}`}
              onDelete={() => onFilterChange('brandName', '')}
              size="small"
              color="primary"
              variant="outlined"
            />
          )}
          {filters.inn && (
            <Chip
              label={`INN: ${filters.inn.length > 30 ? `${filters.inn.substring(0, 30)}...` : filters.inn}`}
              onDelete={() => onFilterChange('inn', '')}
              size="small"
              color="primary"
              variant="outlined"
            />
          )}
        </Box>
      )}
    </Paper>
  );
}

export default TableFilters;
