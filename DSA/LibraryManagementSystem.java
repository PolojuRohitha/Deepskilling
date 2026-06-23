class Book {
    int bookId;
    String title;
    String author;

    Book(int bookId, String title, String author) {
        this.bookId = bookId;
        this.title = title;
        this.author = author;
    }

    void display() {
        System.out.println(
            bookId + " | " +
            title + " | " +
            author
        );
    }
}

public class LibraryManagementSystem {

    static Book linearSearch(Book[] books, String title) {

        for (Book b : books) {

            if (b.title.equalsIgnoreCase(title))
                return b;
        }

        return null;
    }

    static Book binarySearch(Book[] books, String title) {

        int low = 0;
        int high = books.length - 1;

        while (low <= high) {

            int mid = (low + high) / 2;

            int result =
                books[mid].title.compareToIgnoreCase(title);

            if (result == 0)
                return books[mid];

            else if (result < 0)
                low = mid + 1;

            else
                high = mid - 1;
        }

        return null;
    }

    public static void main(String[] args) {

        Book[] books = {

            new Book(101, "C", "Dennis Ritchie"),
            new Book(102, "DSA", "Narasimha Karumanchi"),
            new Book(103, "Java", "Herbert Schildt"),
            new Book(104, "Python", "Guido Van Rossum")
        };

        System.out.println("Linear Search:");

        Book b1 =
            linearSearch(books, "Java");

        if (b1 != null)
            b1.display();
        else
            System.out.println("Book Not Found");

        System.out.println("\nBinary Search:");

        Book b2 =
            binarySearch(books, "Java");

        if (b2 != null)
            b2.display();
        else
            System.out.println("Book Not Found");
    }
}