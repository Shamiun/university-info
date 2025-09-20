import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { toast } from "sonner";

export const useCompareStore = create(
  persist(
    (set, get) => ({
      items: [],
      addItem: (program) => {
        const currentItems = get().items;
        if (
          currentItems.length < 2 &&
          !currentItems.find((item) => item.id === program.id)
        ) {
          set({ items: [...currentItems, program] });
        } else if (currentItems.length >= 2) {
          // Optionally, you can add a toast notification here to inform the user
          // console.log("Compare list is full. Maximum 3 items allowed.");
          toast("Compare list is full. Maximum 2 items allowed.");
        }
      },
      removeItem: (programId) => {
        set({ items: get().items.filter((item) => item.id !== programId) });
      },
      clearCompare: () => {
        set({ items: [] });
      },
    }),
    {
      name: "compare-storage", // name of the item in localStorage
      storage: createJSONStorage(() => localStorage),
    }
  )
);
