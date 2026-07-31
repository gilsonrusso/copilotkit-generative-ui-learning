import { Card, Box, Typography } from "@mui/material";
import { resolveText } from "./utils";

export function CatalogDashboardCard({
  props,
  children,
}: {
  props: { title: string; subtitle?: string; child?: string };
  children: any;
}) {
  return (
    <Card
      sx={{
        background: "rgba(31, 40, 51, 0.45)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(102, 252, 241, 0.2)",
        borderRadius: "16px",
        padding: 3,
        // boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        width: "100%",
        transition: "all 0.3s ease-in-out",
        "&:hover": {
          border: "5px solid rgba(13, 129, 192, 0.4)",
          // boxShadow: "0 12px 40px 0 rgba(102, 252, 241, 0.1)",
        },
      }}
    >
      <Box>
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 700, color: "#ffffff" }}
        >
          {resolveText(props.title)}
        </Typography>
        {props.subtitle && (
          <Typography
            variant="caption"
            sx={{ color: "#8b949e", mt: 0.5, display: "block" }}
          >
            {resolveText(props.subtitle)} testddddddddddddd
          </Typography>
        )}
      </Box>
      <Box sx={{ width: "100%" }}>
        {typeof props.child === "string" && children(props.child)}
      </Box>
    </Card>
  );
}
