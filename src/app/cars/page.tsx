
import { Button } from "@/components/ui/button";
import { columns, Games } from "./columns"
import { GamesTable } from "./data-table"
import { MostrarLucro } from "@/components/ui/mostrarLucro"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { DollarSign, Calendar1, Plus, CircleUserRoundIcon } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
} from "@/components/ui/context-menu";

import { Popover, PopoverDetails } from "@/components/ui/popover";

import { ContextMenuAvatar } from "@/components/ui/context-menu";
import { CarsCard } from "@/components/ui/card";
import { useState } from "react";



async function getData(): Promise<Games[]> {
  return [
    {
      CPF: "12345678900",
      Valor: 10000,
      Horário: "15:00",
      status: "success",
    },

    {
      CPF: "12345678900",
      Valor: 25000,
      Horário: "10:00",
      status: "success",
    },

     {
      CPF: "12345678900",
      Valor: 25000,
      Horário: "10:00",
      status: "success",
    },
 {
      CPF: "12345678900",
      Valor: 25000,
      Horário: "10:00",
      status: "success",
    },
 {
      CPF: "12345678900",
      Valor: 25000,
      Horário: "10:00",
      status: "success",
    },


  ]
}
export default async function GamesPage() {
  const data = await getData()

  return (
    <main className="sm:ml-14 p-4 bg-gradient-to-br from-zinc-950 via-neutral-900  text-zinc-200 min-h-screen">
      <section className="grid grid-cols-4 gap-6 ">
        <CarsCard />
        <CarsCard />
        <CarsCard />

        <Card className="bg-zinc-900  border-zinc-900 shadow-md rounded-2xl transition-transform duration-300 ease-in-out hover:border-emerald-400 border-zinc-700">
          <CardHeader className="bg-zinc-900">
            <div className="flex items-center justify-between">
              <CardTitle>
                Kwid
              </CardTitle>
              <PopoverDetails />
            </div>
            <CardDescription>
              2022
            </CardDescription>
            <CardDescription >
              KM: 98.000
            </CardDescription>
            <CardContent className="text-base sm:text-lg font-bold text-emerald-400">
              R$31.000
            </CardContent>
          </CardHeader>
        </Card>
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-2  mt-4 justify-items-center">
            <GamesTable columns={columns} data={data}/> <ContextMenuAvatar />
            
      </section>
    </main>
  )
}