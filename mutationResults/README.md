# Stryker Mutation Results — JWT Pizza frontend

Full run: 2026-11-30, 763 mutants, 65 min, Playwright e2e suite (52 tests, before the test fixes described in curiosityReport.md).

Open `mutation-report.html` in a browser for the interactive report (shows each mutant inline in the source). `mutation-report.json` is the raw data.

## Summary

| Metric | Score |
|---|---|
| Line coverage | 98.6% (354/359) |
| Branch coverage | 86.4% |
| **Mutation score** | **79.0%** (603 killed, 160 survived of 763) |

## By file

| File | Mutants | Killed | Survived | Score |
|---|---|---|---|---|
| `components/quote.tsx` | 1 | 0 | 1 | 0.0% |
| `components/slide.tsx` | 1 | 0 | 1 | 0.0% |
| `components/button.tsx` | 4 | 2 | 2 | 50.0% |
| `views/delivery.tsx` | 44 | 23 | 21 | 52.3% |
| `components/breadcrumb.tsx` | 9 | 5 | 4 | 55.6% |
| `app/footer.tsx` | 12 | 7 | 5 | 58.3% |
| `views/docs.tsx` | 17 | 11 | 6 | 64.7% |
| `components/carousel.tsx` | 3 | 2 | 1 | 66.7% |
| `views/createStore.tsx` | 9 | 6 | 3 | 66.7% |
| `views/logout.tsx` | 6 | 4 | 2 | 66.7% |
| `views/franchiseDashboard.tsx` | 40 | 28 | 12 | 70.0% |
| `views/createFranchise.tsx` | 14 | 10 | 4 | 71.4% |
| `views/login.tsx` | 21 | 15 | 6 | 71.4% |
| `views/dinerDashboard.tsx` | 61 | 44 | 17 | 72.1% |
| `views/register.tsx` | 23 | 18 | 5 | 78.3% |
| `views/adminDashboard.tsx` | 85 | 69 | 16 | 81.2% |
| `app/app.tsx` | 107 | 88 | 19 | 82.2% |
| `views/payment.tsx` | 57 | 47 | 10 | 82.5% |
| `views/home.tsx` | 6 | 5 | 1 | 83.3% |
| `views/menu.tsx` | 65 | 55 | 10 | 84.6% |
| `app/header.tsx` | 37 | 33 | 4 | 89.2% |
| `service/httpPizzaService.ts` | 101 | 91 | 10 | 90.1% |
| `components/card.tsx` | 1 | 1 | 0 | 100.0% |
| `hooks/appNavigation.tsx` | 15 | 15 | 0 | 100.0% |
| `service/pizzaService.ts` | 14 | 14 | 0 | 100.0% |
| `views/about.tsx` | 1 | 1 | 0 | 100.0% |
| `views/closeFranchise.tsx` | 3 | 3 | 0 | 100.0% |
| `views/closeStore.tsx` | 3 | 3 | 0 | 100.0% |
| `views/history.tsx` | 1 | 1 | 0 | 100.0% |
| `views/notFound.tsx` | 1 | 1 | 0 | 100.0% |
| `views/view.tsx` | 1 | 1 | 0 | 100.0% |

## All surviving mutants

Each row is a change to the code that no test detected.

### `app/app.tsx` (19)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 48 | CallExpression | `window.scrollTo(0, 0);` | `;` |
| 60 | BlockStatement | `{ …` | `{}` |
| 61 | BooleanLiteral | `!isAdmin()` | `isAdmin()` |
| 65 | StringLiteral | `'Home'` | `""` |
| 66 | ArrayDeclaration | `[]` | `["Stryker was here"]` |
| 72 | ArrayDeclaration | `[isNotAdmin]` | `[]` |
| 73 | StringLiteral | `'nav'` | `""` |
| 73 | StringLiteral | `'footer'` | `""` |
| 78 | StringLiteral | `'Create franchise'` | `""` |
| 79 | StringLiteral | `'Close franchise'` | `""` |
| 80 | StringLiteral | `'Create store'` | `""` |
| 80 | ArrayDeclaration | `[]` | `["Stryker was here"]` |
| 81 | StringLiteral | `'Close store'` | `""` |
| 82 | StringLiteral | `'Payment'` | `""` |
| 83 | ArrayDeclaration | `[]` | `["Stryker was here"]` |
| 86 | ArrayDeclaration | `[loggedIn]` | `[]` |
| 87 | ArrayDeclaration | `[]` | `["Stryker was here"]` |
| 88 | ArrayDeclaration | `[]` | `["Stryker was here"]` |
| 94 | StringLiteral | `''` | `"Stryker was here!"` |

### `app/footer.tsx` (5)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 9 | StringLiteral | `''` | `"Stryker was here!"` |
| 11 | BlockStatement | `{ …` | `{}` |
| 12 | StringLiteral | `'/version.json'` | `""` |
| 14 | ArrowFunction | `(data) => setVersion(data.version)` | `() => undefined` |
| 15 | ArrayDeclaration | `[]` | `["Stryker was here"]` |

### `app/header.tsx` (4)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 13 | MethodExpression | `constraints.every((c) => c())` | `constraints.some(c => c())` |
| 17 | ArrayDeclaration | `['?']` | `[]` |
| 18 | ConditionalExpression | `names.length > 1` | `true` |
| 18 | MethodExpression | `names[0].charAt(0)` | `names[0]` |

### `components/breadcrumb.tsx` (4)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 9 | BlockStatement | `{ …` | `{}` |
| 11 | BlockStatement | `{ …` | `{}` |
| 12 | AssignmentOperator | `currentPath += '/' + path` | `currentPath -= '/' + path` |
| 12 | StringLiteral | `'/'` | `""` |

### `components/button.tsx` (2)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 14 | StringLiteral | `'submit'` | `""` |
| 14 | StringLiteral | `'button'` | `""` |

### `components/carousel.tsx` (1)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 7 | BlockStatement | `{ …` | `{}` |

### `components/quote.tsx` (1)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 8 | BlockStatement | `{ …` | `{}` |

### `components/slide.tsx` (1)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 7 | BlockStatement | `{ …` | `{}` |

### `service/httpPizzaService.ts` (10)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 18 | StringLiteral | `'token'` | `""` |
| 19 | ConditionalExpression | `authToken` | `true` |
| 23 | ConditionalExpression | `body` | `true` |
| 27 | StringLiteral | `'http'` | `""` |
| 27 | BlockStatement | `{ …` | `{}` |
| 57 | StringLiteral | `'/api/auth'` | `""` |
| 75 | StringLiteral | `'token'` | `""` |
| 111 | StringLiteral | `'*'` | `""` |
| 128 | EqualityOperator | `docType === 'factory'` | `docType !== 'factory'` |
| 128 | BlockStatement | `{ …` | `{}` |

### `views/adminDashboard.tsx` (16)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 16 | BooleanLiteral | `false` | `true` |
| 21 | StringLiteral | `'*'` | `""` |
| 32 | ConditionalExpression | `Role.isRole(props.user, Role.Admin)` | `true` |
| 78 | StringLiteral | `'Franchisee'` | `""` |
| 78 | StringLiteral | `'Store'` | `""` |
| 78 | StringLiteral | `'Revenue'` | `""` |
| 78 | StringLiteral | `'Action'` | `""` |
| 78 | ArrowFunction | `(header) => ( …` | `() => undefined` |
| 91 | ArrowFunction | `(o) => o.name` | `() => undefined` |
| 91 | StringLiteral | `', '` | `""` |
| 107 | OptionalChaining | `store.totalRevenue?.toLocaleString` | `store.totalRevenue.toLocaleString` |
| 158 | StringLiteral | `'Name'` | `""` |
| 158 | StringLiteral | `'Role'` | `""` |
| 158 | StringLiteral | `'Action'` | `""` |
| 158 | ArrowFunction | `(header) => ( …` | `() => undefined` |
| 170 | StringLiteral | `', '` | `""` |

### `views/createFranchise.tsx` (4)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 12 | ObjectLiteral | `{ stores: [], id: '', name: '' }` | `{}` |
| 12 | ArrayDeclaration | `[]` | `["Stryker was here"]` |
| 12 | StringLiteral | `''` | `"Stryker was here!"` |
| 12 | StringLiteral | `''` | `"Stryker was here!"` |

### `views/createStore.tsx` (3)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 14 | ObjectLiteral | `{ id: '', name: '' }` | `{}` |
| 14 | StringLiteral | `''` | `"Stryker was here!"` |
| 14 | StringLiteral | `''` | `"Stryker was here!"` |

### `views/delivery.tsx` (21)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 13 | OptionalChaining | `location.state?.order` | `location.state.order` |
| 13 | ObjectLiteral | `{ pizzas: [] }` | `{}` |
| 13 | ArrayDeclaration | `[]` | `["Stryker was here"]` |
| 14 | StringLiteral | `'error'` | `""` |
| 15 | ObjectLiteral | `{ message: 'invalid', payload: "{ error: 'invalid JWT' }" }` | `{}` |
| 15 | StringLiteral | `'invalid'` | `""` |
| 15 | StringLiteral | `"{ error: 'invalid JWT' }"` | `""` |
| 50 | OptionalChaining | `order.items?.length` | `order.items.length` |
| 51 | StringLiteral | `' '` | `""` |
| 52 | OptionalChaining | `order.items?.reduce` | `order.items.reduce` |
| 52 | ArithmeticOperator | `a + c.price` | `a - c.price` |
| 56 | StringLiteral | ``font-thin break-all font-mono text-xs bg-slate-100 p-2 ${jwtPayload.message ===` | ```` |
| 56 | ConditionalExpression | `jwtPayload.message === 'valid'` | `true` |
| 56 | ConditionalExpression | `jwtPayload.message === 'valid'` | `false` |
| 56 | StringLiteral | `'valid'` | `""` |
| 56 | StringLiteral | `'text-green-500'` | `""` |
| 56 | StringLiteral | `'text-red-500'` | `""` |
| 66 | ConditionalExpression | `jwtPayload.message === 'valid'` | `false` |
| 66 | EqualityOperator | `jwtPayload.message === 'valid'` | `jwtPayload.message !== 'valid'` |
| 66 | StringLiteral | `'valid'` | `""` |
| 66 | StringLiteral | `'text-green-800'` | `""` |

### `views/dinerDashboard.tsx` (17)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 24 | ConditionalExpression | `user` | `true` |
| 29 | ArrayDeclaration | `[user]` | `[]` |
| 42 | OptionalChaining | `nameRef.current?.value` | `nameRef.current.value` |
| 43 | OptionalChaining | `emailRef.current?.value` | `emailRef.current.value` |
| 44 | OptionalChaining | `passwordRef.current?.value` | `passwordRef.current.value` |
| 67 | StringLiteral | `' '` | `""` |
| 72 | ConditionalExpression | `index === 0` | `false` |
| 72 | ConditionalExpression | `index === 0` | `true` |
| 72 | StringLiteral | `', '` | `""` |
| 78 | ConditionalExpression | `orders?.length === 0` | `true` |
| 78 | OptionalChaining | `orders?.length` | `orders.length` |
| 80 | StringLiteral | `' '` | `""` |
| 83 | StringLiteral | `' '` | `""` |
| 87 | EqualityOperator | `orders?.length > 0` | `orders?.length >= 0` |
| 87 | ConditionalExpression | `orders?.length > 0` | `true` |
| 87 | OptionalChaining | `orders?.length` | `orders.length` |
| 113 | ArithmeticOperator | `a + c.price` | `a - c.price` |

### `views/docs.tsx` (6)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 8 | ObjectLiteral | `{ name: 'service', url: import.meta.env.VITE_PIZZA_SERVICE_URL }` | `{}` |
| 9 | ObjectLiteral | `{ name: 'factory', url: import.meta.env.VITE_PIZZA_FACTORY_URL }` | `{}` |
| 9 | StringLiteral | `'factory'` | `""` |
| 27 | LogicalOperator | `doc.requiresAuth && <span>🔐</span>}` | `doc.requiresAuth \|\| <span>🔐</span>` |
| 27 | ConditionalExpression | `doc.requiresAuth && <span>🔐</span>}` | `false` |
| 43 | ArrowFunction | `(api, index) => ( …` | `() => undefined` |

### `views/franchiseDashboard.tsx` (12)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 20 | ConditionalExpression | `props.user` | `true` |
| 51 | ArrayDeclaration | `['Name', 'Revenue', 'Action']` | `[]` |
| 51 | StringLiteral | `'Name'` | `""` |
| 51 | StringLiteral | `'Action'` | `""` |
| 51 | ArrowFunction | `(header) => ( …` | `() => undefined` |
| 59 | OptionalChaining | `franchise.stores?.map` | `franchise.stores.map` |
| 62 | OptionalChaining | `store.totalRevenue?.toLocaleString` | `store.totalRevenue.toLocaleString` |
| 138 | StringLiteral | `'Year'` | `""` |
| 138 | StringLiteral | `'Profit'` | `""` |
| 138 | StringLiteral | `'Costs'` | `""` |
| 138 | StringLiteral | `'Franchise Fee'` | `""` |
| 138 | ArrowFunction | `(header) => ( …` | `() => undefined` |

### `views/home.tsx` (1)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 22 | ArrayDeclaration | `[ …` | `[]` |

### `views/login.tsx` (6)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 14 | StringLiteral | `''` | `"Stryker was here!"` |
| 15 | StringLiteral | `''` | `"Stryker was here!"` |
| 16 | StringLiteral | `''` | `"Stryker was here!"` |
| 23 | OptionalChaining | `emailRef.current?.focus` | `emailRef.current.focus` |
| 24 | ArrayDeclaration | `[]` | `["Stryker was here"]` |
| 97 | StringLiteral | `' '` | `""` |

### `views/logout.tsx` (2)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 15 | CallExpression | `pizzaService.logout();` | `;` |
| 18 | ArrayDeclaration | `[]` | `["Stryker was here"]` |

### `views/menu.tsx` (10)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 11 | ArrayDeclaration | `[]` | `["Stryker was here"]` |
| 13 | ConditionalExpression | `order.storeId \|\| ''` | `true` |
| 13 | StringLiteral | `''` | `"Stryker was here!"` |
| 24 | StringLiteral | `'*'` | `""` |
| 30 | ArrayDeclaration | `[]` | `["Stryker was here"]` |
| 37 | CallExpression | `event.preventDefault();` | `;` |
| 38 | ConditionalExpression | `selectedStore && order.items.length > 0` | `true` |
| 38 | LogicalOperator | `selectedStore && order.items.length > 0` | `selectedStore \|\| order.items.length > 0` |
| 38 | ConditionalExpression | `order.items.length > 0` | `true` |
| 71 | CallExpression | `e.preventDefault();` | `;` |

### `views/payment.tsx` (10)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 11 | ArrayDeclaration | `[]` | `["Stryker was here"]` |
| 28 | BlockStatement | `{ …` | `{}` |
| 29 | CallExpression | `setErrorMessage(err.message);` | `;` |
| 40 | ConditionalExpression | `errMessage && <div className="text-orange-700 bg-yellow-100 p-2 rounded-md">⚠️ {` | `true` |
| 41 | ConditionalExpression | `!errMessage && order.items.length === 1` | `true` |
| 41 | LogicalOperator | `!errMessage && order.items.length === 1` | `!errMessage \|\| order.items.length === 1` |
| 42 | ConditionalExpression | `!errMessage && order.items.length > 1` | `true` |
| 42 | EqualityOperator | `order.items.length > 1` | `order.items.length >= 1` |
| 76 | StringLiteral | `''` | `"Stryker was here!"` |
| 79 | ArithmeticOperator | `a + c.price` | `a - c.price` |

### `views/register.tsx` (5)

| Line | Mutator | Original | Mutated to |
|---|---|---|---|
| 14 | StringLiteral | `''` | `"Stryker was here!"` |
| 16 | StringLiteral | `''` | `"Stryker was here!"` |
| 17 | StringLiteral | `''` | `"Stryker was here!"` |
| 23 | BlockStatement | `{ …` | `{}` |
| 24 | OptionalChaining | `nameRef.current?.focus` | `nameRef.current.focus` |
