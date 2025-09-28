using System;
using LibraryApp.Models;
using LibraryApp.Services;
namespace LibraryApp
{
    class Program
    {
        static void Main(string[] args)
        {
            Library library = new Library();
            bool exit = false;
            while (!exit)
            {
                Console.WriteLine("\nLibrary Menu:");
                Console.WriteLine("1. Add Book");
                Console.WriteLine("2. Add E-Book");
                Console.WriteLine("3. List all books");
                Console.WriteLine("4. Save and Exit");
                Console.Write("Choose an option: ");
                string input = Console.ReadLine();
                switch (input)
                {
                    case "1":
                        Console.Write("Title: ");
                        string title = Console.ReadLine();
                        Console.Write("Author: ");
                        string author = Console.ReadLine();
                        Console.Write("Year: ");
                        int year = int.Parse(Console.ReadLine());
                        library.AddBook(new Book(title, author, year));
                        break;
                    case "2":
                        Console.Write("Title: ");
                        string eTitle = Console.ReadLine();
                        Console.Write("Author: ");
                        string eAuthor = Console.ReadLine();
                        Console.Write("Year: ");
                        int eYear = int.Parse(Console.ReadLine());
                        Console.Write("File size (MB): ");
                        double size = double.Parse(Console.ReadLine());
                        library.AddBook(new EBook(eTitle, eAuthor, eYear, size));
                        break;
                    case "3":
                        library.ListBooks();
                        break;
                    case "4":
                        library.SaveBooks();
                        exit = true;
                        Console.WriteLine("Library saved. Exiting...");
                        break;
                    default:
                        Console.WriteLine("Invalid option, try again.");
                        break;
                }
            }
        }
    }
}
