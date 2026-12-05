import { useExpenses } from "@/features/expenses"

import { ExpenseListRow, ExpenseListRowSkeleton } from "@/features/expenses"
import { Table, TableBody } from "@/components/ui/table"

import { useIsMobile } from "@/hooks/use-mobile"
import { ExpenseListCard } from "./expense-list-card"

export function ExpenseList() {
  const { expenses, isLoading: expensesLoading, isSubmitting } = useExpenses()
  const isMobile = useIsMobile()

  if (expensesLoading) {
    return (
      <Table>
        <TableBody>
          {Array.from(new Array(15)).map((_, index) => (
            <ExpenseListRowSkeleton key={index} />
          ))}
        </TableBody>
      </Table>
    )
  }

  if (!expenses.length) {
    return (
      <div className="rounded-2xl border p-6">
        <p className="text-sm text-muted-foreground">
          No shared expenses recorded yet.
        </p>
      </div>
    )
  }

  if (isMobile)
    return (
      <div className="grid gap-2">
        {expenses.map((expense) => (
          <ExpenseListCard key={expense.id} expense={expense} />
        ))}
      </div>
    )
  else
    return (
      <div className="grid overflow-hidden rounded-xl bg-muted/25">
        <Table>
          <TableBody>
            {expenses.map((expense) => (
              <ExpenseListRow key={expense.id} expense={expense} />
            ))}
          </TableBody>
        </Table>
      </div>
    )
}
