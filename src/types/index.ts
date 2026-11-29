export type UserRole = "buyer" | "seller";
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  sellerId: string;
  sellerName: string;
  location: string;
  createdAt: string;
}

export interface ListingFormData {
  title: string;
  description: string;
  price: string;
  category: string;
}
