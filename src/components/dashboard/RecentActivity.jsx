import ArticleIcon from "@mui/icons-material/Article";
import InventoryIcon from "@mui/icons-material/Inventory";
import { useTheme } from "@mui/material/styles";

// Mock recent activity data - replace with real data later
const recentActivities = [
  {
    type: "product",
    title: "New product added: Verzenio",
    date: "03/12/2025",
    icon: <InventoryIcon />,
    color: "primary",
  },
  {
    type: "product",
    title: "Product updated: EPINOSINE B FORTE",
    date: "28/11/2025",
    icon: <InventoryIcon />,
    color: "primary",
  },
  {
    type: "product",
    title: "New product added: GLUCOPHAGE TABLETS",
    date: "28/11/2025",
    icon: <InventoryIcon />,
    color: "primary",
  },
  {
    type: "data",
    title: "Data export completed",
    date: "27/10/2025",
    icon: <ArticleIcon />,
    color: "success",
  },
];

function RecentActivity() {
  const theme = useTheme();

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
      <h2 className="mb-4 text-lg sm:text-xl font-semibold text-gray-900">
        Recent Activity
      </h2>
      <div className="space-y-0">
        {recentActivities.map((activity, index) => {
          const colorMap = {
            primary: theme.palette.primary.main,
            secondary: theme.palette.secondary.main,
            success: theme.palette.success.main,
            warning: theme.palette.warning.main,
          };
          const activityColor = colorMap[activity.color] || colorMap.primary;

          return (
            <div
              key={index}
              className={`py-4 flex items-start gap-3 ${
                index < recentActivities.length - 1
                  ? "border-b border-gray-200"
                  : ""
              }`}
            >
              <div
                className="shrink-0 mt-0.5 [&>svg]:w-5 [&>svg]:h-5"
                style={{ color: activityColor }}
              >
                {activity.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm sm:text-base font-medium text-gray-900 mb-1">
                  {activity.title}
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium"
                    style={{
                      backgroundColor: `${activityColor}15`,
                      color: activityColor,
                    }}
                  >
                    Created
                  </span>
                  <span className="text-xs text-gray-500">
                    • {activity.date}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RecentActivity;
