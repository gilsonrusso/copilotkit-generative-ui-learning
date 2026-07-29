import React from "react";
import { Box, Tabs, Tab } from "@mui/material";

export function CatalogTabs({ props, children }: { props: { tabs: any; variant?: any; color?: any }; children: any }) {
  const [active, setActive] = React.useState(0);
  const tabs = props.tabs ?? [];
  return (
    <Box sx={{ width: "100%" }}>
      <Tabs
        value={active}
        onChange={(_, val) => setActive(val)}
        variant={props.variant ?? "standard"}
        textColor="primary"
        indicatorColor="primary"
        sx={{ borderBottom: "1px solid rgba(255, 255, 255, 0.08)" }}
      >
        {tabs.map((tab: any, i: number) => (
          <Tab
            key={i}
            label={tab.label}
            sx={{
              textTransform: "none",
              fontWeight: active === i ? 700 : 400,
              color: active === i ? "#66fcf1" : "#8b949e",
            }}
          />
        ))}
      </Tabs>
      <Box sx={{ py: 2 }}>
        {tabs[active] && children(tabs[active].child)}
      </Box>
    </Box>
  );
}
