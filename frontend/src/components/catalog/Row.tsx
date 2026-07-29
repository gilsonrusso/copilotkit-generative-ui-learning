import { Box } from "@mui/material";

export function CatalogRow({ props, children }: { props: { gap?: number; align?: string; justify?: string; children: any }; children: any }) {
  const justifyMap: Record<string, string> = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    spaceBetween: "space-between",
  };
  const items = Array.isArray(props.children) ? props.children : [];
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        gap: props.gap ?? 2,
        alignItems: props.align ?? "stretch",
        justifyContent: justifyMap[props.justify ?? "start"] ?? "flex-start",
        flexWrap: "wrap",
        width: "100%",
      }}
    >
      {items.map((item: any, i: number) => {
        if (typeof item === "string")
          return (
            <Box key={`${item}-${i}`} sx={{ flex: "1 1 0", minWidth: 0 }}>
              {children(item)}
            </Box>
          );
        if (item && typeof item === "object" && "id" in item)
          return (
            <Box key={`${item.id}-${i}`} sx={{ flex: "1 1 0", minWidth: 0 }}>
              {children(item.id, item.basePath)}
            </Box>
          );
        return null;
      })}
    </Box>
  );
}
