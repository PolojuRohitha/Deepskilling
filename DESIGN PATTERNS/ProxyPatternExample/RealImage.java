import javax.swing.ImageIcon;
import javax.swing.JFrame;
import javax.swing.JLabel;

public class RealImage implements Image {

    private String fileName;

    public RealImage(String fileName) {
        this.fileName = fileName;
        loadFromServer();
    }

    private void loadFromServer() {
        System.out.println("Loading image from remote server: " + fileName);
    }

    @Override
    public void display() {

        JFrame frame = new JFrame(fileName);

        ImageIcon icon = new ImageIcon("images/" + fileName);

        if (icon.getIconWidth() == -1) {
            System.out.println("Image not found: " + fileName);
            return;
        }

        JLabel label = new JLabel(icon);

        frame.add(label);
        frame.pack();
        frame.setLocationRelativeTo(null);
        frame.setVisible(true);
        frame.setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);

        System.out.println("Displaying image: " + fileName);
    }
}