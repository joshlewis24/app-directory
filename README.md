# E-Commerce App with Next.js

A modern e-commerce application built with Next.js 15, TypeScript, and Tailwind CSS featuring multiple rendering strategies and server actions.

## ✅ Latest Updates (Fixed Issues)

### 🎨 **UI/UX Improvements**
- **Consistent Product Cards**: All "Add to Cart" buttons are now full-width and consistently styled
- **Better Layout**: Product cards have equal heights with proper flex layout
- **Loading States**: Added spinner animations for better user feedback
- **Text Truncation**: Product names and descriptions are properly truncated to maintain card consistency

### 🛒 **Cart Functionality**
- **Continue Shopping**: Button now properly redirects to `/products` page
- **Checkout Process**: Shows a detailed order summary with itemized bill including tax calculation
- **Real-time Updates**: Cart page refreshes automatically when items change

### 🖼️ **Visual Enhancements**
- **Colorful Product Images**: Each product now has a beautiful gradient background with category-specific emojis:
  - 👕 Clothing items (blue/green gradients)
  - 👟 Footwear items (purple/red gradients)  
  - 📱 Electronics (yellow/pink gradients)
  - 🎒 Accessories (indigo/teal gradients)
- **Consistent Colors**: Same product always shows the same color across all pages
- **Better Cart Display**: Cart items also show the same colorful design

### 🔧 **Technical Fixes**
- **Type Safety**: Updated to handle both string and number IDs from JSON server
- **Better Error Handling**: More descriptive error messages and user feedback
- **API Status Indicator**: Visual indicator shows if JSON server is running
- **Responsive Design**: Improved mobile experience with better button sizing

### 📱 **Enhanced User Experience**
- **Alert Notifications**: Success/error messages when adding items to cart
- **Loading Indicators**: Visual feedback during API operations
- **Better Navigation**: Smooth transitions between pages
- **Order Summary**: Detailed breakdown including tax calculation (18% GST)

## 🎯 Current Features

- **Modern UI/UX**: Clean, responsive design with Tailwind CSS
- **Multiple Rendering Strategies**: 
  - SSG (Static Site Generation) for Home page with revalidation
  - CSR (Client-Side Rendering) for Products page
  - SSR (Server-Side Rendering) for Cart page
- **Product Management**: Browse products with categories and ratings
- **Shopping Cart**: Add, remove, and update cart items
- **Server Actions**: Efficient cart operations with revalidation
- **Responsive Layout**: Works on all device sizes
- **Real-time Updates**: Cart count updates across the app

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: JSON Server (for development)
- **State Management**: Server Actions with revalidation

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd next-e-commerce-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the JSON server (in a separate terminal):
   ```bash
   npm run json-server
   ```
   This will start the JSON server on http://localhost:3001

4. Start the development server:
   ```bash
   npm run dev
   ```
   This will start the Next.js app on http://localhost:3000

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint
- `npm run json-server` - Start JSON server on port 3001

## Project Structure

```
src/
├── app/                    # App Router pages
│   ├── cart/              # Cart page (SSR)
│   ├── products/          # Products page (CSR)
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page (SSG)
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── CartItem.tsx       # Cart item component
│   ├── Footer.tsx         # Footer component
│   ├── Navigation.tsx     # Navigation component
│   ├── ProductCard.tsx    # Product card component
│   └── Sidebar.tsx        # Sidebar component
├── lib/                   # Utilities and actions
│   ├── actions.ts         # Server actions
│   └── api.ts            # API functions
└── types/                 # TypeScript type definitions
    └── index.ts           # Shared types
```

## API Endpoints

The JSON server provides the following endpoints:

- `GET /products` - Fetch all products
- `GET /products/:id` - Fetch a specific product
- `GET /cart` - Fetch cart items
- `POST /cart` - Add item to cart
- `PUT /cart/:id` - Update cart item
- `DELETE /cart/:id` - Remove item from cart

## Features Implementation

### Rendering Strategies

1. **Home Page (SSG)**: 
   - Static generation with revalidation every hour
   - Shows featured products
   - Uses `revalidate = 3600`

2. **Products Page (CSR)**:
   - Client-side rendering for dynamic filtering
   - Includes filter sidebar (UI only)
   - Real-time product loading

3. **Cart Page (SSR)**:
   - Server-side rendering for fresh cart data
   - Uses `dynamic = 'force-dynamic'`
   - Shows order summary

### Server Actions

- `addToCartAction` - Add products to cart with revalidation
- `removeFromCartAction` - Remove items from cart
- `updateCartQuantityAction` - Update item quantities

### Revalidation

- `revalidatePath` - Updates specific pages after cart changes
- `revalidateTag` - Updates tagged components
- Real-time cart count updates

## Development Notes

- The app uses TypeScript for type safety
- Server Actions handle cart operations efficiently
- Responsive design works on all screen sizes
- Error handling for API failures
- Loading states for better UX

## Customization

### Adding New Products

Edit `db.json` to add new products with the following structure:

```json
{
  "id": 11,
  "name": "Product Name",
  "price": 1999,
  "image": "/images/product.png",
  "category": "Category",
  "rating": 4.5,
  "description": "Product description"
}
```

### Styling

- Modify Tailwind classes in components
- Update `globals.css` for global styles
- Use CSS modules for component-specific styles

### Adding Features

- Create new pages in `src/app/`
- Add components in `src/components/`
- Extend types in `src/types/index.ts`
- Add server actions in `src/lib/actions.ts`

## Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. For production, replace JSON server with a real database
3. Update API endpoints in `src/lib/api.ts`
4. Deploy to Vercel, Netlify, or your preferred platform

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational purposes.
