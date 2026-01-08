import { memo } from "react";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { useTheme } from "@mui/material/styles";

function KPICard({ title, value, icon, color = "primary", trend, trendLabel }) {
  const theme = useTheme();

  const colorMap = {
    primary: {
      main: theme.palette.primary.main,
      light: `${theme.palette.primary.main}15`,
    },
    secondary: {
      main: theme.palette.secondary.main,
      light: `${theme.palette.secondary.main}15`,
    },
    success: {
      main: theme.palette.success.main,
      light: `${theme.palette.success.main}15`,
    },
    warning: {
      main: theme.palette.warning.main,
      light: `${theme.palette.warning.main}15`,
    },
  };

  const cardColor = colorMap[color] || colorMap.primary;

  return (
    <div
      className="h-full flex flex-col bg-white rounded-lg shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-xl p-4 sm:p-5 md:p-6"
      role="region"
      aria-label={`KPI Card: ${title}`}
    >
      <div className="flex flex-col items-start gap-2 grow">
        {/* Icon at top */}
        <div
          className="rounded-lg p-2 sm:p-3 flex items-center justify-center [&>svg]:w-6 [&>svg]:h-6 sm:[&>svg]:w-7 sm:[&>svg]:h-7"
          style={{ backgroundColor: cardColor.light }}
          aria-hidden="true"
        >
          {icon}
        </div>

        {/* Title */}
        <p
          className="text-gray-600 font-medium text-sm sm:text-base"
          aria-label={`${title} value`}
        >
          {title}
        </p>

        {/* Value */}
        <div
          className="font-bold text-2xl sm:text-3xl leading-tight"
          style={{ color: cardColor.main }}
          aria-live="polite"
        >
          {value.toLocaleString()}
        </div>

        {/* Trend */}
        {trend && trendLabel && (
          <div
            className="flex items-center gap-1"
            aria-label={`Trend: ${trend} ${trendLabel}`}
          >
            <TrendingUpIcon
              className="text-green-600"
              sx={{ fontSize: 14 }}
              aria-hidden="true"
            />
            <span className="text-green-600 font-medium text-xs">{trend}</span>
            <span className="text-gray-500 text-xs">{trendLabel}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(KPICard);
