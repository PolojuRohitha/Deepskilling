package com.example.librarymanagement;


public class BookService {

    private BookRepository bookRepository;
    public BookService(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
        System.out.println("Constructor Injection Executed");
    }

    public void setBookRepository(BookRepository bookRepository) {

        this.bookRepository = bookRepository;
        System.out.println("Setter Injection Executed");
    }

    public void showBookDetails() {
        System.out.println("Book Service Called");
        bookRepository.displayBook();
    }
}
