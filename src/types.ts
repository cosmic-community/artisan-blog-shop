export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
  status?: string;
  thumbnail?: string;
}

export interface ImageField {
  url: string;
  imgix_url: string;
}

export interface Author extends CosmicObject {
  type: 'authors';
  metadata: {
    name: string;
    bio?: string;
    avatar?: ImageField;
  };
}

export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    name: string;
    description?: string;
  };
}

export interface Post extends CosmicObject {
  type: 'posts';
  metadata: {
    content: string;
    featured_image?: ImageField;
    author?: Author;
    category?: Category;
  };
}

export interface Collection extends CosmicObject {
  type: 'collections';
  metadata: {
    name: string;
    description?: string;
    image?: ImageField;
  };
}

export interface Product extends CosmicObject {
  type: 'products';
  metadata: {
    name: string;
    description?: string;
    price: number;
    image?: ImageField;
    collection?: Collection;
    in_stock: boolean;
  };
}

export interface RatingOption {
  key: string;
  value: string;
}

export interface Review extends CosmicObject {
  type: 'reviews';
  metadata: {
    product?: Product;
    reviewer_name: string;
    rating: RatingOption;
    comment?: string;
  };
}

export interface AboutPage extends CosmicObject {
  type: 'about-page';
  metadata: {
    heading: string;
    content?: string;
    hero_image?: ImageField;
  };
}