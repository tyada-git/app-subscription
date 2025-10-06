export type RentalPlan = {
  id: string;
  period: number;
  price: number;
  productId: string;
};
export type Product = {
  id: string;
  slug: string;
  title: string;
  coreAttribute: string;
  image: string;
  rentalPlans: RentalPlan[];
};
export type SubscriptionsData = {
  id: string;
  referenceId: string;
  createdAt: string;
  updatedAt: string;
  activatedAt: string;
  activeUntil: string;
  terminatedAt: string | null;
  terminationReason: string | null;
  terminationComment: string | null;
  rentalPeriod: number;
  monthlyPrice: number;
  state: string;
  productId: string;
  product: Product;
};
