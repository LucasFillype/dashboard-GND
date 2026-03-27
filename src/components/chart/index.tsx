"use client"

import { DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { ChartContainer } from "../ui/chart";
import { type ChartConfig } from "@/components/ui/chart"
import { Bar, CartesianGrid, XAxis, BarChart } from "recharts";
import { DatePickerDemo } from "../dateselector"
import { ChartTooltip } from "../ui/chart";
import { ChartTooltipContent } from "../ui/chart";
import { ChartLegend} from "../ui/chart";
import { ChartLegendContent } from "../ui/chart";

export function ChartOverview() {

    const chartData = [
        { month: "Janeiro", carros: 6, lucro: 12 },
        { month: "Fevereiro", carros: 4, lucro: 8 },
        { month: "Março", carros: 5, lucro: 10 },
        { month: "Abril", carros: 10, lucro: 11 },
        { month: "Maio", carros: 7,lucro: 13 },
        { month: "Junho", carros: 11, lucro: 16 },
        { month: "Julho", carros: 12, lucro: 20 },
    ]

    const chartConfig = {
        carros: {
            label: "vendas",
            color: "#FFA500",
        },
        lucro: {
            label: "lucro",
            color: "#1a66cc",
        },
    } satisfies ChartConfig

    return (
        <Card className="w-full md:w-1/2 md:max-w-[600px] border-0 bg-zinc-900 text-white">
            <CardHeader className="">
                <div className="flex justify-between gap-3 items-center">
                    <CardTitle>
                        Desempenho Mensal
                    </CardTitle>
                    <DatePickerDemo />
                    <DollarSign className=" ml-auto w-4 h-4"></DollarSign>
                </div>
            </CardHeader>

            <CardContent>
                <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                    <BarChart data={chartData}>
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                            tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Bar dataKey="lucro" fill="var(--color-lucro)" radius={4} />
                        <Bar dataKey="carros" fill="var(--color-carros)" radius={4} />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card >

    );
}