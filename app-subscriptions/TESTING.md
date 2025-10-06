# Testing Guide

This project uses **Vitest** as the testing framework with comprehensive test coverage for all components, utilities, and API routes.

## 🧪 Testing Stack

- **Vitest**: Fast unit test runner with native TypeScript support
- **@testing-library/react**: React component testing utilities
- **@testing-library/jest-dom**: Custom Jest matchers for DOM elements
- **jsdom**: Browser environment simulation for component tests
- **node-mocks-http**: Mock HTTP requests/responses for API testing

## 📁 Test Structure

```
src/
├── __tests__/           # Type definition tests
├── components/
│   └── __tests__/       # Component tests
├── lib/
│   └── __tests__/       # Utility function tests
├── pages/
│   └── api/
│       └── __tests__/   # API route tests
│   └── __tests__/       # Page component tests
└── test/
    └── setup.ts         # Test configuration
```

## 🚀 Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode (re-runs on file changes)
npm run test:watch

# Run tests with UI interface
npm run test:ui

# Run tests with coverage report
npm run test:coverage
```

## 📋 Test Coverage

### Utility Functions (`src/lib/`)

#### `currency.test.ts`

Tests the `FormatCurrency` function that converts cents to EUR format:

- ✅ Formats positive amounts correctly (11490 cents → €114.90)
- ✅ Handles zero amounts
- ✅ Processes decimal amounts properly
- ✅ Formats large amounts with commas
- ✅ Uses EUR currency and en-GB locale

#### `fetch.test.ts`

Tests the `fetchy` wrapper function for API calls:

- ✅ Successfully fetches and returns JSON data
- ✅ Passes request options to fetch
- ✅ Throws errors for failed responses (non-ok status)
- ✅ Handles network errors
- ✅ Works with TypeScript generics for typed responses

#### `imageOptimizedUrl.test.ts`

Tests the image URL optimization function:

- ✅ Returns placeholder URL for valid inputs
- ✅ Returns fallback `/vercel.svg` for empty/null/undefined inputs
- ✅ Handles various string inputs consistently

### React Components (`src/components/`)

#### `Button.test.tsx`

Tests the reusable Button component:

- ✅ Renders with correct text content
- ✅ Calls onClick handler when clicked
- ✅ Handles multiple clicks correctly
- ✅ Applies proper styling (cursor: pointer)
- ✅ Updates text when props change

#### `SubscriptionCard.test.tsx`

Tests the basic SubscriptionCard component:

- ✅ Renders without errors
- ✅ Displays expected content ("Hello")
- ✅ Accepts empty props interface
- ✅ Functions as a React component

#### `SubscriptionWrapper.test.tsx`

Comprehensive tests for the main subscription management component:

- ✅ Fetches and displays subscriptions on mount
- ✅ Shows correct status icons and text for different states:
  - ACTIVE: Shows "Active until [date]" with check icon
  - TERMINATED: Shows "Ended" with block icon
  - FULFILLING: Shows "In Transit" with clock icon
- ✅ Formats monthly prices correctly (€114.90 per month)
- ✅ Shows extend rental buttons only for ACTIVE subscriptions
- ✅ Filters extension options (only longer periods than current)
- ✅ Handles user confirmation for rental extensions
- ✅ Makes PATCH API calls to update subscriptions
- ✅ Updates local state after successful API calls
- ✅ Handles API errors gracefully

### API Routes (`src/pages/api/`)

#### `subscriptions.test.ts`

Tests the main subscriptions API endpoint:

- ✅ Returns subscription data for GET requests
- ✅ Returns 405 for non-GET methods (POST, PUT, DELETE)
- ✅ Sets proper Allow header for method not allowed
- ✅ Returns array of subscriptions with correct structure
- ✅ Includes all required fields (id, referenceId, state, product, etc.)
- ✅ Contains different subscription states (ACTIVE, TERMINATED, FULFILLING)

#### `subscriptions-sid.test.ts`

Tests the individual subscription update endpoint:

- ✅ Updates subscription for PATCH requests
- ✅ Handles different subscription IDs
- ✅ Processes different period values
- ✅ Returns complete subscription with product and rental plans
- ✅ Updates activeUntil date correctly
- ✅ Handles missing parameters gracefully

### Pages (`src/pages/`)

#### `index.test.tsx`

Tests the home page component:

- ✅ Renders without crashing
- ✅ Includes SubscriptionWrapper component
- ✅ Functions as a React component
- ✅ Renders within proper container structure

#### `_app.test.tsx`

Tests the Next.js app wrapper:

- ✅ Renders passed Component with pageProps
- ✅ Passes props correctly to components
- ✅ Handles empty pageProps
- ✅ Works with different component types
- ✅ Supports complex prop structures

### Type Definitions (`src/types.ts`)

#### `types.test.ts`

Tests TypeScript type definitions:

- ✅ RentalPlan type accepts valid objects
- ✅ Product type handles single and multiple rental plans
- ✅ SubscriptionsData type supports all subscription states
- ✅ Handles terminated subscriptions with termination details
- ✅ Validates all required fields are present

## 🔧 Test Configuration

### `vitest.config.ts`

- Configures jsdom environment for React testing
- Sets up path aliases for cleaner imports
- Includes setup file for global test configuration
- Enables globals (describe, it, expect)

### `src/test/setup.ts`

- Imports jest-dom matchers for enhanced assertions
- Mocks Next.js router for component tests
- Mocks window.confirm for user interaction tests
- Mocks global fetch for API testing
- Cleans up mocks after each test

## 💡 Testing Best Practices Used

1. **Isolation**: Each test is independent and doesn't rely on others
2. **Mocking**: External dependencies are mocked to focus on unit behavior
3. **Coverage**: Tests cover happy paths, error cases, and edge cases
4. **Descriptive Names**: Test names clearly describe what is being tested
5. **Arrange-Act-Assert**: Tests follow clear structure
6. **Type Safety**: Tests are written in TypeScript with proper typing
7. **Realistic Data**: Tests use realistic mock data that matches production structure

## 🐛 Common Testing Patterns

### Component Testing

```typescript
// Test component rendering
render(<Component prop="value" />);
expect(screen.getByText("Expected Text")).toBeInTheDocument();

// Test user interactions
fireEvent.click(screen.getByRole("button"));
expect(mockFunction).toHaveBeenCalled();
```

### API Testing

```typescript
// Mock HTTP requests/responses
const { req, res } = createMocks({ method: "GET" });
await handler(req, res);
expect(res._getStatusCode()).toBe(200);
```

### Async Testing

```typescript
// Wait for async operations
await waitFor(() => {
  expect(screen.getByText("Loaded Data")).toBeInTheDocument();
});
```

## 📊 Running Specific Tests

```bash
# Run tests for specific file
npm test currency.test.ts

# Run tests matching pattern
npm test -- --grep "Button"

# Run tests in specific directory
npm test src/components
```

This comprehensive test suite ensures code reliability, catches regressions early, and provides confidence when making changes to the codebase.
