using System;
namespace LibraryApp.Models
{
    // Derived class
    public class EBook : Book
    {
        public double FileSizeMB { get; set; }
        public EBook(string title, string author, int year, double fileSize)
            : base(title, author, year)
        {
            FileSizeMB = fileSize;
        }
        // Override polymorphic method
        public override string DisplayInfo()
        {
            return $"E-Book: {Title} by {Author}, {Year}, Size: {FileSizeMB} MB";
        }
    }
}
