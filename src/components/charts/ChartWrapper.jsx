import { useState, memo } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  Skeleton,
  CircularProgress,
} from "@mui/material";
import BarChart from "./BarChart";
import LineChart from "./LineChart";
import DonutChart from "./DonutChart";

const chartTypes = [
  { value: "bar", label: "Bar Chart" },
  { value: "line", label: "Line Chart" },
  { value: "donut", label: "Donut Chart" },
];

function ChartWrapper({
  title,
  data,
  dataKey = "name",
  valueKey = "count",
  isLoading = false,
}) {
  const [chartType, setChartType] = useState("bar");

  const handleChartTypeChange = (event) => {
    setChartType(event.target.value);
  };

  const renderChart = () => {
    if (isLoading || !data || data.length === 0) {
      return (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            minHeight: 300,
          }}
        >
          <CircularProgress />
        </Box>
      );
    }

    switch (chartType) {
      case "bar":
        return <BarChart data={data} dataKey={dataKey} valueKey={valueKey} />;
      case "line":
        return <LineChart data={data} dataKey={dataKey} valueKey={valueKey} />;
      case "donut":
        return <DonutChart data={data} dataKey={dataKey} valueKey={valueKey} />;
      default:
        return <BarChart data={data} dataKey={dataKey} valueKey={valueKey} />;
    }
  };

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 4,
        },
      }}
      role="region"
      aria-label={`Chart: ${title}`}
    >
      <CardContent sx={{ flexGrow: 1, p: { xs: 2, sm: 2.5, md: 3 } }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
          }}
        >
          <Typography
            variant="h6"
            component="h3"
            sx={{ fontWeight: 600 }}
            id={`chart-title-${title.replace(/\s+/g, "-").toLowerCase()}`}
          >
            {title}
          </Typography>
          <FormControl
            size="small"
            sx={{ minWidth: { xs: "100%", sm: 150 } }}
            aria-label="Chart type selector"
          >
            <InputLabel>Chart Type</InputLabel>
            <Select
              value={chartType}
              label="Chart Type"
              onChange={handleChartTypeChange}
              aria-describedby={`chart-title-${title
                .replace(/\s+/g, "-")
                .toLowerCase()}`}
            >
              {chartTypes.map((type) => (
                <MenuItem key={type.value} value={type.value}>
                  {type.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
        <Box
          sx={{
            height: { xs: 300, sm: 400, md: 450 },
            position: "relative",
            width: "100%",
          }}
          role="img"
          aria-label={`${title} visualization`}
        >
          {renderChart()}
        </Box>
      </CardContent>
    </Card>
  );
}

export default memo(ChartWrapper);
