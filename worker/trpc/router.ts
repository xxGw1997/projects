import { t } from "@worker/trpc/trpc-instance";
import { exampleTableDataRouter } from "./routes/example-table-data";
import { generateRouter } from "./routes/generate-past-image";

export const appRouter = t.router({
  exampleTableData: exampleTableDataRouter,
  generateRouter,
});

export type AppRouter = typeof appRouter;
