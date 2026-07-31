import { Box } from "@mui/material";
import { PieChart as MuiPieChart } from "@mui/x-charts/PieChart";
import { COLORS } from "./utils";

export function CatalogPieChart({
  props,
}: {
  props: { data: any; innerRadius?: number };
}) {
  const data = props.data ?? [];
  return (
    <Box
      sx={{
        width: "100%",
        height: 200,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <MuiPieChart
        series={[
          {
            data: data.map((entry: any, i: number) => ({
              id: i,
              value: entry.value,
              label: entry.label,
              color: entry.color ?? COLORS[i % COLORS.length],
            })),
            innerRadius: props.innerRadius ?? 40,
            outerRadius: 80,
            paddingAngle: 2,
            cornerRadius: 4,
          },
        ]}
        width={320}
        height={200}
        sx={{
          "& .MuiChartsLegend-series text": {
            fill: "#c5c6c7 !important",
            fontSize: "12px !important",
          },
        }}
        margin={{ top: 10, bottom: 10, left: 10, right: 120 }}
      />
    </Box>
  );
}
