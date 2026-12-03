package com.example.demo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entity.Books;
import com.example.demo.service.BookService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/books")
public class BookController {
	
	private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }
    
    @GetMapping
    public List<Books> getBooks()
    {
    	return bookService.getAllBooks();
    } 
    @GetMapping("/{id}")
    public Books getBookById(@PathVariable Long id) {
    	return bookService.getBookById(id);
    }
    @PostMapping
    public Books addBook(@RequestBody Books book) {
        return bookService.addBook(book);
    }
    
    @PutMapping("/{id}")
    public Books updateBook(@PathVariable Long id, @RequestBody Books book)
    {
    	return bookService.updateBook(id, book);
    }
    
    @DeleteMapping("/{id}")
    public void deleteBook(@PathVariable Long id)
    {
    	bookService.deleteBook(id);
    }
    
    
    
    
}
