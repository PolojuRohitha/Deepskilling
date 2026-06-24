import java.util.Scanner;

public class AdapterPatternTest {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.println("Choose Payment Gateway:");
        System.out.println("1. PayPal");
        System.out.println("2. Stripe");
        System.out.print("Enter choice: ");

        int choice = sc.nextInt();

        System.out.print("Enter amount: ");
        double amount = sc.nextDouble();

        PaymentProcessor processor = null;

        if (choice == 1) {
            processor = new PayPalAdapter(new PayPalGateway());
        } else if (choice == 2) {
            processor = new StripeAdapter(new StripeGateway());
        } else {
            System.out.println("Invalid choice!");
            sc.close();
            return;
        }

        processor.processPayment(amount);

        sc.close();
    }
}