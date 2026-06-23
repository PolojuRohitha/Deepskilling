import java.util.*;

class Product {
    int productId;
    String productName;
    int quantity;
    double price;

    Product(int productId, String productName, int quantity, double price) {
        this.productId = productId;
        this.productName = productName;
        this.quantity = quantity;
        this.price = price;
    }

    public String toString() {
        return "ID: " + productId +
               ", Name: " + productName +
               ", Qty: " + quantity +
               ", Price: " + price;
    }
}
public class InventoryManagement {

    static HashMap<Integer, Product> inventory = new HashMap<>();

    static void addProduct(Product p) {
        inventory.put(p.productId, p);
        System.out.println("Product Added");
    }

    static void updateProduct(int id, int qty, double price) {
        Product p = inventory.get(id);

        if (p != null) {
            p.quantity = qty;
            p.price = price;
            System.out.println("Product Updated");
        } else {
            System.out.println("Product Not Found");
        }
    }

    static void deleteProduct(int id) {
        if (inventory.remove(id) != null)
            System.out.println("Product Deleted");
        else
            System.out.println("Product Not Found");
    }

    static void displayProducts() {
        for (Product p : inventory.values()) {
            System.out.println(p);
        }
    }

    public static void main(String[] args) {

        addProduct(new Product(101, "Laptop", 10, 50000));
        addProduct(new Product(102, "Mouse", 50, 500));

        System.out.println("\nInventory:");
        displayProducts();

        updateProduct(101, 15, 52000);

        System.out.println("\nAfter Update:");
        displayProducts();

        deleteProduct(102);

        System.out.println("\nAfter Delete:");
        displayProducts();
    }
}