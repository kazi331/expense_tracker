import { State, TransactionType } from "@/lib/types";

export const recentTransactions: TransactionType[] = [
  {
    id: 1,
    name: "James Robert",
    email: "jamesrobert@gmail.com",
    avatar: "/images/avatar.png",
  },
  {
    id: 2,
    name: "James Robert",
    email: "jamesrobert@gmail.com",
    avatar: "/images/avatar.png",
  },
  {
    id: 3,
    name: "James Robert",
    email: "jamesrobert@gmail.com",
    avatar: "/images/avatar.png",
  },
];

export const invoiceStats: State[] = [
  {
    title: "Balance",
    date: "November 2022",
    balance: 18345,
    bg: "#C5CBFF",
    parcentage: 76,
  },
  {
    title: "Income",
    date: "December 2025",
    balance: 15634,
    bg: "#E1E7E9",
    parcentage: 56,
  },
  {
    title: "Expenses",
    date: "August 2023",
    balance: 12654,
    bg: "#F4D1DD",
    parcentage: 86,
  },
];
