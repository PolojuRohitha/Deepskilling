import java.util.Scanner;

public class DecoratorPatternTest {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter notification message: ");
        String message = sc.nextLine();

        Notifier notifier = new EmailNotifier();

        System.out.print("Send SMS also? (yes/no): ");
        String sms = sc.nextLine();

        if (sms.equalsIgnoreCase("yes")) {
            notifier = new SMSNotifierDecorator(notifier);
        }

        System.out.print("Send Slack also? (yes/no): ");
        String slack = sc.nextLine();

        if (slack.equalsIgnoreCase("yes")) {
            notifier = new SlackNotifierDecorator(notifier);
        }

        System.out.println("\nSending Notifications...\n");
        notifier.send(message);

        sc.close();
    }
}