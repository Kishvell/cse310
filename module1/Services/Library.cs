using System;
using System.Collections.Generic;
using System.IO;
using LibraryApp.Models;
namespace LibraryApp.Services
{
    public class Library
    {
        private List<Book> books;
        private string filePath = "Data/books.txt";
        public Library()
        {
            books = new List<Book>();
            LoadBooks();
        }
        // Add a book
        public void AddBook(Book book)
        {
            books.Add(book);
            Console.WriteLine("Book added successfully!");
        }
        // List all books
        public void ListBooks()
        {
            if (books.Count == 0)
            {
                Console.WriteLine("No books in the library.");
                return;
            }
            foreach (var book in books)
            {
                Console.WriteLine(book.DisplayInfo());
            }
        }
        // Save books to file
        public void SaveBooks()
        {
            Directory.CreateDirectory("Data");
            using StreamWriter writer = new StreamWriter(filePath);
            foreach (var book in books)
            {
                string type = book is EBook ? "EBook" : "Book";
                string line = $"{type}|{book.Title}|{book.Author}|{book.Year}";
                if (book is EBook ebook)
                {
                    line += $"|{ebook.FileSizeMB}";
                }
                writer.WriteLine(line);
            }
        }
        // Load books from file
        private void LoadBooks()
        {
            if (!File.Exists(filePath)) return;
            foreach (var line in File.ReadAllLines(filePath))
            {
                var parts = line.Split('|');
                if (parts[0] == "Book")
                {
                    books.Add(new Book(parts[1], parts[2], int.Parse(parts[3])));
                }
                else if (parts[0] == "EBook")
                {
                    books.Add(new EBook(parts[1], parts[2], int.Parse(parts[3]), double.Parse(parts[4])));
                }
            }
        }
    }
}
