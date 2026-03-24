
export interface PlanFeature {
  text: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  delivery: string;
  features: string[];
  bestFor?: string[];
  questions: string[];
  priority?: boolean;
}

export interface Category {
  id: string;
  title: string;
  description: string;
  plans: PricingPlan[];
}
