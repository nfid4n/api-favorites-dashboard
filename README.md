# API Explorer & Favorites Dashboard

A responsive web application that allows users to explore products from a public REST API, search by keyword, and manage a personal favorites list. Built with HTML, CSS and vanilla JavaScript, the dashboard demonstrates asynchronous API integration, dynamic DOM rendering and persistent browser storage.

## Features

- **API Integration:** Retrieves product records from the DummyJSON REST API using Fetch and async/await.
- **Product Search:** Filters product titles by keyword without case sensitivity.
- **Product Display:** Shows up to eight matching products with thumbnails, names, brands, prices and ratings.
- **Favorites Management:** Add and remove products from a personal favorites list.
- **Persistent Storage:** Retains favorites after refreshing or reopening the page using LocalStorage.
- **Duplicate Prevention:** Disables the Save button for products already saved.
- **Dynamic Counters:** Updates the number of displayed products and saved favorites.
- **Error Handling:** Displays loading, connection error and empty-state messages.
- **Responsive Design:** Dark-themed dashboard with animations, hover effects and mobile-friendly layouts.
- **Accessibility:** Supports keyboard search, accessible input labels, live status announcements and reduced-motion preferences.

## Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure and semantic elements |
| CSS3 | Responsive layout, styling and animations |
| JavaScript (ES6+) | Application logic, state management and DOM manipulation |
| Fetch API | Asynchronous HTTP requests |
| LocalStorage | Persistent favorites storage |
| DummyJSON | Public product data source |

## Project Structure

```
api-favorites-dashboard/
├── index.html    # Dashboard structure
├── style.css     # Styling and responsive design
├── app.js        # API integration and application logic
└── README.md     # Project documentation
```

The structure above shows the recommended layout for GitHub Pages deployment.

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/nfid4n/api-favorites-dashboard.git
   ```

2. Open the folder containing `index.html`, `style.css` and `app.js`.
3. Open `index.html` in a modern browser, or launch it using the Live Server extension in Visual Studio Code.

No npm installation, backend server or API key is required. An internet connection is needed to retrieve product data.

## How to Use

1. Open the dashboard to load the initial eight products.
2. Enter a product keyword and click **Search** or press **Enter**.
3. Click **Show All** to reset the search to the initial product list.
4. Click **Save** to add a product to **My Favorites**.
5. Click **Remove** to delete a saved product.
6. Refresh the page to see your previously saved favorites.

## API Integration

**API provider:** [DummyJSON](https://dummyjson.com/)

**Endpoint:** `https://dummyjson.com/products?limit=194`

The application requests product records, validates the JSON response, filters product titles on the client side and displays up to eight results. A centralized application state manages products, favorites, loading and errors, while the render function updates the interface.

## Data Storage

Favorites are stored in the browser using LocalStorage under the key `my_app_favorites_v1`. Saved items are restored when the application starts. Favorites are specific to the browser and website origin and are not synchronized across devices.

## Deployment

The project can be hosted using GitHub Pages. Place the three application files in the repository root, then navigate to **Settings → Pages** and select **Deploy from a branch → main → / (root)**.

Expected deployment URL: [API Favorites Dashboard](https://nfid4n.github.io/api-favorites-dashboard/)

## Current Limitations

- Only eight products are displayed at a time; pagination is not implemented.
- Product data requires an active internet connection.
- Prices are displayed with an RM label without currency conversion.
- Favorites are stored locally rather than in a shared database.

## Author

Developed by [nfid4n](https://github.com/nfid4n).
