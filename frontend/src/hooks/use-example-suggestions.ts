import { useConfigureSuggestions } from "@copilotkit/react-core/v2";

export function useExampleSuggestions() {
  useConfigureSuggestions({
    suggestions: [
      {
        title: "Diga meu nome",
        message: "Mostre meu nome em um card. Meu nome é Gilson.",
      },
      {
        title: "Pesquisar Voos",
        message:
          "Encontre voos de Belo Horizonte (CNF) para São Paulo (CGH) amanhã. pode inventar",
      },
      {
        title: "Gráfico de Vendas",
        message:
          "Gere um gráfico de setores (pie chart) com o faturamento de vendas por região: Sudeste (45000), Sul (25000), Nordeste (20000) e Centro-Oeste (10000).",
      },
    ],
    available: "before-first-message",
  });
}
