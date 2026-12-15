"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Transaction = {
  id: string;
  customerName?: string;
  vendorName?: string;
  status?: string;
};

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    fetch("/api/admin/transactions")
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) setTransactions(data);
      });
  }, []);

  return (
    <AdminShell active="transactions">
      <header className="admin-heading">
        <div>
          <Badge variant="outline" className="dashboard-eyebrow">
            Platform control
          </Badge>
          <h1>Transactions</h1>
          <p>Monitor payment records across PizzaHub.</p>
        </div>
      </header>
      <Card className="admin-table-card">
        <CardHeader className="admin-card-header">
          <div>
            <CardTitle>Payment activity</CardTitle>
            <p>Platform transactions and order payments.</p>
          </div>
        </CardHeader>
        <CardContent className="admin-empty admin-transactions-empty">
          {transactions.length
            ? transactions.map((transaction) => (
                <div className="admin-transaction-row" key={transaction.id}>
                  <strong>{transaction.customerName || "Customer"}</strong>
                  <span>{transaction.vendorName || "PizzaHub"}</span>
                  <Badge variant="secondary">
                    {transaction.status || "Completed"}
                  </Badge>
                </div>
              ))
            : "No transaction records yet."}
        </CardContent>
      </Card>
    </AdminShell>
  );
}
