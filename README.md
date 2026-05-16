# Cortexure Blogs

A modern and lightweight blog platform built with Next.js 15, React 19, and Tailwind CSS 4. The project is designed to deliver fast-loading blog content with a clean UI, dynamic routing, JSON-based content management, and scalable architecture using the Next.js App Router.

---

## Overview

Cortexure Blogs is a custom blog application focused on simplicity, performance, and developer-friendly architecture. Instead of relying on a traditional CMS or database, blog posts are managed through structured JSON files, making the project lightweight, portable, and easy to maintain.

The application uses Next.js API routes to dynamically load blog data and render individual blog posts using dynamic routing.

This project is ideal for:

* Developer blogs
* Personal publishing platforms
* Lightweight content websites
* Portfolio blog sections
* Educational or documentation websites

---

# Features

## Modern Next.js App Router Architecture

Built using the latest App Router structure introduced in Next.js 15 for improved routing, layout handling, and scalability.

## Dynamic Blog Rendering

Blog posts are loaded dynamically using route parameters and API endpoints.

Example:

```bash
/blogpost/how-to-learn-javascript
```

## JSON-Based Content Management

All blog content is stored inside structured JSON files.

Benefits:

* No database required
* Easy content editing
* Faster development workflow
* Portable and version controllable
* Beginner-friendly architecture

## API-Driven Data Fetching

Custom API routes are used to:

* Fetch all blogs
* Fetch individual blog posts
* Serve content dynamically

## Responsive Grid Layout

The homepage displays blog cards in a clean responsive grid layout with:

* Featured image
* Author information
* Publish date
* Content preview
* Hover interactions

## Dynamic Metadata Support

The application includes SEO-ready metadata configuration.

## Optimized Image Handling

Uses Next.js Image component for:

* Optimized loading
* Better performance
* Responsive image rendering
* Lazy loading

## Reusable Component Architecture

The UI is separated into reusable components such as:

* Header
* Blog Grid
* Dynamic Blog Pages

## Tailwind CSS Styling

Modern utility-first styling using Tailwind CSS 4.

## Lightweight and Fast

Because the project does not depend on a heavy CMS or database, the application remains extremely lightweight and performant.

---

# Tech Stack

## Frontend

* React 19
* Next.js 15
* Tailwind CSS 4

## Backend / Server Logic

* Next.js API Routes
* Node.js File System (fs module)

## Routing

* Next.js App Router
* Dynamic Route Segments

## Styling

* Tailwind CSS
* Custom utility classes

## Deployment Ready

Can be deployed easily on:

* Vercel
* Netlify
* VPS
* Docker environments

---

# Project Structure

```bash
blog/
│
├── blogdata/                 # JSON blog content files
├── public/                   # Static assets and images
├── src/
│   └── app/
│       ├── api/
│       │   ├── blogs/        # API route for all blogs
│       │   └── getblog/      # API route for single blog
│       │
│       ├── blogpost/
│       │   └── [slug]/       # Dynamic blog pages
│       │
│       ├── components/       # Reusable UI components
│       ├── about/            # About page
│       ├── contact/          # Contact page
│       ├── blog/             # Blog listing page
│       ├── layout.js         # Root layout
│       └── page.js           # Homepage
│
├── package.json
├── next.config.mjs
└── README.md
```

---

# How It Works

## Blog Content System

Each blog post is stored as a JSON file inside the `blogdata` directory.

Example structure:

```json
{
  "title": "How to Learn JavaScript",
  "slug": "how-to-learn-javascript",
  "author": "Masab",
  "date": "2026-01-01",
  "featured_image": "/javascript.jpg",
  "content": [
    {
      "type": "heading",
      "level": 2,
      "text": "Introduction"
    },
    {
      "type": "paragraph",
      "text": "JavaScript is one of the most important programming languages..."
    }
  ]
}
```

---

# API Endpoints

## Get All Blogs

```bash
/api/blogs
```

Returns all available blog posts.

## Get Single Blog

```bash
/api/getblog?slug=your-blog-slug
```

Returns a single blog post based on slug.

---


# Performance Highlights

* Server-side optimized routing
* Fast page transitions
* Lightweight architecture
* Optimized images
* Minimal dependencies
* App Router performance improvements
* Turbopack enabled development workflow

---


# Learning Objectives

This project demonstrates practical implementation of:

* Next.js App Router
* Dynamic routing
* API routes
* React state management
* File-system based content management
* Tailwind CSS styling
* Component-based architecture
* JSON data handling
* Dynamic content rendering

---

# Developer Notes

The project is intentionally designed with a lightweight architecture to simplify content management without requiring external databases or CMS platforms.

This makes the application ideal for:

* Learning Next.js
* Building portfolio projects
* Rapid blog deployment
* Static or semi-dynamic publishing systems

---

# Dependencies

## Main Dependencies

```json
{
  "next": "15.5.5",
  "react": "19.1.0",
  "react-dom": "19.1.0"
}
```

## Development Dependencies

```json
{
  "tailwindcss": "^4",
  "eslint": "^9",
  "eslint-config-next": "15.5.5"
}
```

---

# Author

Developed by Masab.

---

# License

This project is open-source and available for personal and educational use.
