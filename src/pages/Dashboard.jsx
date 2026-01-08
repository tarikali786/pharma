import { useMemo } from "react";
import SummaryCards from "../components/dashboard/SummaryCards";
import QuickActions from "../components/dashboard/QuickActions";
import RecentActivity from "../components/dashboard/RecentActivity";
import ChartWrapper from "../components/charts/ChartWrapper";
import { usePharmaData } from "../hooks/usePharmaData";
import { transformDataForCharts } from "../services/dataService";
import { Box, Typography, Fade } from "@mui/material";

function Dashboard() {
  const { data, isLoading } = usePharmaData();
  const chartData = useMemo(
    () => (data ? transformDataForCharts(data) : null),
    [data]
  );

  // Get current date
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Box
      sx={{
        width: "100%",
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 2, sm: 3 },
        animation: "fadeIn 0.3s ease-in",
        "@keyframes fadeIn": {
          from: { opacity: 0, transform: "translateY(10px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      }}
    >
      <Fade in timeout={300}>
        <Box>
          {/* Header Section */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              mb: { xs: 4, md: 6 },
              gap: 2,
            }}
          >
            <Box>
              <Typography
                variant="h4"
                component="h1"
                sx={{
                  mb: 1,
                  fontWeight: 700,
                  fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
                  color: "text.primary",
                }}
              >
                Dashboard
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: "0.875rem", sm: "1rem" },
                  color: "text.secondary",
                }}
              >
                Welcome back! Here's what's happening with your platform.
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{
                fontSize: { xs: "0.875rem", sm: "1rem" },
                fontWeight: 500,
                color: "text.secondary",
              }}
            >
              {currentDate}
            </Typography>
          </Box>

          {/* Summary Cards */}
          <Box sx={{ mb: { xs: 4, md: 6 } }}>
            <SummaryCards />
          </Box>

          {/* Charts Section */}
          {!isLoading && chartData && chartData.pharmaceuticalForms && (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "repeat(2, 1fr)",
                },
                gap: { xs: 3, md: 4 },
                mb: { xs: 4, md: 6 },
              }}
            >
              <ChartWrapper
                title="Pharmaceutical Forms Distribution"
                data={chartData.pharmaceuticalForms}
                dataKey="name"
                valueKey="count"
              />
              <ChartWrapper
                title="Package Types Distribution"
                data={chartData.packageTypes}
                dataKey="name"
                valueKey="count"
              />
            </Box>
          )}

          {/* Quick Actions and Recent Activity */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                lg: "repeat(1, 1fr)",
              },
              gap: { xs: 3, md: 4 },
            }}
          >
            <QuickActions />
            <RecentActivity />
          </Box>
        </Box>
      </Fade>
    </Box>
  );
}

export default Dashboard;
