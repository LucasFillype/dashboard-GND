import * as React from "react"

import { PopoverDetails } from "./popover"
import { Wallet, Calendar1, CircleDollarSign, CarIcon, Car } from "lucide-react"
import { Progress } from "@/components/ui/progress"

import { cn } from "@/lib/utils"

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("leading-none font-semibold", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center px-6 [.border-t]:pt-6", className)}
      {...props}
    />
  )
}

export function CarsCard() {
  return (
    <Card className="bg-zinc-900  border-zinc-900 shadow-md rounded-2xl transition-transform duration-300 ease-in-out hover:border-emerald-400 border-zinc-700">
      <CardHeader className="bg-zinc-900">
        <div className="flex flex-row items-center between justify-between">
          <CardTitle>
            Sandero
          </CardTitle>
          <PopoverDetails />
        </div>
        <CardDescription>
          2014
        </CardDescription>
        <CardDescription >
          KM: 120.000
        </CardDescription>
        <CardContent className="text-base sm:text-lg font-bold text-emerald-400">
          R$18.700
        </CardContent>
      </CardHeader>
    </Card>
  )
}

export function TotalCard() {
  return (
    <Card className="bg-zinc-900  border-zinc-900 shadow-md rounded-2xl transition-transform duration-300 ease-in-out hover:border-emerald-400 border-zinc-700">
      <CardHeader>
        <CardTitle>Total</CardTitle>
        <CardDescription>Valor total investido em carros.</CardDescription>
        <CardAction><Wallet className="ml-auto w-7 h-7 text-zinc-300" /></CardAction>
      </CardHeader>
      <CardContent className="text-emerald-400 font-bold">
        <p>R$18.800</p>
      </CardContent>
      <CardFooter>
        <p></p>
      </CardFooter>
    </Card>
  )
}

export function StockCard() {
  return (
    <Card className="bg-zinc-900  border-zinc-900 shadow-md rounded-2xl transition-transform duration-300 ease-in-out hover:border-emerald-400 border-zinc-700">
      <CardHeader className="bg-zinc-900">
        <div className="flex items-center justify-center">
          <CardTitle>
            Carros
          </CardTitle>
          <CarIcon className="ml-auto w-7 h-7 text-zinc-300"></CarIcon>
        </div>
        <CardDescription >
          Quantidade de carros em estoque disponíveis para venda.
        </CardDescription>
        <CardContent className="text-base sm:text-lg font-bold text-emerald-400">
          2
        </CardContent>
      </CardHeader>
    </Card>
  )
}

export function ProfitCard() {
  return (
    <Card className="bg-zinc-900  border-zinc-900 shadow-md rounded-2xl transition-transform duration-300 ease-in-out hover:border-emerald-400 border-zinc-700">
      <CardHeader className="bg-zinc-900">
        <div className="flex items-center justify-center">
          <CardTitle>
            Lucro Mensal
          </CardTitle>
          <CircleDollarSign className="ml-auto w-7 h-7 text-zinc-300"></CircleDollarSign>
        </div>
        <CardDescription >
          Seu lucro até agora no mês
        </CardDescription>
        <CardContent className="text-base sm:text-lg font-bold text-emerald-400">
          R$620
        </CardContent>
      </CardHeader>
      <CardFooter>
        <Progress />
      </CardFooter>
    </Card>
  )
}

export function ProfitDayCard() {
  return (
    <Card className="bg-zinc-900  border-zinc-900 shadow-md rounded-2xl transition-transform duration-300 ease-in-out hover:border-emerald-400 border-zinc-700">
      <CardHeader className="bg-zinc-900">
        <div className="flex items-center justify-center">
          <CardTitle>
            Lcuro do dia
          </CardTitle>
          <Calendar1 className="ml-auto w-7 h-7 text-zinc-300"></Calendar1>
        </div>
        <CardDescription >
          Seu lucro no dia: 07/10
        </CardDescription>
        <CardContent className="text-base sm:text-lg font-bold text-emerald-400">
          R$360
        </CardContent>
      </CardHeader>
    </Card>
  )
}


export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
