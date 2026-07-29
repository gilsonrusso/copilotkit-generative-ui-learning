import { useState } from "react";
import { z } from "zod";
import { Card, CardContent, Typography, Box } from "@mui/material";
import { PieChart as MuiPieChart } from "@mui/x-charts/PieChart";
import { PieChartSchema } from "../schemas";

export type PieChartPropsType = z.infer<typeof PieChartSchema>;

// A preset of premium colors matching the glassmorphic dark theme
const COLORS = [
  "#66fcf1", // Cyan
  "#4facfe", // Bright blue
  "#b983ff", // Lavender/violet
  "#ff7e67", // Coral
  "#00f2fe", // Electric cyan
  "#fbc2eb", // Pink
  "#a18cd1", // Purple
];

export function PieChart({ title, data }: PieChartPropsType) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const safeData = data ?? [];
  const total = safeData.reduce((sum, item) => sum + (item?.value ?? 0), 0);

  if (total === 0 || safeData.length === 0) {
    return (
      <Card
        sx={{
          borderRadius: "16px",
          background: "rgba(31, 40, 51, 0.45)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          p: 3,
        }}
      >
        <Typography variant="body1" align="center" color="textSecondary">
          Nenhum dado disponível para {title}
        </Typography>
      </Card>
    );
  }

  // Pre-calculate percentages and assign colors
  const slices = safeData.map((item, index) => {
    const percentage = total > 0 ? (item.value / total) * 100 : 0;
    const color = COLORS[index % COLORS.length];
    return {
      ...item,
      percentage,
      color,
    };
  });

  return (
    <Card
      sx={{
        borderRadius: "16px",
        background: "rgba(31, 40, 51, 0.45)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(102, 252, 241, 0.2)",
        boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
        color: "#ffffff",
        overflow: "hidden",
        width: "100%",
        maxWidth: 500,
        margin: "12px 0",
        transition: "all 0.3s ease-in-out",
        "&:hover": {
          border: "1px solid rgba(102, 252, 241, 0.4)",
          boxShadow: "0 12px 40px 0 rgba(102, 252, 241, 0.1)",
        },
      }}
    >
      <Box
        sx={{
          background: "linear-gradient(90deg, rgba(102, 252, 241, 0.12) 0%, rgba(31, 40, 51, 0.12) 100%)",
          padding: "16px 20px",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            color: "#ffffff",
            fontFamily: '"Roboto", sans-serif',
          }}
        >
          {title}
        </Typography>
      </Box>

      <CardContent
        sx={{
          padding: "24px",
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: "center",
          gap: 2,
          justifyContent: "center",
        }}
      >
        {/* MUI X-Charts PieChart */}
        <Box sx={{ position: "relative", width: 200, height: 200, flexShrink: 0, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <MuiPieChart
            series={[
              {
                id: "pie-series",
                data: safeData.map((item, index) => ({
                  id: index,
                  value: item.value,
                  label: item.name,
                  color: COLORS[index % COLORS.length],
                })),
                innerRadius: 50,
                outerRadius: 80,
                paddingAngle: 3,
                cornerRadius: 6,
                highlightScope: { fade: "global", highlight: "item" },
              },
            ]}
            width={200}
            height={200}
            highlightedItem={
              hoveredIndex !== null ? { seriesId: "pie-series", dataIndex: hoveredIndex } : undefined
            }
            onHighlightChange={(highlightItem) => {
              setHoveredIndex(highlightItem?.dataIndex ?? null);
            }}
            margin={{ top: 0, bottom: 0, left: 0, right: 0 }}
          />

          {/* Interactive display inside the donut hole */}
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
              pointerEvents: "none",
              width: 80,
              zIndex: 2,
            }}
          >
            {hoveredIndex !== null && slices[hoveredIndex] ? (
              <Box>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#8b949e",
                    fontSize: "10px",
                    textTransform: "uppercase",
                    display: "block",
                    lineHeight: 1.1,
                  }}
                >
                  {slices[hoveredIndex].name}
                </Typography>
                <Typography
                  variant="subtitle2"
                  sx={{
                    color: "#66fcf1",
                    fontWeight: 700,
                    fontSize: "14px",
                    lineHeight: 1.2,
                  }}
                >
                  {slices[hoveredIndex].percentage.toFixed(1)}%
                </Typography>
              </Box>
            ) : (
              <Box>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#8b949e",
                    fontSize: "10px",
                    textTransform: "uppercase",
                    display: "block",
                    lineHeight: 1.1,
                  }}
                >
                  Total
                </Typography>
                <Typography
                  variant="subtitle2"
                  sx={{
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "14px",
                    lineHeight: 1.2,
                  }}
                >
                  {total.toLocaleString()}
                </Typography>
              </Box>
            )}
          </Box>
        </Box>

        {/* Legend Panel */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1.2,
            width: "100%",
            justifyContent: "center",
          }}
        >
          {slices.map((slice, index) => {
            const isHovered = hoveredIndex === index;
            return (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "4px 8px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  backgroundColor: isHovered ? "rgba(102, 252, 241, 0.08)" : "transparent",
                  transition: "background-color 0.2s ease",
                  borderLeft: `3px solid ${isHovered ? slice.color : "transparent"}`,
                  pl: isHovered ? 1 : 1.3,
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Box
                    sx={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      backgroundColor: slice.color,
                      boxShadow: isHovered ? `0 0 8px ${slice.color}` : "none",
                    }}
                  />
                  <Typography
                    variant="body2"
                    sx={{
                      color: isHovered ? "#ffffff" : "#c5c6c7",
                      fontSize: "13px",
                      fontWeight: isHovered ? 600 : 400,
                    }}
                  >
                    {slice.name}
                  </Typography>
                </Box>
                <Box sx={{ textAlign: "right" }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: isHovered ? "#66fcf1" : "#ffffff",
                      fontSize: "13px",
                      fontWeight: 700,
                    }}
                  >
                    {slice.value.toLocaleString()}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#8b949e",
                      fontSize: "10px",
                      display: "block",
                    }}
                  >
                    {slice.percentage.toFixed(1)}%
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </Card>
  );
}
