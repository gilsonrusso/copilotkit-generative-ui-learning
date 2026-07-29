import React from "react";
import { Card } from "@mui/material";

export function CatalogCard({ props, children }: { props: { child?: string; variant?: any; elevation?: number }; children: (id: string) => React.ReactNode }) {
  return (
    <Card
      variant={props.variant ?? "elevation"}
      elevation={props.elevation ?? 2}
      sx={{
        background: "rgba(31, 40, 51, 0.45)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        borderRadius: "12px",
        padding: 2,
        boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      }}
    >
      {typeof props.child === "string" && children(props.child)}
    </Card>
  );
}
