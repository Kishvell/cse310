using System;
namespace LibraryApp.Models
{
    // Base class for physical books
    public class Book
    {
        public string Title { get; set; }
        public string Author { get; set; }
        public int Year { get; set; }
        public Book() { }
        public Book(string title, string author, int year)
        {
            Title = title;
            Author = author;
            Year = year;
        }
        // Polymorphic method
        public virtual string DisplayInfo()
        {
            return $"Book: {Title} by {Author}, {Year}";
        }
    }
}
