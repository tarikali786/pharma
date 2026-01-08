import AddIcon from "@mui/icons-material/Add";
import PeopleIcon from "@mui/icons-material/People";
import CategoryIcon from "@mui/icons-material/Category";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@mui/material/styles";

const quickActions = [
  {
    title: "View Products",
    description: "Browse and manage all pharmaceutical products",
    icon: <AddIcon />,
    color: "success",
    path: "/products",
  },
  {
    title: "Analytics",
    description: "View detailed reports and insights",
    icon: <PeopleIcon />,
    color: "primary",
    path: "/analytics",
  },
  {
    title: "Export Data",
    description: "Download product data in various formats",
    icon: <CategoryIcon />,
    color: "secondary",
    path: "/products",
  },
];

function QuickActions() {
  const navigate = useNavigate();
  const theme = useTheme();

  return (
    <div>
      <h2 className="mb-4 text-lg sm:text-xl font-semibold text-gray-900">
        Quick Actions
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickActions.map((action) => {
          const colorMap = {
            primary: theme.palette.primary.main,
            secondary: theme.palette.secondary.main,
            success: theme.palette.success.main,
            warning: theme.palette.warning.main,
          };
          const actionColor = colorMap[action.color] || colorMap.primary;

          return (
            <div
              key={action.title}
              className="h-full bg-white rounded-lg shadow-md p-4 sm:p-6 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              onClick={() => navigate(action.path)}
            >
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="rounded-lg p-3 flex items-center justify-center [&>svg]:w-6 [&>svg]:h-6"
                  style={{ backgroundColor: `${actionColor}15` }}
                >
                  <div style={{ color: actionColor }}>{action.icon}</div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1 text-gray-900">
                    {action.title}
                  </h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </div>
              </div>
              <button
                className="w-full py-2 px-4 text-sm font-medium rounded-md border transition-colors duration-200 hover:bg-opacity-10"
                style={{
                  borderColor: actionColor,
                  color: actionColor,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = `${actionColor}10`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                Go to {action.title}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default QuickActions;
