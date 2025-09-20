'use client';

import { useState } from 'react'; // 1. Import useState
import { useCompareStore } from '@/hooks/useCompareStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, X, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";

export function CompareTray() {
  const router = useRouter();
  const { items, removeItem } = useCompareStore();
  const [isOpen, setIsOpen] = useState(false); // 2. Add state to control the dialog

  const handleCompareNow = () => {
    if (items.length < 2) return;
    setIsOpen(false); // 3. Close the dialog first
    router.push('/compare'); // 4. Then navigate to the static page
  };

  if (items.length === 0) {
    return null;
  }

  return (
    // 5. Control the Dialog's open state
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <motion.div
          initial={{ scale: 0, y: 100 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0, y: 100 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <Button
            size="lg"
            className="rounded-full h-16 w-16 shadow-2xl bg-primary hover:bg-primary/90 flex flex-col items-center"
          >
            <Scale className="h-6 w-6" />
            <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-bold">
              {items.length}
            </span>
          </Button>
        </motion.div>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Compare Programs</DialogTitle>
          <DialogDescription>
            You can compare up to 2 programs. You have selected {items.length}.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <AnimatePresence>
            {items.map(item => (
              <motion.div
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                key={item.id}
                className="flex items-center gap-4 p-2 pr-0 rounded-lg bg-muted/50"
              >
                <img src={item.imageUrl} alt={item.name} className="h-16 w-16 rounded-md object-cover" />
                <div className="flex-1">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{item.university}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                  <X className="h-4 w-4" />
                </Button>
              </motion.div>
            ))}
          </AnimatePresence>
          {items.length < 2 && (
            <div className="flex items-center justify-center h-16 border-2 border-dashed rounded-lg text-muted-foreground">
              <p>Add {2 - items.length} more to compare</p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button 
            className="w-full" 
            size="lg" 
            onClick={handleCompareNow} 
            disabled={items.length < 2}
          >
            Compare Now ({items.length}) <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
