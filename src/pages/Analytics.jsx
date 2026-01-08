import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  Fade,
} from "@mui/material";
import { usePharmaData } from "../hooks/usePharmaData";
import {
  transformDataForCharts,
  calculateSummaryStats,
} from "../services/dataService";
import ChartWrapper from "../components/charts/ChartWrapper";
import ErrorDisplay from "../components/common/ErrorDisplay";
import EmptyState from "../components/common/EmptyState";
import LoadingOverlay from "../components/common/LoadingOverlay";

function Analytics() {
  const { data, isLoading, error, refetch } = usePharmaData();
  const chartData = data ? transformDataForCharts(data) : null;
  const stats = data ? calculateSummaryStats(data) : null;

  if (isLoading) {
    return (
      <Box
        sx={{
          position: "relative",
          minHeight: 400,
        }}
      >
        <LoadingOverlay open={true} message="Loading analytics..." />
      </Box>
    );
  }

  if (error) {
    return (
      <Container
        maxWidth={false}
        sx={{ px: { xs: 2, sm: 3, md: 4 }, width: "100%" }}
      >
        <ErrorDisplay
          error={error}
          onRetry={refetch}
          title="Error loading analytics"
        />
      </Container>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Container
        maxWidth={false}
        sx={{ px: { xs: 2, sm: 3, md: 4 }, width: "100%" }}
      >
        <EmptyState
          title="No data available"
          message="Unable to load analytics data. Please check your data source."
        />
      </Container>
    );
  }

  return (
    <Container
      maxWidth={false}
      sx={{
        px: { xs: 2, sm: 3, md: 4 },
        width: "100%",
        animation: "fadeIn 0.3s ease-in",
        "@keyframes fadeIn": {
          from: { opacity: 0, transform: "translateY(10px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      }}
    >
      <Fade in timeout={300}>
        <Box>
          {/* Header */}
          <Box sx={{ mb: { xs: 3, md: 4 } }}>
            <Typography
              variant="h4"
              component="h1"
              sx={{
                mb: 1,
                fontWeight: 700,
                color: "text.primary",
                fontSize: { xs: "1.5rem", sm: "2rem", md: "2.125rem" },
              }}
            >
              Analytics & Insights
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ fontSize: { xs: "0.875rem", sm: "1rem" } }}
            >
              Comprehensive analysis and visualizations of pharmaceutical
              product data
            </Typography>
          </Box>

          {/* Summary Stats */}
          {stats && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 my-6">
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 1, fontSize: "0.875rem" }}
                    >
                      Total Products
                    </Typography>
                    <Typography
                      variant="h4"
                      sx={{ fontWeight: 700, color: "primary.main" }}
                    >
                      {stats.totalProducts.toLocaleString()}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 1, fontSize: "0.875rem" }}
                    >
                      Unique Forms
                    </Typography>
                    <Typography
                      variant="h4"
                      sx={{ fontWeight: 700, color: "secondary.main" }}
                    >
                      {stats.uniqueForms.toLocaleString()}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 1, fontSize: "0.875rem" }}
                    >
                      Package Types
                    </Typography>
                    <Typography
                      variant="h4"
                      sx={{ fontWeight: 700, color: "success.main" }}
                    >
                      {stats.uniquePackageTypes.toLocaleString()}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 1, fontSize: "0.875rem" }}
                    >
                      Active Ingredients
                    </Typography>
                    <Typography
                      variant="h4"
                      sx={{ fontWeight: 700, color: "warning.main" }}
                    >
                      {stats.uniqueINNs.toLocaleString()}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </div>
          )}

          {/* Charts Section */}
          {chartData && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4 my-6">
                <Grid item xs={12}>
                  <ChartWrapper
                    title="Pharmaceutical Forms Distribution"
                    data={chartData.pharmaceuticalForms}
                    dataKey="name"
                    valueKey="count"
                  />
                </Grid>
                <Grid item xs={12}>
                  <ChartWrapper
                    title="Package Types Distribution"
                    data={chartData.packageTypes}
                    dataKey="name"
                    valueKey="count"
                  />
                </Grid>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4 my-6">
                <Grid item xs={12}>
                  {chartData.strengthUnits &&
                    chartData.strengthUnits.length > 0 && (
                      <ChartWrapper
                        title="Strength Units Distribution"
                        data={chartData.strengthUnits.slice(0, 10)}
                        dataKey="name"
                        valueKey="count"
                      />
                    )}
                </Grid>
                <Grid item xs={12}>
                  {chartData.topBrands && chartData.topBrands.length > 0 && (
                    <ChartWrapper
                      title="Top 10 Brands"
                      data={chartData.topBrands}
                      dataKey="name"
                      valueKey="count"
                    />
                  )}
                </Grid>
              </div>
            </>
          )}

          {/* Additional Insights */}
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Data Insights
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1 }}
                  >
                    Most Common Form
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {chartData?.pharmaceuticalForms[0]?.name || "N/A"} (
                    {chartData?.pharmaceuticalForms[0]?.count || 0} products)
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1 }}
                  >
                    Most Common Package Type
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {chartData?.packageTypes[0]?.name || "N/A"} (
                    {chartData?.packageTypes[0]?.count || 0} products)
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1 }}
                  >
                    Top Brand
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {chartData?.topBrands[0]?.name || "N/A"} (
                    {chartData?.topBrands[0]?.count || 0} products)
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1 }}
                  >
                    Data Coverage
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {stats?.totalProducts || 0} products across{" "}
                    {stats?.uniqueForms || 0} different forms
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Box>
      </Fade>
    </Container>
  );
}

export default Analytics;
