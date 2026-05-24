'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, CreditCard, Download, Calendar, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { subscriptionPlans } from '@/lib/mock-data';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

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

export default function SubscriptionPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const currentPlan = subscriptionPlans.find((p) => p.current);

  const invoices = [
    { id: 'FAT-001', date: '1 de Mai de 2026', amount: 79, status: 'pago' },
    { id: 'FAT-002', date: '1 de Abr de 2026', amount: 79, status: 'pago' },
    { id: 'FAT-003', date: '1 de Mar de 2026', amount: 79, status: 'pago' },
    { id: 'FAT-004', date: '1 de Fev de 2026', amount: 29, status: 'pago' },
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
        <h1 className="text-3xl font-bold text-foreground">Assinatura</h1>
        <p className="text-muted-foreground mt-1">
          Gerencie sua assinatura e informações de cobrança
        </p>
      </motion.div>

      {/* Plano atual */}
      <motion.div variants={item}>
        <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-primary/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Plano Atual</CardTitle>
                <CardDescription>
                  Detalhes da sua assinatura e ciclo de cobrança
                </CardDescription>
              </div>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                Ativo
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-sm text-muted-foreground">Plano</p>
                <p className="text-2xl font-bold text-primary">
                  {currentPlan?.name}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Preço</p>
                <p className="text-2xl font-bold">
                  R${currentPlan?.price}
                  <span className="text-base font-normal text-muted-foreground">
                    /mês
                  </span>
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Próxima Cobrança</p>
                <p className="text-lg font-semibold">1 de Jun de 2026</p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Atualizar Pagamento
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Atualizar Forma de Pagamento</DialogTitle>
                  <DialogDescription>
                    Adicione ou atualize suas informações de pagamento
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="p-4 rounded-lg border border-border bg-muted/50">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                        VISA
                      </div>
                      <div>
                        <p className="font-medium">•••• •••• •••• 4242</p>
                        <p className="text-sm text-muted-foreground">Expira em 12/28</p>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full">Adicionar Novo Cartão</Button>
                </div>
              </DialogContent>
            </Dialog>
            <Button variant="destructive">Cancelar Assinatura</Button>
          </CardFooter>
        </Card>
      </motion.div>

      {/* Planos disponíveis */}
      <motion.div variants={item}>
        <h2 className="text-xl font-semibold mb-4">Planos Disponíveis</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {subscriptionPlans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative ${
                plan.current
                  ? 'border-primary shadow-lg shadow-primary/10'
                  : ''
              }`}
            >
              {plan.current && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">
                    Plano Atual
                  </Badge>
                </div>
              )}
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold">R${plan.price}</span>
                  <span className="text-muted-foreground">/mês</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                {plan.current ? (
                  <Button disabled className="w-full">
                    Plano Atual
                  </Button>
                ) : (
                  <Button
                    variant={plan.price < (currentPlan?.price || 0) ? 'outline' : 'default'}
                    className="w-full"
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    {plan.price > (currentPlan?.price || 0)
                      ? 'Fazer Upgrade'
                      : 'Fazer Downgrade'}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Histórico de faturas */}
      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Histórico de Faturas</CardTitle>
                <CardDescription>
                  Visualize e baixe suas faturas anteriores
                </CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Exportar Tudo
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {invoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{invoice.id}</p>
                      <p className="text-sm text-muted-foreground">
                        {invoice.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-semibold">R${invoice.amount}</p>
                      <Badge
                        variant="outline"
                        className="bg-green-500/20 text-green-400 border-green-500/30 text-xs"
                      >
                        {invoice.status}
                      </Badge>
                    </div>
                    <Button variant="ghost" size="icon">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Uso do mês */}
      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <CardTitle>Uso do Mês Atual</CardTitle>
            <CardDescription>
              Seu uso atual comparado aos limites do plano
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Mensagens Enviadas</span>
                  <span className="font-medium">12.450 / Ilimitado</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-green-500 w-1/3" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Membros da Equipe</span>
                  <span className="font-medium">5 / 5</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-blue-500 w-full" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Chamadas de API</span>
                  <span className="font-medium">48.291 / Ilimitado</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-yellow-500 w-1/4" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}