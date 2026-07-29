import { CopilotChat, useComponent } from "@copilotkit/react-core/v2";
import MenuIcon from "@mui/icons-material/Menu";
import { Box, IconButton, Typography } from "@mui/material";
import { z } from "zod";

// import { useExampleSuggestions } from "../hooks/use-example-suggestions";
import { useExampleDynamicSuggestions } from "../hooks/use-example-dynamic-suggestions";
import { FlightCardSchema, PieChartSchema } from "../schemas";
import { FlightCard } from "./flight-card";
import { PieChart } from "./pie-chart";

interface ChatAreaProps {
  onToggleSidebar?: () => void;
  showMenuButton?: boolean;
}

export function ChatArea({ onToggleSidebar, showMenuButton }: ChatAreaProps) {
  // 🪁 Register a component that shows the name of the user
  useComponent({
    name: "showMyName",
    description: "Show the user's name in a card",
    parameters: z.object({ name: z.string() }),
    render: ({ name }) => (
      <Box
        sx={{
          borderRadius: "12px",
          background: "linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)",
          padding: 3,
          boxShadow: "0 8px 32px 0 rgba(0, 242, 254, 0.2)",
          color: "#0b0c10",
          fontWeight: 700,
          fontFamily: '"Roboto", sans-serif',
          maxWidth: 320,
          transition: "transform 0.2s ease-in-out",
          "&:hover": {
            transform: "scale(1.02)",
          },
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>
          Olá, {name}!
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          Seja bem-vindo de volta ao CopilotKit.
        </Typography>
      </Box>
    ),
  });

  // 🪁 Register a pieChart component to show structured data
  useComponent({
    name: "pieChart",
    description: "Controlled Generative UI that displays data as a pie chart.",
    parameters: PieChartSchema,
    render: PieChart,
  });

  // 🪁 Register a flightCard component to show flight data
  useComponent({
    name: "flightCard",
    description:
      "Controlled Generative UI that displays a single flight summary card.",
    parameters: FlightCardSchema,
    render: FlightCard,
  });

  // 🪁 Add suggestions to our CopilotChat, will display through buttons
  useExampleDynamicSuggestions();

  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        position: "relative",
        background: "transparent",
      }}
    >
      {/* Chat Header */}
      <Box
        component="header"
        sx={{
          height: 72,
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          backdropFilter: "blur(8px)",
          background: "rgba(11, 12, 16, 0.5)",
          zIndex: 10,
          gap: 1,
        }}
      >
        {showMenuButton && (
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={onToggleSidebar}
            sx={{ mr: 1, color: "#66fcf1" }}
          >
            <MenuIcon />
          </IconButton>
        )}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            color: "#ffffff",
            fontSize: "18px",
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          Copilot Chat Session{" "}
          <Box component="span" sx={{ color: "#66fcf1", fontWeight: "bold" }}>
            #lesson2
          </Box>
        </Typography>
      </Box>

      {/* Chat Container */}
      <Box sx={{ flexGrow: 1, height: "calc(100% - 72px)", width: "100%" }}>
        <CopilotChat
          agentId="lesson2_agent"
          labels={{
            chatInputPlaceholder: "Ask anything to the agent...",
            welcomeMessageText:
              "Hello! I am lesson2_agent. Ask me to perform data analysis or charts.",
          }}
        />
      </Box>
    </Box>
  );
}
