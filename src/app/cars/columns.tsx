"use client";

import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { ArrowUpDown } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { statusSuccess, Badge, badgeVariants, } from "@/components/ui/badge";

export type Games = {

  Data: string;
  Valor: number;
  status:| "Vendido" | "Estoque";
  Carro: string;
  Lucro: number;
};

export const columns: ColumnDef<Games>[] = [



  {
    id: "status",
    header: ({ table }) => (
      <h1>Status</h1>
    ),
    cell: ({ row }) => (
      <div>
        <Badge variant="outline" className="bg-emerald-400">{row.getValue("status")}</Badge>
      </div>
    ),
  },

  {
    id: "Carro",
    accessorKey: "Carro",
  },


  {
    id: "Valor",
    accessorKey: "Valor",
    header: () => <div>Valor</div>,
    cell: ({ row }) => {
      const Stake = parseFloat(row.getValue("Valor"));
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(Stake);

      return <div className="font-medium">{formatted}</div>;
    },
  },

  {
    id: "Lucro",
    accessorKey: "Lucro",
    header: () => <div>Lucro</div>,
    cell: ({ row }) => {
      const Stake = parseFloat(row.getValue("Lucro"));
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(Stake);

      return <div className="font-medium">{formatted}</div>;
    },
  },

  {
    id: "Data",
    accessorKey: "Data",
  },

];
