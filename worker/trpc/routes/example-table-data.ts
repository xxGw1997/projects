import { z } from "zod";
import { t } from "@worker/trpc/trpc-instance";

export const exampleTableDataRouter = t.router({
  getTableData: t.procedure
    .input(z.object({ tableId: z.string() }))
    .query(async ({ input }) => {
      console.log("🚀===> Fetching table data for table Id:", input.tableId);

      await new Promise((r) => setTimeout(r, 1500));

      return { mockData: [{ header: "123", id: 1 }] };
    }),
});
