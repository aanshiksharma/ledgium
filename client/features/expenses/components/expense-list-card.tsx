import { toast } from "sonner"
import { Edit } from "lucide-react"

import { convertToRelativeDate, extractInitials, money } from "@/lib/utils"

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/components/ui/avatar"
import { TableCell, TableRow } from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

import { DynamicIcon } from "@/components/common/dynamic-icon"

import {
  DeleteExpenseButton,
  useExpenseForm,
  type ExpenseDebt,
} from "@/features/expenses"

import {
  type Expense,
  ExpenseFormButton,
  useExpenses,
} from "@/features/expenses"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"

type Props = {
  expense: Expense
  hideDelete?: boolean
}

export function ExpenseListCard({ expense, hideDelete = false }: Props) {
  const { isDeleting, deletingId, deleteExpense } = useExpenses()

  const handleDelete = (expenseId: string): void => {
    toast.promise<void>(() => deleteExpense(expenseId), {
      loading: "Deleting Expense",
      success: "Expense has been deleted.",
      error: "Error",
    })
  }

  const hasSettlements = expense
    ? expense.debts.some(
        (debt: ExpenseDebt) => (debt._count?.settlementAllocations ?? 0) > 0
      )
    : false

  return (
    <Item variant="muted" className="flex-nowrap">
      <ItemMedia variant="icon">
        <DynamicIcon
          icon={expense.category?.icon ?? ""}
          style={{ color: expense.category?.color ?? "" }}
          className="size-full"
        />
      </ItemMedia>

      <ItemContent className="flex-row items-start justify-between">
        <div className="flex flex-col gap-1">
          <ItemTitle className="text-base">
            <span className="max-w-25 truncate min-[380px]:max-w-40">
              {expense.description}
            </span>
          </ItemTitle>
          <ItemDescription>
            {convertToRelativeDate(new Date(expense.createdAt))}
          </ItemDescription>
        </div>

        <div className="flex flex-col items-end gap-3">
          <span className="font-mono text-lg">
            {money(expense.totalAmount, expense.currency, true)}
          </span>

          <div className="flex items-center gap-2">
            <AvatarGroup>
              {expense.participants
                .filter((_, index) => index < 2)
                .map((member) => (
                  <Avatar key={member.id} size="sm">
                    <AvatarImage
                      src={
                        member.user.imageUrl ? member.user.imageUrl : undefined
                      }
                    />
                    <AvatarFallback>
                      {extractInitials(member.user.name)}
                    </AvatarFallback>
                  </Avatar>
                ))}
              {expense.participants.length > 2 ? (
                <Avatar size="sm">
                  <AvatarFallback>
                    +{expense.participants.length - 2}
                  </AvatarFallback>
                </Avatar>
              ) : null}
            </AvatarGroup>

            <AvatarGroup>
              {expense.payers.map((payer) => (
                <Avatar key={payer.id} size="sm">
                  <AvatarImage
                    src={payer.user.imageUrl ? payer.user.imageUrl : undefined}
                  />
                  <AvatarFallback>
                    {extractInitials(payer.user.name)}
                  </AvatarFallback>
                </Avatar>
              ))}
            </AvatarGroup>
          </div>
        </div>
      </ItemContent>
    </Item>
  )
}

export function ExpenseListCardSkeleton() {
  return (
    <TableRow>
      <TableCell className="w-full">
        <Skeleton className="h-4 w-40" />
      </TableCell>

      <TableCell className="text-right">
        <Skeleton className="h-4 w-20" />
      </TableCell>

      <TableCell className="w-full">
        <Skeleton className="h-4 w-30" />
      </TableCell>

      <TableCell>
        <div className="grid grid-cols-[5rem_1fr_1fr] gap-2">
          <AvatarGroup>
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-6 w-6 rounded-full" />
          </AvatarGroup>

          <div className="flex items-center gap-2">
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-4 w-10 rounded-xl" />
          </div>
        </div>
      </TableCell>

      <TableCell className="w-full">
        <Button variant="ghost" size="icon" disabled>
          <Skeleton className="h-6 w-6" />
        </Button>
        <Button variant="ghost" size="icon" disabled className="ml-1">
          <Skeleton className="h-6 w-6" />
        </Button>
      </TableCell>
    </TableRow>
  )
}
