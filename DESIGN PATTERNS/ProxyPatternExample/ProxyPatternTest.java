import java.util.Scanner;

public class ProxyPatternTest {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        while (true) {

            System.out.println("\nAvailable Images:");
            System.out.println("1. nature.jpg");
            System.out.println("2. sunset.jpg");
            System.out.println("3. Exit");

            System.out.print("Enter image name: ");
            String fileName = sc.nextLine();

            if (fileName.equalsIgnoreCase("exit")
                    || fileName.equals("3")) {
                break;
            }

            Image image = new ProxyImage(fileName);
            image.display();
        }

        sc.close();
        System.out.println("Program Ended.");
    }
}