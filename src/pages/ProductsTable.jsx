import { Container } from '@mui/material';
import ProductsTableComponent from '../components/table/ProductsTable';

function ProductsTable() {
  return (
    <Container maxWidth="xl" sx={{ py: { xs: 1, sm: 2 }, px: { xs: 1, sm: 2, md: 3 } }}>
      <ProductsTableComponent />
    </Container>
  );
}

export default ProductsTable;

