import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Faq {
    question: string;
    answer: string;
}
export interface Product {
    name: string;
    description: string;
    category: string;
    badge?: string;
    price: number;
}
export interface backendInterface {
    addNewsletterEmail(email: string): Promise<void>;
    getFaqs(): Promise<Array<Faq>>;
    getNewsletterEmails(): Promise<Array<string>>;
    getProducts(): Promise<Array<Product>>;
}
