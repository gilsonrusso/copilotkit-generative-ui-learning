import { Box, Typography } from "@mui/material";
import * as Icons from "@mui/icons-material";
import { resolveText } from "./utils";

export function CatalogMetric({ props }: { props: { label: string; value: string; trend?: "up" | "down" | "neutral"; trendValue?: string } }) {
  const trendColor =
    props.trend === "up" ? "#00ff88" : props.trend === "down" ? "#ff3366" : "#8b949e";
  
  const TrendIcon =
    props.trend === "up"
      ? Icons.TrendingUp
      : props.trend === "down"
      ? Icons.TrendingDown
      : Icons.TrendingFlat;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
      <Typography
        variant="caption"
        sx={{
          color: "#8b949e",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        }}
      >
        {resolveText(props.label)}
      </Typography>
      <Box sx={{ display: "flex", alignItems: "baseline", gap: 1 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "-0.02em",
          }}
        >
          {resolveText(props.value)}
        </Typography>
        {props.trend && props.trendValue && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.25, color: trendColor }}>
            <TrendIcon sx={{ fontSize: 16 }} />
            <Typography variant="body2" sx={{ fontWeight: 700, fontSize: "13px" }}>
              {resolveText(props.trendValue)}
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}
