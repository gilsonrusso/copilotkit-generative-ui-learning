import { useConfigureSuggestions } from "@copilotkit/react-core/v2";

/**
 * Registra sugestões de exemplo para o CopilotKit que demonstram
 * cada tipo de componente disponível no catalog A2UI.
 *
 * Cada sugestão é uma instrução em linguagem natural que aciona
 * um ou mais componentes do catalog (DashboardCard, PieChart,
 * BarChart, DataTable, Metric, Badge, etc.).
 */
export function useExampleDynamicSuggestions() {
  useConfigureSuggestions({
    available: "before-first-message",
    suggestions: [
      // ── DashboardCard + Metric ─────────────────────────────────────────
      {
        title: "📊 Dashboard de KPIs",
        message:
          "Crie um dashboard com 3 cartões de métricas: Receita Total (R$ 128.400, tendência positiva de 12%), Clientes Ativos (3.842, tendência positiva de 5%) e Ticket Médio (R$ 334, tendência negativa de 2%).",
      },

      // ── PieChart ──────────────────────────────────────────────────────
      {
        title: "🥧 Gráfico de Setores",
        message:
          "Gere um gráfico de pizza com o faturamento por região: Sudeste (45000), Sul (25000), Nordeste (20000) e Centro-Oeste (10000). Use cores distintas para cada fatia.",
      },

      // ── BarChart ──────────────────────────────────────────────────────
      {
        title: "📈 Gráfico de Barras",
        message:
          "Mostre um gráfico de barras com as vendas mensais de janeiro a junho: Jan (32000), Fev (28000), Mar (41000), Abr (38000), Mai (47000), Jun (53000).",
      },

      // ── DataTable ─────────────────────────────────────────────────────
      {
        title: "📋 Tabela de Dados",
        message:
          "Exiba uma tabela com os 5 produtos mais vendidos: colunas Produto, Categoria, Qtd. Vendida e Receita. Pode inventar os dados.",
      },

      // ── Badge + List ──────────────────────────────────────────────────
      {
        title: "🏷️ Lista com Badges",
        message:
          "Crie uma lista de tarefas de um sprint com badges de status (Em andamento, Concluído, Bloqueado) para cada item. Use pelo menos 4 tarefas realistas de um projeto de software.",
      },

      // ── Tabs ──────────────────────────────────────────────────────────
      {
        title: "🗂️ Painel com Abas",
        message:
          "Crie um painel com abas: 'Visão Geral' mostrando métricas gerais, 'Vendas' com um gráfico de barras e 'Equipe' com uma tabela de colaboradores.",
      },
    ],
  });
}
