import React from "react";
import { Box } from "@mui/material";

export function CatalogColumn({ props, children }: { props: { gap?: number; align?: string; children: any }; children: any }) {
  const items = Array.isArray(props.children) ? props.children : [];
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: props.gap ?? 1.5,
        alignItems: props.align ?? "stretch",
        width: "100%",
      }}
    >
      {items.map((item: any, i: number) => {
        if (typeof item === "string")
          return <React.Fragment key={`${item}-${i}`}>{children(item)}</React.Fragment>;
        if (item && typeof item === "object" && "id" in item)
          return (
            <React.Fragment key={`${item.id}-${i}`}>
              {children(item.id, item.basePath)}
            </React.Fragment>
          );
        return null;
      })}
    </Box>
  );
}
