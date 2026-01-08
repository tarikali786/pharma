import { useMemo } from "react";
import { CircularProgress, Box } from "@mui/material";
import InventoryIcon from "@mui/icons-material/Inventory";
import ScienceIcon from "@mui/icons-material/Science";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import MedicationIcon from "@mui/icons-material/Medication";
import KPICard from "./KPICard";
import { usePharmaData } from "../../hooks/usePharmaData";
import { calculateSummaryStats } from "../../services/dataService";
import ErrorDisplay from "../common/ErrorDisplay";
import EmptyState from "../common/EmptyState";

function SummaryCards() {
  const { data, isLoading, error, refetch } = usePharmaData();

  // Calculate stats - must be called before any early returns to follow Rules of Hooks
  const stats = useMemo(() => {
    if (!data || data.length === 0) return null;
    return calculateSummaryStats(data);
  }, [data]);

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: 200,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <ErrorDisplay
        error={error}
        onRetry={refetch}
        title="Error loading summary data"
      />
    );
  }

  if (!data || data.length === 0 || !stats) {
    return (
      <EmptyState
        title="No data available"
        message="Unable to load product data. Please check your data source."
      />
    );
  }

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"
      role="region"
      aria-label="Summary statistics"
    >
      <div className="col-span-1">
        <KPICard
          title="Total Products"
          value={stats.totalProducts}
          icon={
            <InventoryIcon
              sx={(theme) => ({
                color: theme.palette.primary.main,
                fontSize: { xs: 24, sm: 28 },
              })}
            />
          }
          color="primary"
          trend="+12%"
          trendLabel="this month"
        />
      </div>
      <div className="col-span-1">
        <KPICard
          title="Pharmaceutical Forms"
          value={stats.uniqueForms}
          icon={
            <ScienceIcon
              sx={(theme) => ({
                color: theme.palette.secondary.main,
                fontSize: { xs: 24, sm: 28 },
              })}
            />
          }
          color="secondary"
          trend="+8%"
          trendLabel="this week"
        />
      </div>
      <div className="col-span-1">
        <KPICard
          title="Package Types"
          value={stats.uniquePackageTypes}
          icon={
            <Inventory2Icon
              sx={(theme) => ({
                color: theme.palette.success.main,
                fontSize: { xs: 24, sm: 28 },
              })}
            />
          }
          color="success"
        />
      </div>
      <div className="col-span-1">
        <KPICard
          title="Active Ingredients"
          value={stats.uniqueINNs}
          icon={
            <MedicationIcon
              sx={(theme) => ({
                color: theme.palette.warning.main,
                fontSize: { xs: 24, sm: 28 },
              })}
            />
          }
          color="warning"
          trend="+5"
          trendLabel="recent"
        />
      </div>
    </div>
  );
}

export default SummaryCards;
