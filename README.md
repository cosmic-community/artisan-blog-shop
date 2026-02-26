# Artisan — Blog & Shop

![Artisan Store Preview](https://imgix.cosmicjs.com/2321d9e0-12ce-11f1-87b4-a3b1ac0874fc-photo-1616046229478-9901c5536a45-1772081198175.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A beautifully designed Astro website combining a content-rich blog and an artisan product shop, powered entirely by [Cosmic](https://www.cosmicjs.com). Lightning-fast static pages, warm earthy design, and seamless CMS integration.

## Features

- ⚡ **Astro Static Site** — Pre-rendered pages for blazing performance
- 📝 **Blog** — Articles with categories, authors, and featured images
- 🛍️ **Product Shop** — Browse artisan products by collection
- ⭐ **Customer Reviews** — Star ratings and testimonials on product pages
- 📄 **About Page** — Dynamic content from Cosmic singleton
- 🏷️ **Categories & Collections** — Organized content browsing
- 📱 **Fully Responsive** — Beautiful on every device
- 🎨 **Tailwind CSS** — Modern utility-first styling
- 🔍 **SEO Optimized** — Semantic HTML and meta tags

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=699f8edaf276ae650676d539&clone_repository=699fe92ee743d8806430d5bb)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Add 2 new categories"

### Code Generation Prompt

> "Set up an Astro website powered by my existing content"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Astro](https://astro.build/) — Static site generator
- [Cosmic](https://www.cosmicjs.com) — Headless CMS ([docs](https://www.cosmicjs.com/docs))
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS
- [TypeScript](https://www.typescriptlang.org/) — Type safety

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (or Node.js 18+)
- A [Cosmic](https://www.cosmicjs.com) account with the content models set up

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd artisan-blog-shop

# Install dependencies
bun install

# Set up environment variables
cp .env.example .env
# Edit .env with your Cosmic credentials

# Start development server
bun run dev
```

### Environment Variables

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

### Fetching Products

```typescript
import { cosmic } from './src/lib/cosmic'

const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a Single Post

```typescript
const { object: post } = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post-slug' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app uses the following Cosmic object types:

| Object Type | Purpose |
|------------|---------|
| **Posts** | Blog articles with content, images, authors, categories |
| **Authors** | Writer profiles with name, bio, avatar |
| **Categories** | Blog categorization |
| **Products** | Shop items with pricing, images, stock status |
| **Collections** | Product groupings |
| **Reviews** | Customer reviews with star ratings |
| **About Page** | Singleton about page content |

## Deployment

### Vercel

```bash
bun run build
# Deploy the dist/ directory
```

Set environment variables in Vercel dashboard: `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`.

### Netlify

```bash
bun run build
# Deploy the dist/ directory
```

Set environment variables in Netlify dashboard under Site Settings > Environment Variables.

<!-- README_END -->