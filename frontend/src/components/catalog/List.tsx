import React from "react";
import { Box } from "@mui/material";

export function CatalogList({ props, children }: { props: { children: any; direction?: any; gap?: number }; children: any }) {
  const items = Array.isArray(props.children) ? props.children : [];
  const isHorizontal = props.direction === "horizontal";
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: isHorizontal ? "row" : "column",
        gap: props.gap ?? 1,
        overflowX: isHorizontal ? "auto" : undefined,
        flexWrap: isHorizontal ? "nowrap" : undefined,
        width: "100%",
      }}
    >
      {items.map((item: any, i: number) => {
        if (typeof item === "string")
          return <React.Fragment key={`${item}-${i}`}>{children(item)}</React.Fragment>;
        if (item && typeof item === "object" && "id" in item)
          return (
            <Box key={`${item.id}-${i}`} sx={isHorizontal ? { flex: "0 0 auto", minWidth: 280 } : undefined}>
              {children(item.id, item.basePath)}
            </Box>
          );
        return null;
      })}
    </Box>
  );
}
