package com.example.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.entity.Books;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.BookRepository;

@Service
public class BookService {
	private final BookRepository bookRepository;
	
	public BookService(BookRepository bookRepository)
	{
		this.bookRepository=bookRepository;
	}
	
	public List<Books> getAllBooks() {
	    return bookRepository.findAll();
	}
	public Books getBookById(Long id) {
	    return bookRepository.findById(id).orElseThrow(() ->
        new ResourceNotFoundException(
                "Book not found with id: " + id));
	}
	public Books addBook(Books book) {
	    return bookRepository.save(book);
	}
	public Books updateBook(Long id, Books book) {

	    Books existingBook = bookRepository.findById(id)
	            .orElseThrow(() ->
	                    new ResourceNotFoundException(
	                            "Book not found with id: " + id));

	    existingBook.setTitle(book.getTitle());
	    existingBook.setAuthor(book.getAuthor());
	    existingBook.setPrice(book.getPrice());

	    return bookRepository.save(existingBook);
	}
	
	public void deleteBook(Long id) {
		
		if(!bookRepository.existsById(id)) {
			throw new ResourceNotFoundException("book not found with id: "+ id);
		}
		
	    bookRepository.deleteById(id);
	}
	
}
