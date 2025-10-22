# Books Management App

This is a simple Node.js and Express.js application that manages a collection of books. The application allows users to create and read books using a RESTful API. The data is stored in a simple JavaScript array, making it easy to manage without the need for a database.

## Project Structure

```
books-management-app
├── src
│   ├── app.js                # Entry point of the application
│   ├── routes
│   │   └── books.js          # Routing logic for book-related API endpoints
│   ├── controllers
│   │   └── booksController.js # Logic for handling book creation and retrieval
│   └── data
│       └── booksData.js      # In-memory data store for books
├── package.json               # npm configuration file
└── README.md                  # Documentation for the project
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```
   cd books-management-app
   ```

3. Install the dependencies:

   ```
   npm install
   ```

### Running the Application

To start the application, run the following command:

```
node src/app.js
```

The server will start and listen on port 3000.

### API Endpoints

- **Create a Book**
  - **POST** `/books`
  - Request Body: JSON object containing book details (e.g., title, author).

- **Read All Books**
  - **GET** `/books`
  - Response: JSON array of all books.

### License

This project is licensed under the MIT License.