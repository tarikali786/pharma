import { useState, useMemo } from 'react';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  InputAdornment,
  Typography,
  CircularProgress,
  Alert,
  TableSortLabel,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { usePharmaData } from '../../hooks/usePharmaData';
import TableFilters from './TableFilters';
import ExportButton from './ExportButton';
import ErrorDisplay from '../common/ErrorDisplay';
import EmptyState from '../common/EmptyState';
import LoadingOverlay from '../common/LoadingOverlay';

function ProductsTable() {
  const { data, isLoading, error, refetch } = usePharmaData();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [orderBy, setOrderBy] = useState('productKey');
  const [order, setOrder] = useState('asc');
  const [filters, setFilters] = useState({
    pharmaceuticalForm: '',
    packageType: '',
    brandName: '',
    inn: '',
  });

  // Handle sorting
  const handleSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  // Handle filter changes
  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value,
    }));
    setPage(0); // Reset to first page when filter changes
  };

  // Clear all filters
  const handleClearFilters = () => {
    setFilters({
      pharmaceuticalForm: '',
      packageType: '',
      brandName: '',
      inn: '',
    });
    setPage(0);
  };

  // Filter and sort data
  const filteredData = useMemo(() => {
    if (!data) return [];

    let filtered = data;

    // Apply advanced filters
    if (filters.pharmaceuticalForm) {
      filtered = filtered.filter(
        (product) => product.pharmaceuticalForm === filters.pharmaceuticalForm
      );
    }
    if (filters.packageType) {
      filtered = filtered.filter(
        (product) => product.packageType === filters.packageType
      );
    }
    if (filters.brandName) {
      filtered = filtered.filter(
        (product) => product.brandName === filters.brandName
      );
    }
    if (filters.inn) {
      filtered = filtered.filter((product) => product.inn === filters.inn);
    }

    // Apply search filter
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter((product) => {
        return (
          (product.productKey || '').toLowerCase().includes(searchLower) ||
          (product.brandName || '').toLowerCase().includes(searchLower) ||
          (product.pharmaceuticalForm || '').toLowerCase().includes(searchLower) ||
          (product.packageType || '').toLowerCase().includes(searchLower) ||
          (product.inn || '').toLowerCase().includes(searchLower) ||
          (product.strength || '').toLowerCase().includes(searchLower)
        );
      });
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      const aValue = (a[orderBy] || '').toString().toLowerCase();
      const bValue = (b[orderBy] || '').toString().toLowerCase();

      if (order === 'asc') {
        return aValue.localeCompare(bValue);
      } else {
        return bValue.localeCompare(aValue);
      }
    });

    return sorted;
  }, [data, searchTerm, orderBy, order, filters]);

  // Pagination
  const paginatedData = useMemo(() => {
    const startIndex = page * rowsPerPage;
    return filteredData.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredData, page, rowsPerPage]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (isLoading) {
    return (
      <Box
        sx={{
          position: 'relative',
          minHeight: 400,
        }}
      >
        <LoadingOverlay open={true} message="Loading products..." />
      </Box>
    );
  }

  if (error) {
    return (
      <ErrorDisplay
        error={error}
        onRetry={refetch}
        title="Error loading products"
      />
    );
  }

  if (!data || data.length === 0) {
    return (
      <EmptyState
        title="No products available"
        message="There are no products in the database."
      />
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2,
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 1.5,
        }}
      >
        <Typography
          variant="h5"
          component="h1"
          sx={{
            fontWeight: 600,
            fontSize: { xs: '1.25rem', sm: '1.5rem' },
          }}
        >
          Products Table
        </Typography>
        <Box
          sx={{
            display: 'flex',
            gap: 1.5,
            alignItems: 'center',
            width: { xs: '100%', sm: 'auto' },
            flexDirection: { xs: 'column', sm: 'row' },
          }}
        >
          <TextField
            size="small"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(0); // Reset to first page on search
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
            sx={{
              minWidth: { xs: '100%', sm: 300 },
              '& .MuiOutlinedInput-root': {
                height: '36px',
              },
            }}
          />
          <ExportButton data={filteredData} filename="pharma-products" />
        </Box>
      </Box>

      {/* Advanced Filters */}
      <TableFilters
        data={data}
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
      />

      {/* Results Count */}
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Showing {paginatedData.length} of {filteredData.length} products
        {(searchTerm || Object.values(filters).some((f) => f)) &&
          ` (filtered from ${data.length} total)`}
      </Typography>

      {/* Table */}
      <TableContainer
        component={Paper}
        sx={{
          maxHeight: {
            xs: 'calc(100vh - 300px)',
            sm: 'calc(100vh - 250px)',
            md: 'calc(100vh - 200px)',
          },
          minHeight: {
            xs: 400,
            sm: 500,
            md: 650,
          },
          overflowX: 'auto',
          overflowY: 'auto',
          '&::-webkit-scrollbar': {
            height: 8,
            width: 8,
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: 'rgba(0,0,0,0.05)',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: 'rgba(0,0,0,0.2)',
            borderRadius: 4,
            '&:hover': {
              backgroundColor: 'rgba(0,0,0,0.3)',
            },
          },
        }}
      >
        <Table
          stickyHeader
          sx={{
            minWidth: {
              xs: 800,
              sm: 1000,
              md: 1200,
            },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  fontWeight: 600,
                  backgroundColor: 'background.default',
                  fontSize: '0.875rem',
                  minWidth: 120,
                  width: 120,
                  whiteSpace: 'nowrap',
                  position: 'sticky',
                  left: 0,
                  zIndex: 4,
                  boxShadow: '2px 0 4px rgba(0,0,0,0.1)',
                  borderRight: (theme) => `1px solid ${theme.palette.divider}`,
                }}
                sortDirection={orderBy === 'productKey' ? order : false}
              >
                <TableSortLabel
                  active={orderBy === 'productKey'}
                  direction={orderBy === 'productKey' ? order : 'asc'}
                  onClick={() => handleSort('productKey')}
                  sx={{ fontSize: '0.875rem' }}
                >
                  Product Key
                </TableSortLabel>
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 600,
                  backgroundColor: 'background.default',
                  fontSize: '0.875rem',
                  minWidth: 200,
                  whiteSpace: 'nowrap',
                }}
                sortDirection={orderBy === 'brandName' ? order : false}
              >
                <TableSortLabel
                  active={orderBy === 'brandName'}
                  direction={orderBy === 'brandName' ? order : 'asc'}
                  onClick={() => handleSort('brandName')}
                  sx={{ fontSize: '0.875rem' }}
                >
                  Brand Name
                </TableSortLabel>
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 600,
                  backgroundColor: 'background.default',
                  fontSize: '0.875rem',
                  minWidth: 120,
                  whiteSpace: 'nowrap',
                }}
                sortDirection={orderBy === 'strength' ? order : false}
              >
                <TableSortLabel
                  active={orderBy === 'strength'}
                  direction={orderBy === 'strength' ? order : 'asc'}
                  onClick={() => handleSort('strength')}
                  sx={{ fontSize: '0.875rem' }}
                >
                  Strength
                </TableSortLabel>
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 600,
                  backgroundColor: 'background.default',
                  fontSize: '0.875rem',
                  minWidth: 80,
                  whiteSpace: 'nowrap',
                }}
              >
                Unit
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 600,
                  backgroundColor: 'background.default',
                  fontSize: '0.875rem',
                  minWidth: 150,
                  whiteSpace: 'nowrap',
                }}
                sortDirection={orderBy === 'pharmaceuticalForm' ? order : false}
              >
                <TableSortLabel
                  active={orderBy === 'pharmaceuticalForm'}
                  direction={orderBy === 'pharmaceuticalForm' ? order : 'asc'}
                  onClick={() => handleSort('pharmaceuticalForm')}
                  sx={{ fontSize: '0.875rem' }}
                >
                  Form
                </TableSortLabel>
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 600,
                  backgroundColor: 'background.default',
                  fontSize: '0.875rem',
                  minWidth: 250,
                  whiteSpace: 'nowrap',
                }}
                sortDirection={orderBy === 'packageType' ? order : false}
              >
                <TableSortLabel
                  active={orderBy === 'packageType'}
                  direction={orderBy === 'packageType' ? order : 'asc'}
                  onClick={() => handleSort('packageType')}
                  sx={{ fontSize: '0.875rem' }}
                >
                  Package Type
                </TableSortLabel>
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 600,
                  backgroundColor: 'background.default',
                  fontSize: '0.875rem',
                  minWidth: 150,
                  whiteSpace: 'nowrap',
                }}
              >
                Pack Size
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 600,
                  backgroundColor: 'background.default',
                  fontSize: '0.875rem',
                  minWidth: 300,
                  whiteSpace: 'nowrap',
                }}
              >
                INN
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Typography variant="h6" color="text.secondary">
                      No products found
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Try adjusting your search or filters to find what you're looking for.
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map((product, index) => (
                <TableRow
                  key={product.productKey || index}
                  sx={{
                    height: '52px',
                    '&:hover': {
                      backgroundColor: 'action.hover',
                    },
                    '& .MuiTableCell-root': {
                      padding: '8px 16px',
                    },
                  }}
                >
                  <TableCell
                    sx={{
                      fontFamily: 'monospace',
                      fontSize: '0.875rem',
                      minWidth: 120,
                      width: 120,
                      whiteSpace: 'nowrap',
                      position: 'sticky',
                      left: 0,
                      backgroundColor: 'background.paper',
                      zIndex: 2,
                      boxShadow: '2px 0 4px rgba(0,0,0,0.1)',
                      borderRight: (theme) => `1px solid ${theme.palette.divider}`,
                    }}
                  >
                    {product.productKey ? String(product.productKey) : '-'}
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 500,
                      fontSize: '0.875rem',
                      minWidth: 200,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                    title={product.brandName || ''}
                  >
                    {product.brandName || '-'}
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: '0.875rem',
                      minWidth: 120,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {product.strength || '-'}
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: '0.875rem',
                      minWidth: 80,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {product.unitOfStrength || '-'}
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: '0.875rem',
                      minWidth: 150,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                    title={product.pharmaceuticalForm || ''}
                  >
                    {product.pharmaceuticalForm || '-'}
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: '0.875rem',
                      minWidth: 250,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                    title={product.packageType || ''}
                  >
                    {product.packageType || '-'}
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: '0.875rem',
                      minWidth: 150,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {product.packSize || '-'}
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: '0.875rem',
                      minWidth: 300,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                    title={product.inn || ''}
                  >
                    {product.inn || '-'}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <TablePagination
        component="div"
        count={filteredData.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25, 50, 100]}
        sx={{ mt: 2 }}
      />
    </Box>
  );
}

export default ProductsTable;
