import { Box } from "@mui/material";
import { BarChart as MuiBarChart } from "@mui/x-charts/BarChart";

export function CatalogBarChart({ props }: { props: { data: any; color?: string } }) {
  const data = props.data ?? [];
  return (
    <Box sx={{ width: "100%", height: 200 }}>
      <MuiBarChart
        xAxis={[{ scaleType: "band", data: data.map((d: any) => d.label) }]}
        series={[{ data: data.map((d: any) => d.value), color: props.color ?? "#66fcf1" }]}
        width={320}
        height={200}
        sx={{
          "& .MuiChartsLegend-root": {
            display: "none !important",
          },
        }}
        margin={{ top: 10, bottom: 30, left: 40, right: 10 }}
      />
    </Box>
  );
}
