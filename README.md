# Anne Creations - React Native Annecreations HB App

## 📱 Project Overview

**Anne Creations** is a React Native e-commerce mobile application built with Expo, designed for selling design products and digital downloads. The app provides a complete shopping experience with user authentication, product browsing, cart management, wishlist functionality, and secure payment processing.

### Key Features
- 🛍️ **E-commerce Shopping**: Browse products, categories, and manage cart
- 👤 **User Authentication**: Login, registration, password reset
- 💝 **Wishlist Management**: Save favorite products
- 🛒 **Shopping Cart**: Add/remove items with quantity management
- 💳 **Payment Integration**: Razorpay payment gateway
- 📱 **Cross-platform**: iOS and Android support
- 🔄 **Offline Support**: AsyncStorage for data persistence
- 🎨 **Modern UI**: Custom components with consistent design system

---

## 🏗️ Architecture & Tech Stack

### Core Technologies
- **React Native**: 0.81.4
- **Expo**: 54.0.12
- **React**: 19.1.0
- **React Navigation**: v7 (Stack & Bottom Tabs)
- **Zustand**: State management
- **Axios**: HTTP client
- **AsyncStorage**: Local data persistence

### Key Dependencies
```json
{
  "@react-navigation/native": "^7.1.8",
  "@react-navigation/bottom-tabs": "^7.3.12",
  "zustand": "^5.0.5",
  "axios": "^1.9.0",
  "react-native-razorpay": "^2.3.0",
  "expo-image": "~3.0.8",
  "react-native-toast-message": "^2.3.0"
}
```

### Project Structure
```
Annecreations/
├── 📁 components/          # Reusable UI components
├── 📁 screens/            # Application screens
├── 📁 services/           # API services & utilities
├── 📁 store/              # Zustand state management
├── 📁 hooks/              # Custom React hooks
├── 📁 utils/              # Utility functions
├── 📁 styles/             # Global styles & themes
├── 📁 assets/             # Images, icons, fonts
├── 📁 layout/             # Navigation layout
└── 📄 App.js              # Main application entry
```

---

## 🎨 Design System

### Color Palette
```javascript
const COLORS = {
  primary: '#FFB729',      // Golden yellow (brand color)
  secondary: '#311807',    // Dark brown
  white: '#ffffff'         // Pure white
}
```

### Typography
```javascript
const FONT_SIZES = {
  small: 12,
  medium: 16,
  large: 20,
  title: 24
}
```

### Spacing System
```javascript
const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 32
}
```

---

## 🧩 Component Architecture

### Core Components

#### 1. **FloatingLabelInput** (`components/FloatInput.js`)
- Animated floating label input field
- Built-in validation and error handling
- Supports various input types (text, email, password)
- Customizable styling and icons

#### 2. **Button** (`components/Button.js`)
- Consistent button styling across the app
- Primary and secondary variants
- Loading states and disabled states
- Platform-specific shadows (iOS/Android)

#### 3. **ProductCard** (`components/card/ProductCard.js`)
- Displays product information with image
- Wishlist toggle functionality
- Responsive design with scaling
- Optimized image loading with fallbacks

#### 4. **CategoryCard** (`components/card/CategoryCard.js`)
- Category navigation component
- Image with fallback handling
- Touch feedback and navigation

#### 5. **Header** (`components/Header/Header.jsx`)
- Search functionality (navigates to search screen)
- WhatsApp integration
- Help center navigation
- Consistent app header

#### 6. **Banner** (`components/Banner/Banner.jsx`)
- Auto-rotating image carousel
- Animated dots indicator
- Responsive image sizing

### Specialized Components

#### **Accordion** (`components/Accordion.jsx`)
- Expandable content sections
- Image support in accordion content
- Smooth animations

#### **ScrollToTop** (`components/ScrollToTop.jsx`)
- Floating action button for scrolling to top
- Appears after scrolling threshold
- Smooth fade animations

---

## 🗂️ State Management (Zustand)

### Store Architecture

#### 1. **AuthStore** (`store/authStore.js`)
```javascript
// Authentication state management
{
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null
}

// Key Actions:
- login(email, password)
- register(formData)
- logout()
- updateProfile(profileData)
- changePassword(passwordData)
- forgotPassword(email)
- resetPassword(passwordData)
```

#### 2. **CartStore** (`store/cartStore.js`)
```javascript
// Shopping cart management
{
  cart: [],
  cartCount: 0,
  subtotal: 0,
  isLoading: false,
  cartLoading: false
}

// Key Actions:
- getCartItems()
- addItemToCart(CartBody)
- removeFromCart(productId)
- clearCart()
```

#### 3. **ProductStore** (`store/Product.js`)
```javascript
// Product data management
{
  productDetail: null,
  products: [],
  isProductsLoading: false,
  isProductDetailLoading: false
}

// Key Actions:
- fetchProducts()
- fetchProductById(product_id)
- clearProductDetail()
```

#### 4. **CategoryStore** (`store/categoryStore.js`)
```javascript
// Category and product listing
{
  categories: [],
  products: { data: [], pagination: {}, totalProducts: 0 },
  isCategoriesLoading: false,
  isProductsLoading: false
}

// Key Actions:
- fetchCategories()
- fetchCategoryProducts(categoryId, page, sort)
```

#### 5. **WishlistStore** (`store/wishlistStore.js`)
```javascript
// Wishlist management
{
  wishlist: [],
  wishlistCount: 0,
  loading: false,
  wishlistLoading: true
}

// Key Actions:
- getWishlist()
- addToWishlist(product)
- removeFromWishlist(product_id)
```

#### 6. **CheckoutStore** (`store/CheckoutStore.js`)
```javascript
// Checkout process management
{
  orderId: null,
  checkoutStatus: null,
  loading: false,
  coupon: null
}

// Key Actions:
- startCheckout(billingData)
- applyCoupon({ orderId, couponCode })
- fetchCheckoutStatus(id)
- cancelCheckout(id)
```

#### 7. **PaymentStore** (`store/PaymentStore.js`)
```javascript
// Payment processing
{
  paymentInfo: null,
  paymentLoader: false,
  verificationResult: null
}

// Key Actions:
- createPaymentInfo(orderId)
- verifyPayment(payload)
- retryPayment(orderId)
```

---

## 🌐 API Integration

### Base Configuration
- **API URL**: `https://annecreationshb.com`
- **Authentication**: JWT Bearer tokens
- **Content Type**: `application/json`

### Key Services

#### 1. **Axios Client** (`services/axiosClient.js`)
- Configured HTTP client with interceptors
- Automatic token attachment
- Request/response logging
- Error handling

#### 2. **Authentication Helpers** (`services/authHelpers.js`)
```javascript
// Token management utilities
- getAccessToken()
- getRefreshToken()
- updateAccessToken(newToken)
- updateRefreshToken(newToken)
- logout()
```

#### 3. **Token Refresh Queue** (`services/Tokerefreshqueue.js`)
- Manages concurrent token refresh requests
- Prevents multiple refresh attempts
- Queues failed requests for retry

#### 4. **Payment Service** (`services/PaymentService.js`)
```javascript
// Razorpay integration
openRazorpayCheckout({
  orderId,
  amount,
  key,
  name,
  description,
  prefill,
  onSuccess,
  onFailure
})
```

### API Endpoints Used

#### Authentication
- `POST /api/customers/login` - User login
- `POST /api/customers/register` - User registration
- `POST /api/customers/forgot-password` - Password reset request
- `POST /api/customers/reset-password` - Password reset
- `POST /api/customers/refresh-token` - Token refresh

#### Products & Categories
- `GET /api/products` - Fetch all products
- `GET /api/products/:id` - Get product details
- `GET /api/categories` - Fetch categories
- `GET /api/products/category/:id` - Category products

#### Shopping
- `GET /api/cart` - Get cart items
- `POST /api/cart/add` - Add to cart
- `DELETE /api/cart/remove/:id` - Remove from cart
- `GET /api/wishlist` - Get wishlist
- `POST /api/wishlist/add` - Add to wishlist
- `DELETE /api/wishlist/remove/:id` - Remove from wishlist

#### Checkout & Payment
- `POST /api/checkout/start` - Start checkout
- `POST /api/coupons/apply-coupon` - Apply coupon
- `POST /api/checkout/payment/create` - Create payment
- `POST /api/checkout/payment/verify` - Verify payment

---

## 📱 Screen Architecture

### Navigation Structure

#### 1. **App Navigation** (`App.js`)
```javascript
// Main navigation stack
<Stack.Navigator>
  <Stack.Screen name="Starter" component={Starter} />
  <Stack.Screen name="Tabs" component={LoginTabs} />
  <Stack.Screen name="VerifyEmail" component={VerifyEmail} />
  <Stack.Screen name="Email" component={Email} />
  <Stack.Screen name="ResetPsswd" component={ResetPsswd} />
  <Stack.Screen name="Layout" component={Layout} />
</Stack.Navigator>
```

#### 2. **Tab Navigation** (`layout/TabScreens.jsx`)
```javascript
// Bottom tab navigation
- Home: Product browsing and categories
- Designs: Category-based product listing
- Cart: Shopping cart management
- Downloads: Digital product downloads
- Profile: User account management
```

### Key Screens

#### 1. **Starter Screen** (`screens/Start/starter.jsx`)
- App launch screen with logo
- Authentication check
- Navigation routing based on auth status

#### 2. **Authentication Screens**
- **Login** (`screens/Auth/Login.jsx`): User login with validation
- **Register** (`screens/Auth/Register.jsx`): User registration
- **Email** (`screens/Auth/ResetPassword/emall.jsx`): Password reset request
- **VerifyEmail** (`screens/Auth/ResetPassword/VerifyEmail.jsx`): Email verification
- **ResetPsswd** (`screens/Auth/ResetPassword/Resetpswd.jsx`): Password reset

#### 3. **Home Screen** (`screens/HomeScreen/HomeScreen.jsx`)
- Product banner carousel
- Category section
- New arrivals grid
- Pull-to-refresh functionality

#### 4. **Product Screens**
- **ProductScreen** (`screens/ProductScreen/ProductScreen.jsx`): Product details
- **CategoryScreen** (`screens/CategoryScreen/Category.jsx`): Category listing
- **DesignScreen** (`screens/DeisgnsScreen/DesignScreen.jsx`): Category products

#### 5. **Shopping Screens**
- **CartScreen** (`screens/CartScreen/CartScreen.jsx`): Cart management
- **CheckoutScreen** (`screens/CheckoutScreen/CheckoutScreen.jsx`): Checkout process
- **BillingScreen** (`screens/BillingScreen/BillingScreen.jsx`): Billing information

#### 6. **User Screens**
- **ProfileScreen** (`screens/ProfileScreen/ProfileScrren.jsx`): User profile
- **Wishlist** (`screens/Wishlist/Wishlist.jsx`): Wishlist management
- **DownloadScreen** (`screens/DownloadScreen/DownloadScreen.jsx`): Downloads

---

## 🔧 Custom Hooks

### 1. **useCart** (`hooks/usecart.js`)
```javascript
// Cart management hook
const {
  cart,
  cartCount,
  subtotal,
  fetchCart,
  cartLoading,
  toggleCart,
  clearCart,
  isLoading
} = useCart();
```

### 2. **useCategoryProducts** (`hooks/useCategoryProducts.js`)
```javascript
// Category product management
const { fetchProducts } = useCategoryProducts();
```

---

## 🛠️ Utility Functions

### 1. **AsyncStorage** (`utils/asyncstore.js`)
```javascript
// Simplified AsyncStorage wrapper
const asyncStorage = {
  getItem: async (key) => JSON.parse(await AsyncStorage.getItem(key)),
  setItem: async (key, value) => AsyncStorage.setItem(key, JSON.stringify(value)),
  removeItem: async (key) => AsyncStorage.removeItem(key)
};
```

### 2. **Array Utilities** (`utils/chunkarray.js`)
```javascript
// Array chunking utility
export function chunkArray(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}
```

### 3. **Delay Utility** (`utils/delay.js`)
```javascript
// Async delay function
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
```

---

## 🔐 Security Features

### 1. **JWT Authentication**
- Access tokens with 15-minute expiry
- Refresh tokens with 7-day expiry
- Automatic token refresh on expiry
- Secure token storage in AsyncStorage

### 2. **Request Interceptors**
- Automatic token attachment to requests
- Token refresh queue management
- Logout on refresh failure

### 3. **Input Validation**
- Email format validation
- Password strength requirements
- Form field validation with error messages

### 4. **Secure Storage**
- Sensitive data encrypted in AsyncStorage
- Token persistence across app sessions
- Secure logout with token cleanup

---

## 💳 Payment Integration

### Razorpay Integration
- **Payment Gateway**: Razorpay
- **Currency**: INR (Indian Rupees)
- **Payment Methods**: Credit/Debit cards, UPI, Net Banking
- **Theme**: Custom brand colors (#FFB729)

### Payment Flow
1. **Create Order**: Backend creates Razorpay order
2. **Payment UI**: Razorpay checkout interface
3. **Payment Processing**: User completes payment
4. **Verification**: Backend verifies payment signature
5. **Order Confirmation**: Order status updated

### Payment Service Functions
```javascript
// Create payment
createPaymentInfo(orderId)

// Verify payment
verifyPayment({
  orderId,
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature
})

// Retry payment
retryPayment(orderId)
```

---

## 📱 Platform Support

### iOS Configuration
- **Bundle ID**: `com.embroidery.annecreations`
- **Associated Domains**: `applinks:annecreationshb.com`
- **Tablet Support**: Enabled
- **Minimum iOS Version**: iOS 11+

### Android Configuration
- **Package Name**: `com.embroidery.annecreations`
- **JS Engine**: Hermes
- **Intent Filters**: Deep linking support
- **Minimum Android Version**: API 21+

### Deep Linking
- **URL Scheme**: `annecreations://`
- **Web URLs**: `https://annecreationshb.com/`
- **Supported Routes**:
  - `/starter` - App starter
  - `/tabs` - Main tabs
  - `/verify-email` - Email verification
  - `/reset-password` - Password reset

---

## 🚀 Development Setup

### Prerequisites
- Node.js 16+
- Expo CLI
- React Native development environment
- iOS Simulator / Android Emulator

### Installation
```bash
# Clone repository
git clone https://github.com/naseer03/AnneMobile.git
cd Annecreations

# Install dependencies
npm install

# Start development server
npm start

# Run on specific platform
npm run android
npm run ios
```

### Environment Configuration
```javascript
// app.json
{
  "expo": {
    "extra": {
      "API_URL": "https://annecreationshb.com"
    }
  }
}
```

---

## 📊 Performance Optimizations

### 1. **Image Optimization**
- Expo Image component for better performance
- Image caching and lazy loading
- Fallback images for failed loads
- Optimized image sizes

### 2. **State Management**
- Zustand for lightweight state management
- Selective component re-renders
- Persistent state with AsyncStorage
- Optimized store subscriptions

### 3. **Navigation**
- Lazy loading of screen components
- Stack navigation for better performance
- Optimized tab navigation
- Deep linking support

### 4. **Memory Management**
- Component memoization with React.memo
- Proper cleanup in useEffect
- Optimized list rendering with FlatList
- Image memory management

---

## 🧪 Testing Strategy

### Component Testing
- PropTypes validation for type safety
- Error boundary implementation
- Input validation testing
- Navigation flow testing

### API Testing
- Request/response validation
- Error handling testing
- Token refresh testing
- Network failure scenarios

### User Experience Testing
- Authentication flow testing
- Shopping cart functionality
- Payment process testing
- Offline/online state handling

---

## 🔄 State Persistence

### AsyncStorage Usage
- **Auth State**: User data, tokens, authentication status
- **Cart State**: Shopping cart items and totals
- **Wishlist State**: Saved products
- **Checkout State**: Billing information and order details

### Data Synchronization
- Automatic sync on app launch
- Background refresh for critical data
- Conflict resolution for offline changes
- Optimistic updates for better UX

---

## 🎯 Key Features Implementation

### 1. **Product Browsing**
- Category-based navigation
- Product search functionality
- Image gallery with zoom
- Product variants and options

### 2. **Shopping Cart**
- Add/remove items
- Quantity management
- Price calculations
- Cart persistence

### 3. **Wishlist**
- Save favorite products
- Quick add/remove functionality
- Wishlist persistence
- Cross-device synchronization

### 4. **User Authentication**
- Secure login/registration
- Password reset via email
- Profile management
- Session management

### 5. **Checkout Process**
- Billing information collection
- Coupon code application
- Payment processing
- Order confirmation

---

## 📈 Analytics & Monitoring

### User Analytics
- Screen navigation tracking
- User engagement metrics
- Feature usage statistics
- Error tracking and reporting

### Performance Monitoring
- App launch time
- Screen load times
- API response times
- Memory usage tracking

---

## 🔮 Future Enhancements

### Planned Features
- Push notifications
- Social login integration
- Advanced search filters
- Product reviews and ratings
- Order tracking
- Multi-language support
- Dark mode theme

### Technical Improvements
- Offline-first architecture
- Advanced caching strategies
- Performance optimizations
- Enhanced security measures
- Automated testing suite

---

## 📞 Support & Contact

### Development Team
- **Project**: Anne Creations Mobile App
- **Platform**: React Native with Expo
- **Backend**: OpenCart API
- **Payment**: Razorpay Integration

### Technical Support
- API Documentation: Available in `complete_opencart_api_routes.md`
- Component Documentation: Inline comments and PropTypes
- State Management: Zustand store documentation
- Navigation: React Navigation v7 setup

---

## 📄 License & Legal

This project is proprietary software developed for Anne Creations. All rights reserved.

---

*Last Updated: December 2024*
*Version: 1.0.0*
*Platform: React Native with Expo*
#   A n n e C r e a t i o n - W e b A p p  
 #   A n n e C r e a t i o n s - W e b A p p  
 