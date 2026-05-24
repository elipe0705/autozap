'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, MessageSquare, Users, ShoppingCart } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  dailyRevenueData,
  hourlyPedidosData,
  topSellingItems,
  PedidoStatusData,
} from '@/lib/mock-data';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const monthlyData = [
  { month: 'Jan', revenue: 42500, pedidos: 850, customers: 420 },
  { month: 'Fev', revenue: 38200, pedidos: 760, customers: 380 },
  { month: 'Mar', revenue: 48900, pedidos: 980, customers: 490 },
  { month: 'Abr', revenue: 52300, pedidos: 1050, customers: 525 },
  { month: 'Mai', revenue: 58700, pedidos: 1170, customers: 585 },
];

const categoryPerformance = [
  { category: 'Pizza', pedidos: 420, revenue: 6300 },
  { category: 'Hambúrgueres', pedidos: 380, revenue: 4940 },
  { category: 'Massas', pedidos: 290, revenue: 4785 },
  { category: 'Japonês', pedidos: 210, revenue: 5250 },
  { category: 'Saladas', pedidos: 180, revenue: 1618 },
];

const responseTimeData = [
  { day: 'Seg', avgTime: 45 },
  { day: 'Ter', avgTime: 52 },
  { day: 'Qua', avgTime: 38 },
  { day: 'Qui', avgTime: 41 },
  { day: 'Sex', avgTime: 48 },
  { day: 'Sáb', avgTime: 62 },
  { day: 'Dom', avgTime: 55 },
];

export default function AnalyticsPage() {
  const metrics = [
    {
      label: 'Receita Total',
      value: 'R$240.600',
      change: '+12,5%',
      trend: 'up',
      icon: DollarSign,
    },
    {
      label: 'Total de Pedidos',
      value: '4.810',
      change: '+8,2%',
      trend: 'up',
      icon: ShoppingCart,
    },
    {
      label: 'Mensagens Enviadas',
      value: '12.450',
      change: '+15,3%',
      trend: 'up',
      icon: MessageSquare,
    },
    {
      label: 'Clientes Ativos',
      value: '2.400',
      change: '-3,1%',
      trend: 'down',
      icon: Users,
    },
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      {/* Cabeçalho */}
      <motion.div variants={item}>
        <h1 className="text-3xl font-bold text-foreground">Relatórios</h1>
        <p className="text-muted-foreground mt-1">
          Insights e métricas de desempenho do seu restaurante
        </p>
      </motion.div>

      {/* Grade de métricas */}
      <motion.div variants={item} className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.label}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="rounded-full bg-primary/10 p-2">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  {metric.trend === 'up' ? (
                    <TrendingUp className="h-5 w-5 text-green-500" />
                  ) : (
                    <TrendingDown className="h-5 w-5 text-red-500" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
                <p className="text-2xl font-bold mt-1">{metric.value}</p>
                <p
                  className={`text-sm mt-1 ${
                    metric.trend === 'up' ? 'text-green-500' : 'text-red-500'
                  }`}
                >
                  {metric.change} em relação ao mês anterior
                </p>
              </CardContent>
            </Card>
          );
        })}
      </motion.div>

      {/* Gráficos */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Tendência de receita mensal */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <CardTitle>Tendência de Receita</CardTitle>
              <CardDescription>Receita mensal dos últimos 5 meses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                    <XAxis dataKey="month" stroke="#737373" fontSize={12} />
                    <YAxis stroke="#737373" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#171717',
                        border: '1px solid #262626',
                        borderRadius: '8px',
                      }}
                      formatter={(value: number) => [`R$${value.toLocaleString('pt-BR')}`, 'Receita']}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#22c55e"
                      fillOpacity={1}
                      fill="url(#colorRev)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Pedidos por hora */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <CardTitle>Distribuição de Pedidos por Hora</CardTitle>
              <CardDescription>Horários de pico de pedidos hoje</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={hourlyPedidosData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                    <XAxis dataKey="hour" stroke="#737373" fontSize={12} />
                    <YAxis stroke="#737373" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#171717',
                        border: '1px solid #262626',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="Pedidos" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Desempenho por categoria */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <CardTitle>Desempenho por Categoria</CardTitle>
              <CardDescription>Pedidos e receita por categoria</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryPerformance} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                    <XAxis type="number" stroke="#737373" fontSize={12} />
                    <YAxis
                      dataKey="category"
                      type="category"
                      stroke="#737373"
                      fontSize={12}
                      width={80}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#171717',
                        border: '1px solid #262626',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="revenue" fill="#22c55e" radius={[0, 4, 4, 0]} name="Receita (R$)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tempo de resposta */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <CardTitle>Tempo de Resposta</CardTitle>
              <CardDescription>Tempo médio de resposta em segundos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={responseTimeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                    <XAxis dataKey="day" stroke="#737373" fontSize={12} />
                    <YAxis stroke="#737373" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#171717',
                        border: '1px solid #262626',
                        borderRadius: '8px',
                      }}
                      formatter={(value: number) => [`${value}s`, 'Tempo Médio']}
                    />
                    <Line
                      type="monotone"
                      dataKey="avgTime"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Itens mais vendidos */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <CardTitle>Itens Mais Vendidos</CardTitle>
              <CardDescription>Melhores itens do cardápio</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topSellingItems.map((menuItem, index) => (
                  <div
                    key={menuItem.name}
                    className="flex items-center gap-4 p-3 rounded-lg bg-muted/50"
                  >
                    <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{menuItem.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {menuItem.sales} pedidos
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-500">
                        R${menuItem.revenue.toLocaleString('pt-BR')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Distribuição de status dos pedidos */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <CardTitle>Distribuição de Status dos Pedidos</CardTitle>
              <CardDescription>Detalhamento dos status de pedidos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={PedidoStatusData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      dataKey="count"
                      label={({ status, count }) => `${status}: ${count}`}
                    >
                      {PedidoStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#171717',
                        border: '1px solid #262626',
                        borderRadius: '8px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}