# Bookshelf API
[![Ask DeepWiki](https://devin.ai/assets/askdeepwiki.png)](https://deepwiki.com/mpfordreamer/bookshelf-api)

A simple RESTful API for managing a virtual bookshelf, built using the Hapi.js framework for Node.js. This project allows you to perform CRUD (Create, Read, Update, Delete) operations on a collection of books stored in-memory.

## Features

*   **Add** new books to the shelf.
*   **View** all books, with optional filtering.
*   **Retrieve** detailed information for a specific book.
*   **Update** an existing book's details.
*   **Delete** books from the shelf.

## Installation

1.  Clone this repository to your local machine:
    ```bash
    git clone https://github.com/mpfordreamer/bookshelf-api.git
    ```
2.  Navigate into the project directory:
    ```bash
    cd bookshelf-api
    ```
3.  Install the required dependencies:
    ```bash
    npm install
    ```

## Usage

To start the server, run one of the following commands:

*   For development (with automatic server restart on file changes):
    ```bash
    npm run start-dev
    ```
*   For production:
    ```bash
    npm start
    ```

By default, the server will be running at `http://localhost:9000`.

## API Endpoints

### 1. Add a Book

Adds a new book to the collection.

*   **Endpoint:** `POST /books`
*   **Request Body:** `application/json`

    ```json
    {
        "name": "Buku A",
        "year": 2020,
        "author": "John Doe",
        "summary": "Lorem ipsum dolor sit amet",
        "publisher": "Dicoding Indonesia",
        "pageCount": 100,
        "readPage": 25,
        "reading": false
    }
    ```
*   **Validation:**
    *   `name` is required.
    *   `readPage` cannot be greater than `pageCount`.
*   **Success Response (201 Created):**
    ```json
    {
        "status": "success",
        "message": "Buku berhasil ditambahkan",
        "data": {
            "bookId": "Qbax5Oy7L8WKf74l"
        }
    }
    ```
*   **Error Responses:**
    *   `400 Bad Request`: If `name` is missing or `readPage` > `pageCount`.
    *   `500 Internal Server Error`: For any other failure.

### 2. Get All Books

Retrieves a list of all books. Can be filtered by name, reading status, or finished status.

*   **Endpoint:** `GET /books`
*   **Query Parameters (Optional):**
    *   `name`: Filter by book name (case-insensitive, partial match).
    *   `reading`: Filter by reading status (`1` for true, `0` for false).
    *   `finished`: Filter by finished status (`1` for true, `0` for false).
*   **Example:** `GET /books?reading=1`
*   **Success Response (200 OK):**
    ```json
    {
        "status": "success",
        "data": {
            "books": [
                {
                    "id": "Qbax5Oy7L8WKf74l",
                    "name": "Buku A",
                    "publisher": "Dicoding Indonesia"
                }
            ]
        }
    }
    ```

### 3. Get Book by ID

Retrieves detailed information for a single book.

*   **Endpoint:** `GET /books/{bookId}`
*   **Success Response (200 OK):**
    ```json
    {
        "status": "success",
        "data": {
            "book": {
                "id": "Qbax5Oy7L8WKf74l",
                "name": "Buku A",
                "year": 2020,
                "author": "John Doe",
                "summary": "Lorem ipsum dolor sit amet",
                "publisher": "Dicoding Indonesia",
                "pageCount": 100,
                "readPage": 25,
                "finished": false,
                "reading": false,
                "insertedAt": "2021-03-04T09:11:44.598Z",
                "updatedAt": "2021-03-04T09:11:44.598Z"
            }
        }
    }
    ```
*   **Error Response (404 Not Found):**
    ```json
    {
        "status": "fail",
        "message": "Buku tidak ditemukan"
    }
    ```

### 4. Update a Book

Updates an existing book's details by its ID.

*   **Endpoint:** `PUT /books/{bookId}`
*   **Request Body:** `application/json` (same as adding a book)
*   **Validation:**
    *   `name` is required.
    *   `readPage` cannot be greater than `pageCount`.
*   **Success Response (200 OK):**
    ```json
    {
        "status": "success",
        "message": "Buku berhasil diperbarui"
    }
    ```
*   **Error Responses:**
    *   `400 Bad Request`: If validation fails.
    *   `404 Not Found`: If the `bookId` does not exist.

### 5. Delete a Book

Removes a book from the collection by its ID.

*   **Endpoint:** `DELETE /books/{bookId}`
*   **Success Response (200 OK):**
    ```json
    {
        "status": "success",
        "message": "Buku berhasil dihapus"
    }
    ```
*   **Error Response (404 Not Found):**
    ```json
    {
        "status": "fail",
        "message": "Buku gagal dihapus. Id tidak ditemukan"
    }
