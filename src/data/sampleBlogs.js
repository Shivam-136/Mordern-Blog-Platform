// src/data/sampleBlogs.js

export const initialBlogs = [
  {
    id: "1",
    title: "Getting Started with React Hooks",
    desc: "Learn how React Hooks can simplify your component logic and make your code more reusable.",
    tags: ["React", "JavaScript", "Web Development"],
    author: "Sarah Chen",
    authorRole: "Frontend Specialist",
    date: "January 15, 2024",
    readTime: "5 min read",
    likes: 34,
    views: 1240,
    content: `React Hooks revolutionized how we write React components by letting us use state and other React features without writing a class component.

### Why React Hooks?
Before hooks, sharing stateful logic between components was challenging and often required complex render props or higher-order components. Hooks solve this by allowing you to extract stateful logic into clean, reusable functions.

### 1. useState Hook
The \`useState\` hook allows you to add state to functional components:

\`\`\`jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

### 2. useEffect Hook
The \`useEffect\` hook lets you perform side effects in functional components, such as data fetching, subscriptions, or manually changing the DOM:

\`\`\`jsx
import React, { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUserData(userId).then(data => setUser(data));
  }, [userId]);

  return <div>{user ? user.name : 'Loading...'}</div>;
}
\`\`\`

### 3. Custom Hooks
You can build your own custom hooks to extract reusable component logic into distinct functions that can be shared across multiple components.

> "Hooks offer a powerful, expressive way to compose behavior and state inside modern React apps."

### Conclusion
By adopting hooks, your React applications will have cleaner code, smaller bundle sizes, and more maintainable abstractions.`,
    comments: [
      {
        id: "c1",
        name: "shivam",
        avatar: "S",
        date: "2 days ago",
        text: "Great concise overview of React Hooks. Custom hooks are definitely a game changer!",
        likes: 4
      }
    ]
  },
  {
    id: "2",
    title: "Building Scalable APIs with Node.js",
    desc: "Explore best practices for creating robust and scalable REST APIs using Node.js and Express.",
    tags: ["Node.js", "API", "Backend"],
    author: "Sarah Chen",
    authorRole: "Backend Engineer",
    date: "January 20, 2024",
    readTime: "6 min read",
    likes: 48,
    views: 1890,
    content: `Node.js is one of the most popular platforms for building backend microservices and RESTful APIs due to its asynchronous, event-driven non-blocking I/O model.

### Key Architectural Best Practices
When building production-ready REST APIs, consider the following structural guidelines:

### 1. Layered Architecture (Controller-Service-Repository)
Separate your business logic from your HTTP routing logic. Controllers should only handle requests and responses, while services contain pure business logic.

\`\`\`javascript
// controller.js
router.get('/users/:id', async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    return res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
});
\`\`\`

### 2. Centralized Error Handling Middleware
Always implement a centralized error-handling middleware to catch uncaught exceptions and return consistent JSON error payloads:

\`\`\`javascript
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    error: {
      message: err.message || 'Internal Server Error',
      status: err.statusCode || 500,
    }
  });
});
\`\`\`

### 3. Rate Limiting & Security
Protect your endpoints with rate limiting (\`express-rate-limit\`), secure HTTP headers (\`helmet\`), and strict input validation using libraries like Zod or Joi.

### Summary
A well-structured Node.js API with proper layer separation and error boundaries will scale gracefully under heavy user loads.`,
    comments: []
  },
  {
    id: "3",
    title: "The Art of Clean Code",
    desc: "Discover the principles and practices that separate good code from great code.",
    tags: ["Programming", "Best Practices", "Software Engineering"],
    author: "Marcus Johnson",
    authorRole: "Staff Software Architect",
    date: "February 1, 2024",
    readTime: "7 min read",
    likes: 82,
    views: 2450,
    content: `Writing code that computers understand is easy; writing code that humans can understand and maintain is what makes a great engineer.

### The Core Principles of Clean Code

### 1. Meaningful Names
Variables, functions, and classes should reveal their intent. If a variable requires a comment to explain what it does, the name has failed.

\`\`\`javascript
// Avoid
const d = 86400; // time in seconds

// Good
const SECONDS_PER_DAY = 86400;
\`\`\`

### 2. Functions Should Do One Thing
Functions should be small, focused, and do one thing well. If a function contains multiple levels of abstraction or handles multiple responsibilities, break it down.

> "Clean code reads like well-written prose. It never obscures the designer's intent."

### 3. DRY vs. WET (Don't Repeat Yourself)
Avoid duplication, but remember that premature abstraction is worse than duplicate code. Abstract only when a clear, stable pattern emerges.

### 4. Small, Testable Units
Code that is hard to test is usually code that has poor boundaries. Design your components and functions so that they can be easily verified in isolation.

### Conclusion
Investing time into writing clean code pays massive dividends in developer happiness, reduced bug rates, and long-term project longevity.`,
    comments: []
  },
  {
    id: "4",
    title: "Mastering TypeScript: Advanced Generics & Utility Types",
    desc: "Level up your TypeScript skills with type inference, conditional types, and scalable type definitions.",
    tags: ["TypeScript", "JavaScript", "Frontend"],
    author: "shivam",
    authorRole: "Senior Frontend Engineer",
    date: "May 19, 2026",
    readTime: "6 min read",
    likes: 56,
    views: 1680,
    content: `TypeScript has become the industry standard for large-scale web applications. Beyond simple type annotations, advanced generics empower you to build type-safe, expressive APIs.

### 1. Generics with Constraints
Generics allow functions and components to operate on a variety of types while preserving type information.

\`\`\`typescript
interface HasId {
  id: string | number;
}

function findById<T extends HasId>(items: T[], id: string | number): T | undefined {
  return items.find(item => item.id === id);
}
\`\`\`

### 2. Powerful Utility Types
TypeScript includes built-in utility types that facilitate common type transformations:
- **\`Partial<T>\`**: Makes all properties optional.
- **\`Required<T>\`**: Makes all properties required.
- **\`Readonly<T>\`**: Makes all properties immutable.
- **\`Pick<T, K>\`**: Selects a subset of properties.
- **\`Omit<T, K>\`**: Removes a subset of properties.

### 3. Discriminated Unions for Clean State Handling
Discriminated unions make managing complex UI states effortless and prevent impossible states:

\`\`\`typescript
type RequestState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };
\`\`\`

### Summary
Harnessing TypeScript's advanced type system catches bugs at compile time and makes refactoring effortless.`,
    comments: [
      {
        id: "c4",
        name: "Sarah Chen",
        avatar: "SC",
        date: "Yesterday",
        text: "Discriminated unions are an absolute life saver in React reducers!",
        likes: 3
      }
    ]
  },
  {
    id: "5",
    title: "Modern State Management with Zustand & React Context",
    desc: "A lightweight, flexible alternative to Redux for modern web apps with zero boilerplate and optimal renders.",
    tags: ["React", "State Management", "Web Development"],
    author: "shivam",
    authorRole: "Senior Frontend Engineer",
    date: "May 18, 2026",
    readTime: "5 min read",
    likes: 42,
    views: 1410,
    content: `State management in React doesn't have to be complicated or heavy. Zustand provides a minimalist, hook-based state management solution that avoids prop drilling and unnecessary re-renders.

### Why Choose Zustand?
- **Zero Boilerplate:** No reducers, actions, or providers needed.
- **Selective Subscriptions:** Components only re-render when the exact state slice they consume changes.
- **Simple Async Actions:** Asynchronous functions can directly update the store.

### Creating a Simple Store

\`\`\`javascript
import { create } from 'zustand';

export const useCartStore = create((set) => ({
  items: [],
  addItem: (product) => set((state) => ({ items: [...state.items, product] })),
  removeItem: (id) => set((state) => ({ items: state.items.filter(i => i.id !== id) })),
  clearCart: () => set({ items: [] }),
}));
\`\`\`

### Consuming the Store in Components

\`\`\`jsx
function CartBadge() {
  const count = useCartStore((state) => state.items.length);
  return <span className="badge">{count}</span>;
}
\`\`\`

### Conclusion
For most modern applications, Zustand combined with React Context and local \`useState\` covers 100% of state management needs without the cognitive overhead of older libraries.`,
    comments: []
  },
  {
    id: "6",
    title: "Understanding Database Indexing & Query Optimization",
    desc: "Discover how B-Tree indexes, composite keys, and query execution plans can speed up database queries by 100x.",
    tags: ["Database", "Backend", "Performance", "PostgreSQL"],
    author: "Marcus Johnson",
    authorRole: "Staff Software Architect",
    date: "May 16, 2026",
    readTime: "7 min read",
    likes: 67,
    views: 1950,
    content: `When your application grows from thousands to millions of records, slow database queries become the primary bottleneck of user experience.

### 1. How B-Tree Indexes Work
A database index is a specialized data structure (typically a balanced B-Tree) that allows the database engine to find specific rows in logarithmic \`O(log n)\` time instead of scanning every row in a table \`O(n)\`.

### 2. Composite Index Ordering Matters
When creating a multi-column composite index on \`(status, created_at)\`, queries filtering by \`status\` first will use the index efficiently. However, querying on \`created_at\` alone might not leverage the index if it is not the leading column.

\`\`\`sql
-- Creates an index to quickly filter by user and sort by date
CREATE INDEX idx_orders_user_created ON orders (user_id, created_at DESC);
\`\`\`

### 3. Using EXPLAIN ANALYZE
Always inspect execution plans to verify whether your query performs an **Index Scan** or a costly **Sequential Table Scan**:

\`\`\`sql
EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42 ORDER BY created_at DESC;
\`\`\`

> "A missing index can turn a 2ms query into a 2000ms outage under load."

### Best Practices Checklist
- Index foreign key columns and frequently filtered fields.
- Avoid over-indexing (every index adds overhead on INSERT, UPDATE, and DELETE operations).
- Regularly monitor and drop unused indexes.`,
    comments: []
  }
];
