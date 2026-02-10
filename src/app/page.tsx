import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
} from "@/components/ui/chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card, CardContent,CardDescription, CardHeader,CardTitle,CardAction,CardFooter, TotalCard, StockCard,
  ProfitCard, ProfitDayCard} from "@/components/ui/card";
import {
  DollarSign,Calendar1,CircleDollarSign,Target,BarChart, BarChart2, Wallet,} from "lucide-react";
import { ChartOverview } from "@/components/chart";
import { DatePickerDemo } from "@/components/dateselector";
import { Progress } from "@/components/ui/progress";
import RadialChart from "@/components/ui/percent";
import BarChart1 from "@/components/ui/horizontalbarchart";
import HorizontalBarChart from "@/components/ui/horizontalbarchart";
import { CardBanco } from "@/components/ui/combobox";

export default function Home() {
  return (
    <main className="sm:ml-14 p-4 bg-gradient-to-br from-zinc-950 via-neutral-900 to-zinc-950 text-zinc-200 min-h-screen">
      <p className="text-bold text-white mb-6"> Seja bem vindo, Lucas!</p>
      <section className="grid grid-cols-2 lg:grid-cols-5 gap-4 ">
        <TotalCard/>        
        <StockCard/>
        <ProfitCard/>
        <ProfitDayCard/>
         <CardBanco/>
      </section>

      <section className="mt-4 flex flex-col md:flex-row md:flex-wrap gap-4 justify-center items-stretch mt-25">
        <ChartOverview />
        <Card className="bg-zinc-900  border-zinc-900 shadow-md rounded-2xl transition-transform duration-300 ease-in-out hover:border-emerald-400 flex flex-col items-center justify-center text-center p-4">
          <CardTitle className="text-lg sm:text-xl text-emerald-400">
            Porcentagem da Meta do Mês
          </CardTitle>
          <RadialChart />
        </Card>
        <HorizontalBarChart />
      </section>
    </main>
  );
}