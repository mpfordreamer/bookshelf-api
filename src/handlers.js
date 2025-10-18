const { nanoid } = require('nanoid');
const books = require('./books');

// === [POST] /books ===
const addBookHandler = (request, h) => {
  const { name, year, author, summary, publisher, pageCount, readPage, reading } = request.payload || {};

  // Validate name
  if (!name || name.trim().length === 0) {
    return h.response({
      status: 'fail',
      message: 'Gagal menambahkan buku. Mohon isi nama buku'
    }).code(400);
  }

  // Validate readPage
  if (readPage > pageCount) {
    return h.response({
      status: 'fail',
      message: 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount'
    }).code(400);
  }

  const id = nanoid(16);
  const finished = pageCount === readPage;
  const insertedAt = new Date().toISOString();
  const updatedAt = insertedAt;

  const newBook = {
    id,
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    finished,
    reading,
    insertedAt,
    updatedAt
  };

  // Add book to collection
  books.push(newBook);

  // Check if book was successfully added
  const isSuccess = books.filter((book) => book.id === id).length > 0;

  if (isSuccess) {
    return h.response({
      status: 'success',
      message: 'Buku berhasil ditambahkan',
      data: {
        bookId: id
      }
    }).code(201);
  }

  // Generic error
  return h.response({
    status: 'fail',
    message: 'Buku gagal ditambahkan'
  }).code(500);
};

// === [GET] /books (with optional filters) ===
const getAllBooksHandler = (request, h) => {
  const { name, reading, finished } = request.query;
  
  let filteredBooks = [...books];
  
  // Filter by name (case insensitive)
  if (name) {
    filteredBooks = filteredBooks.filter(book => 
      book.name.toLowerCase().includes(name.toLowerCase())
    );
  }
  
  // Filter by reading status
  if (reading !== undefined) {
    const isReading = reading === '1';
    filteredBooks = filteredBooks.filter(book => book.reading === isReading);
  }
  
  // Filter by finished status
  if (finished !== undefined) {
    const isFinished = finished === '1';
    filteredBooks = filteredBooks.filter(book => book.finished === isFinished);
  }
  
  return h.response({
    status: 'success',
    data: {
      books: filteredBooks.map(book => ({
        id: book.id,
        name: book.name,
        publisher: book.publisher
      }))
    }
  });
};

// === [GET] /books/{bookId} ===
const getBookByIdHandler = (request, h) => {
  const { bookId } = request.params;
  
  const book = books.find(book => book.id === bookId);
  
  if (book) {
    return h.response({
      status: 'success',
      data: {
        book
      }
    });
  }
  
  return h.response({
    status: 'fail',
    message: 'Buku tidak ditemukan'
  }).code(404);
};

// === [PUT] /books/{bookId} ===
const editBookByIdHandler = (request, h) => {
  const { bookId } = request.params;
  const { name, year, author, summary, publisher, pageCount, readPage, reading } = request.payload || {};
  
  // Validate name
  if (!name || name.trim().length === 0) {
    return h.response({
      status: 'fail',
      message: 'Gagal memperbarui buku. Mohon isi nama buku'
    }).code(400);
  }

  // Validate readPage
  if (readPage > pageCount) {
    return h.response({
      status: 'fail',
      message: 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount'
    }).code(400);
  }
  
  const updatedAt = new Date().toISOString();
  const index = books.findIndex(book => book.id === bookId);
  
  if (index !== -1) {
    books[index] = {
      ...books[index],
      name,
      year,
      author,
      summary,
      publisher,
      pageCount,
      readPage,
      reading,
      finished: pageCount === readPage,
      updatedAt
    };
    
    return h.response({
      status: 'success',
      message: 'Buku berhasil diperbarui'
    });
  }
  
  return h.response({
    status: 'fail',
    message: 'Gagal memperbarui buku. Id tidak ditemukan'
  }).code(404);
};

// === [DELETE] /books/{bookId} ===
const deleteBookByIdHandler = (request, h) => {
  const { bookId } = request.params;
  
  const index = books.findIndex(book => book.id === bookId);
  
  if (index !== -1) {
    books.splice(index, 1);
    return h.response({
      status: 'success',
      message: 'Buku berhasil dihapus'
    });
  }
  
  return h.response({
    status: 'fail',
    message: 'Buku gagal dihapus. Id tidak ditemukan'
  }).code(404);
};

module.exports = {
  addBookHandler,
  getAllBooksHandler,
  getBookByIdHandler,
  editBookByIdHandler,
  deleteBookByIdHandler
};
