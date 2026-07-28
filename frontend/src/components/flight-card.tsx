import AccessTimeIcon from "@mui/icons-material/AccessTime";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import LocalActivityIcon from "@mui/icons-material/LocalActivity";
import { Box, Card, CardContent, Divider, Typography } from "@mui/material";
import { z } from "zod";
import type { FlightCardSchema } from "../schemas";

export type FlightCardPropsType = z.infer<typeof FlightCardSchema>;

export function FlightCard({
  title,
  airline,
  origin,
  destination,
  departure_time,
  price,
}: FlightCardPropsType) {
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
        maxWidth: 420,
        margin: "12px 0",
        transition: "all 0.3s ease-in-out",
        "&:hover": {
          transform: "translateY(-4px)",
          border: "1px solid rgba(102, 252, 241, 0.5)",
          boxShadow: "0 12px 40px 0 rgba(102, 252, 241, 0.15)",
        },
      }}
    >
      <Box
        sx={{
          background: "linear-gradient(90deg, rgba(102, 252, 241, 0.15) 0%, rgba(31, 40, 51, 0.15) 100%)",
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          borderBottom: "1px solid rgba(102, 252, 241, 0.1)",
        }}
      >
        <LocalActivityIcon sx={{ color: "#66fcf1" }} />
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

      <CardContent sx={{ padding: "20px" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
          <Box sx={{ textAlign: "left" }}>
            <Typography variant="h5" sx={{ fontWeight: 800, color: "#66fcf1" }}>
              {origin}
            </Typography>
            <Typography variant="caption" sx={{ color: "#8b949e" }}>
              Origem
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              flexGrow: 1,
              position: "relative",
              px: 2,
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: "#c5c6c7",
                mb: 0.5,
                fontWeight: 500,
                fontSize: "11px",
              }}
            >
              {airline}
            </Typography>
            <Box
              sx={{
                width: "100%",
                height: "1px",
                borderBottom: "1px dashed rgba(102, 252, 241, 0.4)",
                position: "relative",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <FlightTakeoffIcon
                sx={{
                  color: "#66fcf1",
                  fontSize: "18px",
                  backgroundColor: "rgba(15, 22, 36, 1)",
                  px: 0.5,
                  transform: "translateY(-50%)",
                  position: "absolute",
                  top: "50%",
                }}
              />
            </Box>
          </Box>

          <Box sx={{ textAlign: "right" }}>
            <Typography variant="h5" sx={{ fontWeight: 800, color: "#66fcf1" }}>
              {destination}
            </Typography>
            <Typography variant="caption" sx={{ color: "#8b949e" }}>
              Destino
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.08)", my: 2 }} />

        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <AccessTimeIcon sx={{ color: "#8b949e", fontSize: "16px" }} />
            <Typography variant="body2" sx={{ color: "#c5c6c7", fontWeight: 500 }}>
              {departure_time}
            </Typography>
          </Box>
          <Box
            sx={{
              backgroundColor: "rgba(102, 252, 241, 0.1)",
              border: "1px solid rgba(102, 252, 241, 0.3)",
              padding: "4px 12px",
              borderRadius: "8px",
            }}
          >
            <Typography variant="subtitle2" sx={{ color: "#66fcf1", fontWeight: 700 }}>
              {price}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
