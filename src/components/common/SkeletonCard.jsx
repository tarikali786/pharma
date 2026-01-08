import { Card, CardContent, Box, Skeleton } from "@mui/material";

/**
 * Skeleton loader for KPI cards
 */
function SkeletonCard() {
  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 2,
        boxShadow: 2,
      }}
    >
      <CardContent sx={{ flexGrow: 1, p: { xs: 2, sm: 3, md: 4 } }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {/* Icon skeleton */}
          <Skeleton
            variant="rectangular"
            width={56}
            height={56}
            sx={{ borderRadius: 2 }}
          />
          {/* Title skeleton */}
          <Skeleton variant="text" width="60%" height={24} />
          {/* Value skeleton */}
          <Skeleton variant="text" width="40%" height={40} />
          {/* Trend skeleton */}
          <Skeleton variant="text" width="50%" height={20} />
        </Box>
      </CardContent>
    </Card>
  );
}

export default SkeletonCard;

