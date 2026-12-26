"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import toast, { Toaster } from "react-hot-toast";
import { libraryDataTypes } from "./apiTypes";

type List = "today" | "saved";

type Plan = {
  today: libraryDataTypes[];
  saved: libraryDataTypes[];
};

const PlanContext = createContext<{
  plan: Plan;
  loading: boolean;
  add: (item: libraryDataTypes, list: List) => void;
  remove: (id: number, list: List, done?: boolean) => void;
} | null>(null);

export const usePlan = () => {
  const context = useContext(PlanContext);

  if (!context) {
    throw new Error("PlanProvider is missing");
  }

  return context;
};

const PlanProvider = ({ children }: { children: ReactNode }) => {

  const [plan, setPlan] = useState<Plan>({
    today: [],
    saved: [],
  });

  const [loading, setLoading] = useState(true);

  // Get data from localStorage
  useEffect(() => {
    try {
      const data = JSON.parse(
        localStorage.getItem("fitlog-plan") || "null"
      );

      if (Array.isArray(data?.today) && Array.isArray(data?.saved)) {
        setPlan(data);
      }
    } catch {
      toast.error("Could not load your plan");
    }

    setLoading(false);
  }, []);

  // Update state and localStorage
  const update = (list: List, items: libraryDataTypes[]) => {

    const newPlan = {
      ...plan,
      [list]: items,
    };

    setPlan(newPlan);

    try {
      localStorage.setItem("fitlog-plan", JSON.stringify(newPlan));
    } catch {
      toast.error("Changes will only last until you reload");
    }
  };

  // Add workout
  const add = (item: libraryDataTypes, list: List) => {

    const alreadyAdded = plan[list].some(
      (workout) => workout.id === item.id
    );

    if (alreadyAdded) {
      toast.error("Already added!");
      return;
    }

    if (list === "today" && plan.today.length >= 5) {
      toast.error("You can only add 5 workouts!");
      return;
    }

    update(list, [...plan[list], item]);

    if (list === "today") {
      toast.success("Added to today's plan");
    } else {
      toast.success("Saved for later");
    }
  };

  // Remove or complete workout
  const remove = (id: number, list: List, done = false) => {

    const remaining = plan[list].filter(
      (workout) => workout.id !== id
    );

    update(list, remaining);

    if (done) {
      toast.success("Workout completed!");
    } else {
      toast.success("Workout removed");
    }
  };

  const sharedData = {
    plan,
    loading,
    add,
    remove,
  };

  return (
    <PlanContext.Provider value={sharedData}>
      {children}
      <Toaster position="top-center" />
    </PlanContext.Provider>
  );
};

export default PlanProvider;