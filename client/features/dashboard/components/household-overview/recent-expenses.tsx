import Link from "next/link"

import { Book } from "lucide-react"

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Table, TableBody } from "@/components/ui/table"

import {
  useExpenses,
  ExpenseListRow,
  ExpenseListRowSkeleton,
} from "@/features/expenses"

import { useIsMobile } from "@/hooks/use-mobile"
import { ExpenseListCard } from "@/features/expenses/components/expense-list-card"

export function RecentExpenses() {
  const { isLoading: expensesLoading, expenses } = useExpenses()
  const isMobile = useIsMobile()

  return (
    <section className="flex flex-col gap-4 lg:gap-6">
      <header className="flex items-center justify-between px-1 pt-4">
        <h2 className="text-xl">Recent Expenses</h2>

        <Link href="/expenses" className="text-xs hover:underline">
          See All
        </Link>
      </header>

      <section
        className={`grid overflow-hidden rounded-xl ${isMobile ? "" : "bg-muted/25"}`}
      >
        {expensesLoading ? (
          <Table>
            <TableBody>
              {Array.from(new Array(10)).map((_, index) => (
                <ExpenseListRowSkeleton key={index} />
              ))}
            </TableBody>
          </Table>
        ) : expenses.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia>
                <Book />
              </EmptyMedia>
              <EmptyTitle>No expenses yet</EmptyTitle>
              <EmptyDescription>
                Your household does not have any expenses yet. Add an expense
                and start managing your expenses.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <>
            <Table className={isMobile ? "hidden" : ""}>
              <TableBody>
                {expenses
                  .filter((_, index) => index < 10)
                  .map((expense) => (
                    <ExpenseListRow
                      key={expense.id}
                      expense={expense}
                      hideDelete
                    />
                  ))}
              </TableBody>
            </Table>

            <div className={`grid gap-3 ${isMobile ? "" : "hidden"}`}>
              {expenses
                .filter((_, index) => index < 10)
                .map((expense) => (
                  <ExpenseListCard
                    key={expense.id}
                    expense={expense}
                    hideDelete
                  />
                ))}
            </div>
          </>
        )}
      </section>
    </section>
  )
}
