import java.util.HashMap;
import java.util.Map;

public class ProxyImage implements Image {

    private String fileName;

    private static Map<String, RealImage> cache = new HashMap<>();

    public ProxyImage(String fileName) {
        this.fileName = fileName;
    }

    @Override
    public void display() {

        if (!cache.containsKey(fileName)) {

            System.out.println("Image not in cache.");

            RealImage realImage = new RealImage(fileName);

            cache.put(fileName, realImage);

        } else {

            System.out.println("Fetching image from cache: " + fileName);
        }

        cache.get(fileName).display();
    }
}