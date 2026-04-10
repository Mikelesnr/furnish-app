import { Config } from 'ziggy-js';

export interface User {
    id: number;
    name: string;
    role: string;
    email: string;
    email_verified_at?: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
    ziggy: Config & { location: string };
};

// resources/js/types/index.d.ts

export interface Product {
    id: number;
    name: string;
    slug: string;
    brand: string;
    description?: string;
    purchase_price: number;
    sale_price: number | null;
    category: 'Living Room' | 'Bedroom' | 'Office' | 'Decor';
    image_url: string;
    is_featured: boolean;
    stock: number;
}

export interface PaginationLinks {
    url: string | null;
    label: string;
    active: boolean;
}

export interface PaginatedCollection<T> {
    data: T[];
    links: PaginationLinks[];
    current_page: number;
    last_page: number;
    total: number;
}
