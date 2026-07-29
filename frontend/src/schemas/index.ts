import { z } from "zod";

const FlightCardSchema = z.object({
  title: z.string().describe("Flight card title"),
  airline: z.string().describe("Airline name"),
  origin: z.string().describe("Departure airport/city"),
  destination: z.string().describe("Arrival airport/city"),
  departure_time: z.string().describe("Departure time"),
  price: z.string().describe("Price display"),
});

const PieChartSchema = z.object({
  title: z.string().describe("Pie chart title"),
  data: z
    .array(
      z.object({
        name: z.string().describe("Data series name (e.g. region name)"),
        value: z.number().describe("Data value"),
      }),
    )
    .describe("Pie chart data items"),
});

export { FlightCardSchema, PieChartSchema };

export * from "./catalog";
