'use client';

import { motion } from 'framer-motion';
import { Package, MessageSquare, Users, Tag, Search, ChefHat } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4"
    >
      <div className="rounded-full bg-muted p-6 mb-6">
        {icon || <Search className="h-12 w-12 text-muted-foreground" />}
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground text-center max-w-md mb-6">{description}</p>
      {actionLabel && (
        <Button onClick={onAction} size="lg">
          {actionLabel}
        </Button>
      )}
    </motion.div>
  );
}

export function EmptyOrders() {
  return (
    <EmptyState
      icon={<Package className="h-12 w-12 text-muted-foreground" />}
      title="No orders yet"
      description="Orders will appear here once customers start placing them through WhatsApp"
    />
  );
}

export function EmptyConversations() {
  return (
    <EmptyState
      icon={<MessageSquare className="h-12 w-12 text-muted-foreground" />}
      title="No conversations"
      description="Customer conversations will appear here once they start messaging on WhatsApp"
    />
  );
}

export function EmptyMenu() {
  return (
    <EmptyState
      icon={<ChefHat className="h-12 w-12 text-muted-foreground" />}
      title="No menu items"
      description="Start building your menu by adding items that customers can order"
      actionLabel="Add Menu Item"
    />
  );
}

export function EmptyTeam() {
  return (
    <EmptyState
      icon={<Users className="h-12 w-12 text-muted-foreground" />}
      title="No team members"
      description="Invite team members to help manage your restaurant automation"
      actionLabel="Invite Member"
    />
  );
}

export function EmptyCoupons() {
  return (
    <EmptyState
      icon={<Tag className="h-12 w-12 text-muted-foreground" />}
      title="No coupons"
      description="Create coupons to offer discounts and attract more customers"
      actionLabel="Create Coupon"
    />
  );
}
